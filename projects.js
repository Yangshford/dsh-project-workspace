import { randomUUID } from 'node:crypto'
import { realpathSync, statSync } from 'node:fs'
import { isAbsolute, parse } from 'node:path'

function check(condition, message = '无效的项目设置') {
  if (!condition) throw new Error(message)
}

function modelRoute(value) {
  if (value == null) return null
  const { provider, model, reasoningEffort } = value
  for (const id of [provider, model, ...(reasoningEffort == null ? [] : [reasoningEffort])]) {
    check(typeof id === 'string' && id.trim() && id.length <= 256, '请选择有效的模型')
  }
  return { provider, model, ...(reasoningEffort ? { reasoningEffort } : {}) }
}

function readProject(input) {
  const { id, name, icon, color, pinned, shared, folders, primary, archived } = input
  const sessions = input.sessions ?? []
  check(typeof id === 'string' && id.length <= 64 && id)
  check(typeof name === 'string' && name.trim() && name.length <= 60, '请输入项目名称（最多 60 个字符）')
  check(typeof icon === 'string' && icon.length <= 32 && icon.trim())
  check(/^#[a-f0-9]{6}$/i.test(color))
  check(typeof pinned === 'boolean' && typeof shared === 'boolean' && typeof archived === 'boolean')
  check(Array.isArray(folders) && folders.length <= 64, '每个项目最多 64 个文件夹')
  check(folders.every(folder => typeof folder === 'string' && folder.length <= 128 && folder))
  check(new Set(folders).size === folders.length, '同一文件夹只能添加一次')
  check(folders.length ? folders.includes(primary) : primary === '', '请选择有效的主目录')
  check(Array.isArray(sessions) && sessions.length <= 256 && sessions.every(id => typeof id === 'string' && id && id.length <= 128), '无效的会话')
  check(new Set(sessions).size === sessions.length, '同一会话只能添加一次')
  return { id, name: name.trim(), icon, color, pinned, shared: folders.length ? shared : false, folders, primary, sessions, archived, model: modelRoute(input.model) }
}

function readState(state) {
  check(Number.isSafeInteger(state.revision) && state.revision >= 0 && Array.isArray(state.projects))
  const projects = state.projects.map(readProject)
  check(new Set(projects.map(p => p.id)).size === projects.length)
  const active = projects.filter(p => !p.archived)
  check(active.every(p => p.folders.length || p.sessions.length), '启用的项目至少需要一个文件夹或单独会话')
  const folders = active.flatMap(p => p.folders)
  check(new Set(folders).size === folders.length, '同一工作区只能加入一个启用中的项目')
  const sessions = active.flatMap(p => p.sessions)
  check(new Set(sessions).size === sessions.length, '同一会话只能直接归入一个启用中的项目')
  const { enabled = true, hidden = [], pinnedFolders = [], workspaceModels = {} } = state
  check(typeof enabled === 'boolean' && Array.isArray(hidden) && hidden.every(id => typeof id === 'string'))
  check(Array.isArray(pinnedFolders) && pinnedFolders.every(id => typeof id === 'string' && id && id.length <= 128))
  return {
    pinnedFolders: [...new Set(pinnedFolders)],
    revision: state.revision, projects, enabled, hidden: [...new Set(hidden)],
    workspaceModels: Object.fromEntries(Object.entries(workspaceModels).map(([id, route]) => [id, modelRoute(route)])),
  }
}

export const spec = {
  name: 'projectworkspace',
  version: 1,
  tables: {},
  global: {
    initial: readState({ revision: 0, projects: [] }),
    schema: {
      parse: readState,
      safeParse(value) {
        try { return { success: true, data: readState(value) } }
        catch (error) { return { success: false, error } }
      },
    },
  },
}

// Workspace IDs, never a client-supplied path, select the directories. A path
// that has since become a symlink must not silently redirect a grant.
// In DSH 0.4 the registry owns the directory. Never use a stale path from
// the browser, or extend cross-project grants to secondary resources.
export function folderOf(registry, workspace) {
  if (!workspace || workspace.defaultEnvironmentId == null) return workspace
  const { id, defaultEnvironmentId } = workspace
  const environments = registry.environments
  if (!environments.get(defaultEnvironmentId)) return
  return { id, path: environments.mainDirectory(defaultEnvironmentId) }
}

export function available(workspace) {
  try {
    return !!workspace && isAbsolute(workspace.path) &&
      realpathSync.native(workspace.path) === workspace.path && statSync(workspace.path).isDirectory()
  } catch {
    return false
  }
}

export function updatedState(state, request, registry) {
  check(request.revision === state.revision, '其他窗口已修改项目，请重新打开编辑器')
  const next = { ...state, revision: state.revision + 1 }
  if (request.action === 'enabled') return readState({ ...next, enabled: request.enabled })
  if (request.action === 'pinFolder') {
    const { id, pinned } = request
    check(typeof pinned === 'boolean' && typeof id === 'string')
    check(!pinned || registry.get(id), '工作区已失效')
    const pinnedFolders = (state.pinnedFolders ?? []).filter(key => key !== id && registry.get(key))
    if (pinned) pinnedFolders.unshift(id)
    return readState({ ...next, pinnedFolders })
  }
  if (request.action === 'workspaceModel') {
    check(registry.get(request.id), '工作区已失效')
    const entries = Object.entries(state.workspaceModels ?? {}).filter(([id]) => id !== request.id)
    if (request.model) entries.push([request.id, request.model])
    return readState({ ...next, workspaceModels: Object.fromEntries(entries) })
  }
  if (request.action === 'move') {
    const { id, pinned, beforeId } = request
    const project = state.projects.find(p => p.id === id && !p.archived)
    check(project && typeof pinned === 'boolean')
    const projects = state.projects.filter(p => p !== project)
    const index = beforeId ? projects.findIndex(p => p.id === beforeId && !p.archived && p.pinned === pinned) : projects.length
    check(index >= 0)
    projects.splice(index, 0, { ...project, pinned })
    return readState({ ...next, projects })
  }
  if (request.action === 'assignSession') {
    const { id, projectId } = request
    check(typeof id === 'string' && id && id.length <= 128)
    check(projectId == null || typeof projectId === 'string')
    const target = projectId == null ? null : state.projects.find(p => p.id === projectId)
    check(projectId == null || (target && !target.archived), '目标项目不可用')
    const projects = state.projects.map(p => {
      const sessions = p.sessions.filter(s => s !== id)
      if (p === target) sessions.push(id)
      // A project that only grouped sessions disappears once its last one leaves.
      return sessions.length || p.folders.length || p.archived ? { ...p, sessions } : { ...p, sessions, archived: true }
    })
    return readState({ ...next, projects })
  }
  const existing = state.projects.find(p => p.id === request.project.id)
  if (request.project.id != null) check(existing, '找不到这个项目')
  const project = readProject({ ...request.project, id: existing?.id ?? randomUUID() })
  if (!project.archived) {
    for (const id of project.folders) {
      const workspace = folderOf(registry, registry.get(id))
      check(available(workspace), '目录已失效，请取消勾选后重新添加')
      check(!project.shared || parse(workspace.path).root !== workspace.path, '文件系统根目录不能开启共享写入')
    }
  }
  // Directly owned sessions win over every other claim. An archived project
  // keeps its list untouched so restoring it can still detect conflicts.
  const claim = new Set(project.archived ? [] : project.sessions)
  const projects = (existing ? state.projects.map(p => p === existing ? project : p) : [...state.projects, project])
    .map(p => {
      if (p === project || !p.sessions.some(id => claim.has(id))) return p
      const sessions = p.sessions.filter(id => !claim.has(id))
      // A session-only project that loses its last session is archived, not invalid.
      return sessions.length || p.folders.length || p.archived ? { ...p, sessions } : { ...p, sessions, archived: true }
    })
  return readState({
    ...next, hidden: (request.hidden ?? state.hidden ?? []).filter(id => !project.folders.includes(id)), projects,
  })
}

export function bindProjects(ctx, state) {
  const registry = ctx.workspaceRegistry
  const live = new Map()

  function resolve(workspaceId) {
    if (state().enabled === false) return
    const project = state().projects.find(p => !p.archived && p.folders.includes(workspaceId))
    if (!project) return
    const folders = project.folders.map(id => folderOf(registry, registry.get(id))).filter(available)
    const root = folders.find(w => w.id === project.primary)
    return { ...structuredClone(project), root: root?.path, paths: folders.map(w => w.path) }
  }

  function release(session) {
    for (const dispose of live.get(session) ?? []) dispose()
    live.delete(session)
  }

  function sync(session) {
    release(session)
    live.set(session, [])
    if (ctx.workingDirectory.host(session)) return
    const cwd = ctx.workingDirectory.get(session)
    const member = registry.list().find(w => w.sessionIds.includes(session.id))
    const owner = folderOf(registry, member)
    if (owner?.path !== cwd) return
    if (!available(owner) || registry.archivedSessionIds.includes(session.id)) return
    const project = resolve(owner.id)
    if (!project?.shared) return
    try {
      for (const path of new Set(project.paths)) {
        if (path === cwd || path === parse(path).root) continue
        live.get(session).push(ctx.sandboxPolicy.registerWritableRoot(session, path))
      }
    } catch (error) {
      release(session)
      ctx.logger.warn('项目目录授权失败', error)
    }
  }

  function refresh() {
    for (const session of [...live.keys()]) sync(session)
  }

  ctx.provide('projectWorkspace', { resolve })
  ctx.on('agent/created', ({ agent, source }) => {
    const session = agent.session
    sync(session)
    if (source !== 'startup' || session.header.origin || session.header.parentSession ||
        ctx.workingDirectory.host(session) || session.inheritedEventCount ||
        session.snapshotEvents().some(e => ['request/header', 'model/selection', 'message/user', 'user/message'].includes(e.type))) return
    // New sessions may not yet be attached to their workspace at this point.
    const items = registry.list()
    const member = items.find(w => w.sessionIds.includes(session.id))
    const candidates = (member ? [member] : items).map(w => folderOf(registry, w))
      .filter(w => w?.path === session.header.cwd)
    if (candidates.length !== 1) return
    const [workspace] = candidates
    if (!available(workspace)) return
    const route = state().workspaceModels?.[workspace.id] ?? resolve(workspace.id)?.model
    if (route) agent.model.select(route)
  })
  ctx.on('working-directory/access', async ({ agent }, next) => {
    const directory = await next()
    if (ctx.workingDirectory.get(agent.session) === directory) sync(agent.session)
    return directory
  })
  ctx.on('session/event', (session, event) => {
    if (event.type === 'workspace-root/change') release(session)
  }, { prepend: true })
  ctx.on('agent/disposed', ({ agent }) => release(agent.session))
  ctx.on('domain/changed', change => {
    if (change.domain === 'workspace') queueMicrotask(refresh)
  })
  ctx.effect(() => () => {
    for (const session of live.keys()) release(session)
  })
  return refresh
}
