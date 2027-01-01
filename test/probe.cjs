// Loaded only in the smoke test's throwaway profile.
function directory(ctx, workspace) {
  return workspace.defaultEnvironmentId == null ? workspace.path
    : ctx.workspaceRegistry.environments.mainDirectory(workspace.defaultEnvironmentId)
}
exports.inject = ['workspaceRegistry', 'agents', 'sandboxPolicy', 'sessions', 'sessionData']
exports.apply = ctx => {
  let previous, started
  if (process.env.MANAGER_ONLY) {
    started = true
    const fs = require('node:fs')
    const join = require('node:path').join
    const root = process.env.DSH_HOME
    const create = async name => {
      const path = join(root, name)
      fs.mkdirSync(path)
      return ctx.workspaceRegistry.create(path)
    }
    Promise.all([create('desktop'),create('services')]).then(([w])=>seedExamples(ctx,w))
      .catch(error=>console.error('FIXTURE_ERROR',error))
  }
  ctx.effect(() => {
    const timer = setInterval(() => {
      const policies = []
      for (const workspace of ctx.workspaceRegistry.list()) {
        if (!started && /[\\/]desktop$/.test(directory(ctx, workspace)) && workspace.sessionIds.length) {
          started = true
          seedExamples(ctx, workspace).catch(e => console.error('FIXTURE_ERROR', e))
        }
        for (const id of workspace.sessionIds) {
          const agent = ctx.agents.get(id)
          if (!agent) continue
          const policy = ctx.sandboxPolicy.resolve({ session: agent.session })
          policies.push([policy.workspaceRoot, policy.additionalWritableRoots || []])
        }
      }
      const snapshot = JSON.stringify(policies)
      if (previous !== snapshot) console.log('TEST_POLICY ' + snapshot)
      previous = snapshot
    }, 150)
    return () => clearInterval(timer)
  })
}

async function seedExamples(ctx, workspace) {
  if (process.env.PREVIEW && !process.env.MANAGER_ONLY) {
    const path = require('node:path').join(process.env.DSH_HOME, 'sandbox')
    require('node:fs').mkdirSync(path)
    await ctx.workspaceRegistry.create(path)
  }
  const titles = ['整理接口文档', '侧栏交互细节', '统一设计变量', '修复构建缓存', '下周迭代清单']
  for (let i = 0; i < 28; i++) {
    const id = 'session-' + require('node:crypto').randomUUID()
    const time = Date.now() - (i + 1) * 60000
    const title = titles[i] || '验收记录 ' + i
    const seed = [
      ['turn/start', { turn: 1 }],
      ['step/start', { turn: 1, step: 1 }],
      ['user/message', { id: id + ':1', role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: title }] }],
      ['step/end', { turn: 1, step: 1 }],
      ['turn/end', { turn: 1, reason: { kind: 'completed' } }],
      ['session/title', { title, messageSeqs: [], source: { kind: 'user' } }],
    ].map(([type, data], seq) => ({ type, data, seq, time, ...(seq === 2 ? { surfaceOp: 'append' } : {}) }))
    const data = await ctx.sessionData.create(id, { cwd: directory(ctx, workspace), createdAt: time }, { seed })
    try {
      ctx.sessions.prepare(data, { mode: 'create' })
      await data.flush()
    } finally { await data.close() }
    await workspace.attachSession(id)
  }
  console.log('TEST_FIXTURES_READY')
}
