import { available, folderOf, bindProjects, spec, updatedState } from './projects.js'

export const name = '@yangyuchen/dsh-project-workspace'
export const inject = ['workspaceRegistry', 'storageDomain', 'connection', 'sandboxPolicy', 'workingDirectory']

export async function apply(ctx) {
  const domain = await ctx.storageDomain.open(spec)
  let pending = Promise.resolve()
  ctx.effect(() => async () => {
    await pending
    await domain.close()
  })
  const state = () => domain.global.get()
  const refresh = bindProjects(ctx, state)

  function snapshot() {
    const used = new Set(state().projects.filter(p => !p.archived).flatMap(p => p.folders))
    const missing = [...used].filter(id => !available(folderOf(ctx.workspaceRegistry, ctx.workspaceRegistry.get(id))))
    return { ...state(), missing }
  }

  ctx.connection.rpc.handle('/project-workspace', async (method, payload, signal, peer) => {
    if (peer?.principal.kind !== 'owner') {
      return { ok: false, error: { code: 'projects/forbidden', message: '仅限本机所有者管理项目', details: {} } }
    }
    try {
      signal.throwIfAborted()
      if (method === 'save') {
        const operation = pending.then(async () => {
          signal.throwIfAborted()
          const next = updatedState(state(), payload, ctx.workspaceRegistry)
          await domain.global.set(next)
          refresh()
        })
        pending = operation.catch(() => {})
        await operation
      } else if (method !== 'list') {
        throw new Error('未知的项目操作')
      }
      return { ok: true, value: snapshot() }
    } catch (error) {
      if (signal.aborted) throw error
      return { ok: false, error: { code: 'projects/failed', message: error.message, details: {} } }
    }
  })
}
