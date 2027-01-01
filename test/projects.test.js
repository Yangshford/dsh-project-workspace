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
    update: patch => rpc('save', { revision: state.revision, ...patch }, new AbortController().signal, owner),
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

test('Legacy storage, candidate hiding, project sorting, and default routes survive edits', async () => {
  const workspaces = registry()
  const legacy = { revision: 7, projects: [{ ...project, id: 'old', folders: ['a'] }] }
  let state = spec.global.schema.parse(legacy)
  assert.equal(state.enabled, true)
  const edit = patch => { state = updatedState(state, { revision: state.revision, ...patch }, workspaces) }
  edit({ project: { ...project, name: 'Notes', primary: 'b', folders: ['b'] }, hidden: ['a'] })
  const notes = state.projects[1].id
  edit({ action: 'move', id: notes, pinned: false, beforeId: 'old' })
  assert.deepEqual(state.projects.map(p => p.id), [notes, 'old'])
  edit({ action: 'move', id: notes, pinned: true })
  assert.equal(state.projects[1].pinned, true)
  edit({ action: 'workspaceModel', id: 'b', model: { provider: 'plan', model: 'chat', secret: 'ignored' } })
  edit({ action: 'enabled', enabled: false })
  assert.deepEqual(state.workspaceModels.b, { provider: 'plan', model: 'chat' })
  assert.deepEqual(state.hidden, ['a'])
  assert.throws(() => edit({ action: 'workspaceModel', id: 'a', model: { provider: 'invalid' } }))
  assert.throws(() => edit({ action: 'move', id: notes, pinned: true, beforeId: 'missing' }))
})

test('New session models respect existing selections, workspace overrides, and the project switch', async () => {
  const h = await host()
  const direct = { provider: 'direct', model: 'chat', reasoningEffort: 'high' }
  const plan = { provider: 'plan', model: 'flash' }
  await h.save({ ...project, model: direct })
  const create = (w, events = [], source = 'startup') => {
    let selected
    const session = { id: w.sessionIds[0], cwd: w.path, header: { cwd: w.path }, snapshotEvents: () => events }
    const agent = { session, model: { select: route => { selected = route } } }
    h.events['agent/created']({ agent, source })
    return { session, selected }
  }
  const one = create(first)
  assert.deepEqual(one.selected, direct)
  assert.deepEqual(h.roots(one.session), [second.path])
  assert.equal(create(first, [{ type: 'model/selection' }]).selected, undefined)
  assert.equal(create(first, [], 'resume').selected, undefined)
  await h.update({ action: 'workspaceModel', id: second.id, model: plan })
  assert.deepEqual(create(second).selected, plan)
  await h.update({ action: 'enabled', enabled: false })
  assert.equal(create(first).selected, undefined)
  assert.deepEqual(create(second).selected, plan)
  assert.deepEqual(h.roots(one.session), [])
  await h.update({ action: 'enabled', enabled: true })
  assert.deepEqual(h.roots(one.session), [second.path])
})

test('Folder pins persist independently of project order, primary directory and sharing', async () => {
  const legacy = spec.global.schema.parse({ revision: 0, projects: [] })
  assert.deepEqual(legacy.pinnedFolders, [])
  const h = await host()
  const pin = (id, pinned = true) => h.update({ action: 'pinFolder', id, pinned })
  assert.equal((await pin('missing')).ok, false)
  assert.equal((await pin('b', 'true')).ok, false)
  assert.deepEqual((await pin('b')).value.pinnedFolders, ['b'])
  const saved = (await h.save(project)).value
  assert.deepEqual(saved.pinnedFolders, ['b'])
  await pin('a')
  const next = (await pin('b')).value
  assert.deepEqual(next.pinnedFolders, ['b', 'a'])
  assert.deepEqual(next.projects, saved.projects)
  assert.deepEqual((await pin('b', false)).value.pinnedFolders, ['a'])
  assert.equal(h.ctx.projectWorkspace.resolve('b').root, first.path)
})

test('0.4 uses environment main directories only, including when paths coincide or disappear', async () => {
  const h = await host()
  const dirs = new Map([['ea', first.path], ['eb', second.path]])
  const registry = h.workspaces
  const items = registry.list()
  items.splice(0, 2, ...[first, second].map(({id,sessionIds}) =>
    ({id,sessionIds,defaultEnvironmentId:'e'+id})))
  registry.environments = {
    get: id => dirs.has(id) && { resources: [{kind:'dir',path:dirs.get(id)}, {kind:'dir',path:resolve('.')}] },
    mainDirectory: id => dirs.get(id),
  }
  const agent = {session:{id:'one',cwd:first.path}}
  h.events['agent/created']({agent})
  const result = await h.save(project)
  assert.equal(result.ok, true)
  assert.deepEqual(h.roots(agent.session), [second.path])
  assert.equal(h.ctx.projectWorkspace.resolve('b').root, first.path)
  dirs.set('eb',first.path)
  h.events['domain/changed']({domain:'workspace'})
  await Promise.resolve()
  assert.deepEqual(h.roots(agent.session), [])
  dirs.delete('ea')
  assert.equal(h.ctx.projectWorkspace.resolve('b').root, undefined)
  assert.equal((await h.save(result.value.projects[0])).ok, false)
})

