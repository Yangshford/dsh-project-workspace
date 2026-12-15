// Loaded only in the smoke test's throwaway profile.
exports.inject = ['workspaceRegistry', 'agents', 'sandboxPolicy', 'projectWorkspace']
exports.apply = ctx => {
  let previous
  ctx.effect(() => {
    const timer = setInterval(() => {
      const policies = []
      for (const workspace of ctx.workspaceRegistry.list()) {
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
