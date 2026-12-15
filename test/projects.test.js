import { test } from 'node:test'
import assert from 'node:assert/strict'
import { realpathSync } from 'node:fs'
import { resolve } from 'node:path'
import { apply } from '../index.js'
import { updatedState, spec } from '../projects.js'

const first = { id: 'a', path: realpathSync('src'), sessionIds: ['one'] }
const second = { id: 'b', path: realpathSync('test'), sessionIds: ['two'] }
const project = { folders: ['a', 'b'], primary: 'a', name: 'Atlas', pinned: false,
  shared: true, icon: 'cube', color: '#6568ff', archived: false }
const owner = { principal: { kind: 'owner' } }

function registry() {
  const items = [first, second]
  return { items, list: () => items, get: id => items.find(w => w.id === id), archivedSessionIds: [] }
}

async function host() {
  const workspaces = registry()
  const events = {}
  const roots = new Map()
  let state = structuredClone(spec.global.initial)
  let rpc
  const ctx = {
    workspaceRegistry: workspaces,
    workingDirectory: { get: s => s.cwd, host: s => s.remote },
    sandboxPolicy: {
      registerWritableRoot(session, path) {
        const registered = roots.get(session) ?? new Set()
        registered.add(path)
        roots.set(session, registered)
        return () => registered.delete(path)
      },
    },
    storageDomain: { open: async () => ({
      global: { get: () => state, set: async next => { state = spec.global.schema.parse(next) } },
    }) },
    connection: { rpc: { handle: (channel, callback) => { rpc = callback } } },
    provide: (name, service) => { ctx[name] = service },
    effect: () => {},
    on: (name, callback) => { events[name] = callback },
  }
  await apply(ctx)
  return {
    events, workspaces, ctx, roots: session => [...(roots.get(session) || [])],
    save: (input, revision = state.revision, peer = owner) =>
      rpc('save', { project: input, revision }, new AbortController().signal, peer),
  }
}

test('Only owner edits persist and simultaneous saves cannot replace each other', async () => {
  const h = await host()
  assert.equal((await h.save(project, 0, { principal: { kind: 'guest' } })).ok, false)
  const results = await Promise.all([h.save(project), h.save(project)])
  assert.deepEqual(results.map(r => r.ok), [true, false])
  assert.equal(h.ctx.projectWorkspace.resolve('b').root, first.path)
  assert.equal((await h.save(project)).ok, false)
})

test('Unknown, overlapping and invalid directories fail closed', () => {
  const initial = spec.global.initial
  const registryMock = registry()
  const save = changes => updatedState(initial, { revision: 0, project: { ...project, ...changes } }, registryMock)
  assert.throws(() => save({ folders: ['a', resolve('.')] }))
  assert.throws(() => save({ folders: ['a', 'a'] }))
  assert.throws(() => save({ primary: 'c' }))
  registryMock.items[1] = { ...second, path: resolve('missing-workspace') }
  assert.throws(() => save({}))
})

test('A live grant follows native membership, sharing, session disposal and project archive', async () => {
  const h = await host()
  const agent = { session: { id: 'one', cwd: first.path } }
  const other = { session: { id: 'two', cwd: second.path } }
  const unknown = { session: { id: 'fake', cwd: second.path } }
  for (const item of [agent, other, unknown]) h.events['agent/created']({ agent: item })
  const result = await h.save({ ...project, paths: ['/untrusted'] })
  const saved = result.value.projects[0]
  assert.deepEqual(h.roots(agent.session), [second.path])
  assert.deepEqual(h.roots(other.session), [first.path])
  assert.deepEqual(h.roots(unknown.session), [])
  await h.save({ ...saved, shared: false })
  assert.deepEqual(h.roots(agent.session), [])
  await h.save(saved)
  h.events['session/event'](agent.session, { type: 'workspace-root/change' })
  assert.deepEqual(h.roots(agent.session), [])
  agent.session.remote = { id: 'ssh' }
  const access = () => h.events['working-directory/access']({ agent }, async () => first.path)
  await access()
  assert.deepEqual(h.roots(agent.session), [])
  agent.session.remote = undefined
  await access()
  assert.deepEqual(h.roots(agent.session), [second.path])
  h.events['agent/disposed']({ agent })
  assert.deepEqual(h.roots(agent.session), [])
  await h.save({ ...saved, archived: true })
  assert.deepEqual(h.roots(other.session), [])
  assert.equal(h.ctx.projectWorkspace.resolve('a'), undefined)
})