test('Direct sessions work without folders and stay valid across projects', () => {
  const registryMock = registry()
  const initial = spec.global.initial
  const legacy = spec.global.schema.parse({ revision: 2, projects: [{ ...project, id: 'old', folders: ['a'] }] })
  assert.deepEqual(legacy.projects[0].sessions, [])
  const edit = (state, patch) => updatedState(state, { revision: state.revision, ...patch }, registryMock)
  const solo = { ...project, name: 'Solo', folders: [], primary: '', sessions: ['one'], shared: true }
  const created = edit(initial, { project: solo })
  const soloId = created.projects[0].id
  assert.equal(created.projects[0].shared, false)
  assert.deepEqual(created.projects[0].sessions, ['one'])
  assert.throws(() => edit(initial, { project: { ...solo, primary: 'a' } }))
  assert.throws(() => edit(initial, { project: { ...solo, sessions: [] } }), /至少需要一个文件夹或单独会话/)
  assert.throws(() => edit(initial, { project: { ...solo, sessions: ['one', 'one'] } }))
  assert.throws(() => edit(initial, { project: { ...solo, sessions: [''] } }))
  assert.throws(() => edit(initial, { project: { ...solo, sessions: ['x'.repeat(129)] } }))
  const paused = edit(created, { project: { ...solo, id: soloId, archived: true } })
  assert.throws(() => edit(paused, { action: 'assignSession', id: 'two', projectId: soloId }), /目标项目不可用/)
  const both = edit(created, { project: { ...project, name: 'Atlas', folders: ['a'], primary: 'a', sessions: ['two'] } })
  assert.throws(() => spec.global.schema.parse({ revision: 1, projects: [{ ...solo, id: 'x' }, { ...project, id: 'y', sessions: ['one'] }] }),
    /只能直接归入一个/)
  const atlasId = both.projects.find(p => p.id !== soloId).id
  const copy = edit(both, { project: { ...solo, name: 'Copy', folders: [], primary: '', sessions: ['two'] } })
  assert.deepEqual(copy.projects.find(p => p.id === atlasId).sessions, [])
  assert.deepEqual(copy.projects.find(p => p.name === 'Copy').sessions, ['two'])
  assert.throws(() => edit(created, { action: 'assignSession', id: 'two', projectId: 'missing' }), /目标项目不可用/)
  assert.throws(() => edit(created, { action: 'assignSession', id: 7, projectId: soloId }))
  const assigned = edit(both, { action: 'assignSession', id: 'one', projectId: atlasId })
  assert.deepEqual(assigned.projects.find(p => p.id === soloId).sessions, [])
  assert.equal(assigned.projects.find(p => p.id === soloId).archived, true)
  assert.deepEqual(assigned.projects.find(p => p.id === atlasId).sessions, ['two', 'one'])
  const cleared = edit(assigned, { action: 'assignSession', id: 'one', projectId: null })
  assert.deepEqual(cleared.projects.find(p => p.id === atlasId).sessions, ['two'])
  assert.equal(cleared.projects.find(p => p.id === atlasId).archived, false)
})

test('Saving claims direct sessions, archives projects left empty, and restoring keeps conflicts explicit', async () => {
  const h = await host()
  const solo = { ...project, name: 'Solo', folders: [], primary: '', sessions: ['one'], shared: true }
  const made = await h.save({ ...solo, paths: ['/untrusted'] })
  assert.equal(made.ok, true)
  const soloId = made.value.projects[0].id
  assert.equal(made.value.projects[0].shared, false)
  const atlas = await h.save({ ...project, sessions: ['one'], paths: ['/untrusted'] })
  assert.equal(atlas.ok, true)
  const atlasId = atlas.value.projects.find(p => p.id !== soloId).id
  assert.equal(atlas.value.projects.find(p => p.id === soloId).archived, true)
  assert.deepEqual(atlas.value.projects.find(p => p.id === atlasId).sessions, ['one'])
  const added = await h.update({ action: 'assignSession', id: 'two', projectId: atlasId })
  assert.deepEqual(added.value.projects.find(p => p.id === atlasId).sessions, ['one', 'two'])
  const later = await h.save({ ...solo, id: soloId, name: 'Later', sessions: ['two'], archived: true })
  assert.equal(later.ok, true)
  assert.deepEqual(later.value.projects.find(p => p.id === soloId).sessions, ['two'])
  assert.deepEqual(later.value.projects.find(p => p.id === atlasId).sessions, ['one', 'two'])
  const restored = await h.save({ ...solo, id: soloId, name: 'Later', sessions: ['two'], archived: false, shared: true })
  assert.equal(restored.ok, true)
  assert.equal(restored.value.projects.find(p => p.id === soloId).shared, false)
  assert.deepEqual(restored.value.projects.find(p => p.id === soloId).sessions, ['two'])
  assert.deepEqual(restored.value.projects.find(p => p.id === atlasId).sessions, ['one'])
  const moved = await h.update({ action: 'assignSession', id: 'one', projectId: soloId })
  assert.equal(moved.ok, true)
  assert.deepEqual(moved.value.projects.find(p => p.id === atlasId).sessions, [])
  assert.equal(moved.value.projects.find(p => p.id === atlasId).archived, false)
  assert.deepEqual(moved.value.projects.find(p => p.id === soloId).sessions, ['two', 'one'])
})
