import { randomUUID } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'
import { lstat, mkdir, readdir, readFile, realpath, rename, writeFile } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import { homedir } from 'node:os'
import { available } from './projects.js'

const validId = /^[\w-][\w.-]{0,255}$/
const bucket = /^(--[^/]+--|_no-cwd)$/
const receiptId = /^project-[0-9a-f-]{36}$/
const stale = '会话已变化，请重新打开菜单'

async function directory(path) {
  if (!(await lstat(path)).isDirectory() || await realpath(path) !== path) throw Error('存储目录含有链接')
}

async function absent(path) {
  try { await lstat(path) } catch (e) { if (e.code === 'ENOENT') return; throw e }
  throw Error('目标位置已有同名记录，已停止恢复')
}

// Use the same seed/prepare/readback sequence as Yangshford/dsh-session-management.
export function sessionActions(ctx, home = resolve(process.env.DSH_HOME || join(homedir(), '.dsh'))) {
  const { sessionPersistence: db, workspaceRegistry: registry, sessions } = ctx
  const root = join(home, 'sessions')
  const trash = join(home, 'trash')

  async function read(id, mode, task) {
    const handle = await db.open(id, mode)
    try {
      return await task({ header: handle.header, events: (await handle.read()).events,
        inheritedEventCount: handle.inheritedEventCount })
    } finally { await handle.close() }
  }

  async function attach(target, id, flags) {
    await target.attachSession(id)
    if (!target.sessionIds.includes(id)) throw Error('工作区未接收会话')
    if (flags.pinned) await registry.pinSession(id)
    if (flags.archived) await registry.archiveSession(id)
  }

  async function copy(source, target, flags) {
    if (!available(target)) throw Error('目标目录不可用')
    const id = 'session-' + randomUUID()
    const seed = [...source.events]
    if (seed.some(e => e.type === 'workspace-root/change')) {
      seed.push({ type: 'workspace-root/change', data: { cwd: target.path }, seq: seed.length, time: Date.now() })
    }
    const data = await ctx.sessionData.create({ ...source.header, id, cwd: target.path },
      { seed, inheritedEventCount: source.inheritedEventCount })
    let prepared, events
    try {
      prepared = sessions.prepare(data, { mode: 'create' })
      events = prepared.snapshotEvents()
      if (!isDeepStrictEqual(events.slice(0, source.events.length), source.events)) throw Error('原始事件校验失败')
      await data.flush()
    } finally { await data.close() }
    await read(id, 'read', saved => {
      if (!isDeepStrictEqual({ delegationDepth: 0, ...saved.header }, { delegationDepth: 0, ...prepared.header }) ||
        saved.inheritedEventCount !== prepared.inheritedEventCount || !isDeepStrictEqual(saved.events, events)) {
        throw Error('副本校验失败，原会话仍保留')
      }
    })
    await attach(target, id, flags)
    return id
  }

  async function receipt(key) {
    if (!receiptId.test(key)) throw Error('回收记录无效')
    const folder = join(trash, key)
    await directory(trash)
    await directory(folder)
    const file = join(folder, 'receipt.json')
    if (!(await lstat(file)).isFile()) throw Error('回收记录无效')
    const item = JSON.parse(await readFile(file, 'utf8'))
    if (typeof item.id !== 'string' || !validId.test(item.id) || typeof item.bucket !== 'string' ||
        !bucket.test(item.bucket)) throw Error('回收记录无效')
    await directory(join(folder, item.id))
    return { ...item, key }
  }

  async function listTrash() {
    const items = []
    let keys
    try { keys = await readdir(trash) } catch (e) { if (e.code === 'ENOENT') return []; throw e }
    for (const key of keys.filter(k => receiptId.test(k))) {
      try { items.push(await receipt(key)) }
      catch (e) { if (e.code !== 'ENOENT') ctx.logger.warn('回收记录不可用', key, e) }
    }
    return items.sort((a, b) => b.time - a.time)
  }

  async function restore(key) {
    const item = await receipt(key)
    const target = registry.get(item.workspaceId)
    if (!available(target) || target.path !== item.cwd) throw Error('请先重新连接原工作区')
    await directory(root)
    const parent = join(root, item.bucket)
    await mkdir(parent, { recursive: true })
    await directory(parent)
    const path = join(parent, item.id)
    if (sessions.get(item.id) || await db.stat(item.id)) throw Error('会话已存在')
    await absent(path)
    const original = join(trash, key, item.id)
    await rename(original, path)
    try {
      await attach(target, item.id, item)
    } catch (error) {
      if (!target.sessionIds.includes(item.id) && !sessions.get(item.id)) await rename(path, original)
      throw error
    }
    return { id: item.id }
  }

  async function checkIdle(id) {
    if (sessions.get(id)) throw Error('会话已打开，请先复制，或重启 DSH 后从其他会话操作')
    if ((await db.list()).some(s => s.header.parentSession === id)) throw Error('包含子会话，仅允许复制')
    if ((await ctx.waterfall('workspace/session-activity', { sessionId: id }, async () => [])).length)
      throw Error('会话仍有活动任务')
  }

  return async request => {
    const { action, id, key } = request
    if (action === 'trashList') return listTrash()
    if (action === 'restore') return restore(key)
    if (typeof id !== 'string' || !validId.test(id)) throw Error('无效会话')
    const before = await db.stat(id)
    if (!before || before.header.parentSession || before.header.origin === 'subagent') throw Error('请选择已有的主会话')
    const owner = registry.list().find(w => w.sessionIds.includes(id))
    const flags = { pinned: registry.pinnedSessionIds.includes(id), archived: registry.archivedSessionIds.includes(id) }
    const target = request.target && registry.get(request.target)
    const live = sessions.get(id)
    if (action === 'inspect') return { revision: before.revision, live: !!live, workspaceId: owner?.id,
      children: (await db.list()).some(s => s.header.parentSession === id) }
    if (action === 'copy') {
      const source = live ? { header: live.header, events: live.snapshotEvents(), inheritedEventCount: live.inheritedEventCount }
        : await read(id, 'read', data => data)
      return { id: await copy(source, target, flags) }
    }
    if (!['move', 'trash'].includes(action) || !owner || request.revision !== before.revision) throw Error(stale)
    if (action === 'move' && target?.id === owner.id) throw Error('请选择其他工作区')
    await checkIdle(id)
    return read(id, 'write', async source => {
      const current = await db.stat(id)
      if (!current || current.revision !== before.revision || current.location?.kind !== 'jsonl') throw Error(stale)
      const dir = dirname(resolve(current.location.path))
      const group = basename(dirname(dir))
      if (basename(dir) !== id || dirname(dirname(dir)) !== root || !bucket.test(group)) throw Error('存储位置无效')
      for (const path of [root, dirname(dir), dir]) await directory(path)
      await mkdir(trash, { recursive: true, mode: 0o700 })
      await directory(trash)
      const key = 'project-' + randomUUID()
      const folder = join(trash, key)
      await mkdir(folder, { mode: 0o700 })
      const title = source.events.findLast(e => e.type === 'session/title')?.data.title || request.title || id
      const dest = action === 'move' ? await copy(source, target, flags) : undefined
      try {
        await writeFile(join(folder, 'receipt.json'), JSON.stringify({ ...flags, id, title, bucket: group,
          workspaceId: owner.id, cwd: owner.path, time: Date.now(), dest }), { flag: 'wx', mode: 0o600 })
        await checkIdle(id)
        if ((await db.stat(id))?.revision !== current.revision || !owner.sessionIds.includes(id)) throw Error(stale)
        await rename(dir, join(folder, id))
      } catch (error) {
        if (dest) throw Error('已创建副本，原会话仍保留。' + error.message)
        throw error
      }
      for (const w of registry.list()) if (w.sessionIds.includes(id)) await w.detachSession(id)
      if (flags.archived) await registry.unarchiveSession(id)
      if (flags.pinned) await registry.unpinSession(id)
      ctx.emit('api-session/removed', id)
      return { id: dest, key }
    })
  }
}
