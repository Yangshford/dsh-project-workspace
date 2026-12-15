import { randomUUID } from 'node:crypto'
import { realpathSync, statSync } from 'node:fs'
import { isAbsolute, parse } from 'node:path'

function check(condition, message = '无效的项目设置') {
  if (!condition) throw new Error(message)
}

function readProject(input) {
  const { id, name, icon, color, pinned, shared, folders, primary, archived } = input
  check(typeof id === 'string' && id.length <= 64 && id)
  check(typeof name === 'string' && name.trim() && name.length <= 60, '请输入项目名称（最多 60 个字符）')
  check(typeof icon === 'string' && icon.length <= 32 && icon.trim())
  check(/^#[a-f0-9]{6}$/i.test(color))
  check(typeof pinned === 'boolean' && typeof shared === 'boolean' && typeof archived === 'boolean')
  check(Array.isArray(folders) && folders.length > 0 && folders.length <= 64, '每个项目需要 1 到 64 个文件夹')
  check(folders.every(folder => typeof folder === 'string' && folder.length <= 128 && folder))
  check(new Set(folders).size === folders.length && folders.includes(primary), '请选择有效的主目录')
  return { id, name: name.trim(), icon, color, pinned, shared, folders, primary, archived }
}

function readState(state) {
  check(Number.isSafeInteger(state.revision) && state.revision >= 0 && Array.isArray(state.projects))
  const projects = state.projects.map(readProject)
  check(new Set(projects.map(p => p.id)).size === projects.length)
  const active = projects.filter(p => !p.archived).flatMap(p => p.folders)
  check(new Set(active).size === active.length, '同一工作区只能加入一个启用中的项目')
  return { revision: state.revision, projects }
}

export const spec = {
  name: 'projectworkspace',
  version: 1,
  tables: {},
  global: {
    initial: { revision: 0, projects: [] },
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
  const existing = state.projects.find(p => p.id === request.project.id)
  if (request.project.id != null) check(existing, '找不到这个项目')
  const project = readProject({ ...request.project, id: existing?.id ?? randomUUID() })
  if (!project.archived) {
    for (const id of project.folders) {
      const workspace = registry.get(id)
      check(available(workspace), '目录已失效，请取消勾选后重新添加')
      check(!project.shared || parse(workspace.path).root !== workspace.path, '文件系统根目录不能开启共享写入')
    }
  }
  return readState({
    revision: state.revision + 1,
    projects: existing ? state.projects.map(p => p === existing ? project : p) : [...state.projects, project],
  })
}

export function bindProjects(ctx, state) {
  const registry = ctx.workspaceRegistry
  const live = new Map()

  function resolve(workspaceId) {
    const project = state().projects.find(p => !p.archived && p.folders.includes(workspaceId))
    if (!project) return
    const folders = project.folders.map(id => registry.get(id)).filter(available)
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
    const owner = registry.list().find(w => w.path === cwd && w.sessionIds.includes(session.id))
    if (!available(owner) || registry.archivedSessionIds.includes(session.id)) return
    const project = resolve(owner.id)
    if (!project?.shared || !project.root) return
    try {
      for (const path of project.paths) {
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
  ctx.on('agent/created', ({ agent }) => { sync(agent.session) })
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
