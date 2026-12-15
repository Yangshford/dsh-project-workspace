const { chromium } = require('playwright-core')
const { spawn, execFileSync } = require('node:child_process')
const { copyFileSync, mkdirSync, mkdtempSync, realpathSync, symlinkSync, writeFileSync } = require('node:fs')
const { join, resolve } = require('node:path')
const { tmpdir } = require('node:os')
const assert = require('node:assert/strict')
const { setTimeout: delay } = require('node:timers/promises')

async function smoke() {
  const root = realpathSync(mkdtempSync(join(tmpdir(), 'workspace-e2e-')))
  const env = { ...process.env, DSH_HOME: root }
  const cli = process.argv.slice(2)
  assert.ok(cli.length > 0, 'Pass the DSH CLI command')
  execFileSync(cli[0], [...cli.slice(1), 'web', '--dump-config'], { env, cwd: root })
  const modules = join(root, 'profiles/web/node_modules')
  mkdirSync(modules, { recursive: true })
  symlinkSync(resolve('.'), join(modules, 'dsh-project-workspace'), 'dir')
  const probe = join(root, 'probe.yml')
  const probeDir = join(modules, 'workspace-test')
  mkdirSync(probeDir)
  copyFileSync('test/probe.cjs', join(probeDir, 'index.cjs'))
  writeFileSync(join(probeDir, 'package.json'), '{"name":"workspace-test","version":"1.0.0","main":"index.cjs"}')
  writeFileSync(probe, '- insert:\n    - id: workspace-test\n      name: workspace-test\n')
  const args = [...cli.slice(1), 'web', '--patch', resolve('cordis.patch.yml'), '--patch', probe, '--no-open', '--port', '0']
  const host = spawn(cli[0], args, { env, cwd: root, stdio: ['ignore','pipe','pipe'] })
  let log = ''
  let browser, page
  host.stdout.on('data', data => { log += data })
  host.stderr.on('data', data => { log += data })
  async function waitFor(fn, label) {
    for (let attempts = 0; attempts < 100; attempts++) {
      const value = fn()
      if (value) return value
      if (host.exitCode !== null) break
      await delay(120)
    }
    throw new Error(label)
  }
  try {
    const url = await waitFor(() => log.match(/http:\/\/127\.0\.0\.1:\d+\/\?token=[\w-]+/)?.[0], 'DSH did not start')
    browser = await chromium.launch({ channel: 'chrome', headless: true })
    page = await browser.newPage({ locale: 'zh-CN', viewport: { width: 1200, height: 840 } })
    page.setDefaultTimeout(9000)
    page.on('pageerror', error => console.error(error.message))
    const click = name => page.getByRole('button', { name, exact: true }).first().click()
    const fill = (label, value) => page.getByLabel(label, { exact: true }).first().fill(value)
    await page.goto(url)
    const onboarding = page.locator('body:not(:has(.pw-editor))').getByText('开始使用', { exact: true })
    await page.addLocatorHandler(onboarding, async () => {
      await page.keyboard.press('Escape')
    })
    await page.locator('.pw-tree').waitFor()
    await delay(1000)
    if (await page.getByText('预览版说明', { exact: true }).count()) await click('继续')
    await delay(500)
    await click('新建项目')
    if (process.platform === 'linux') {
      await click('浏览')
      await click('退出浏览')
    }
    await fill('项目名称', 'Atlas')
    await click('图层')
    await click('紫色')
    const folders = ['desktop', 'services'].map(name => join(root, name))
    for (const folder of folders) {
      mkdirSync(folder)
      await fill('文件夹路径', folder)
      await click('添加')
      await page.locator('.pw-choice').getByText(folder, { exact: true }).waitFor()
    }
    await click('创建项目')
    await click('在 Atlas 主目录新建会话')
    const checkRoots = (index, shared) => waitFor(() => {
      const line = log.split('\n').filter(line => line.startsWith('TEST_POLICY ')).at(-1)
      const policies = line ? JSON.parse(line.slice(12)) : []
      return policies.some(([cwd, paths]) => cwd === folders[index] && paths.includes(folders[1 - index]) === shared)
    }, 'Unexpected sandbox roots for ' + folders[index])
    await checkRoots(0, true)
    await click('在 services 新建会话')
    await checkRoots(1, true)
    await click('编辑 Atlas')
    await click('设为主目录')
    await page.getByRole('switch').click()
    await click('保存更改')
    await checkRoots(1, false)
    await click('原生工作区')
    await click('切换到项目')
    await page.reload()
    await page.locator('.pw-folder').filter({ hasText: 'services' }).locator('.pw-tag').waitFor()
    await click('编辑 Atlas')
    await click('归档项目')
    await click('已归档项目 · 1')
    await click('恢复')
    await page.getByRole('switch').waitFor()
    assert.equal(await page.getByRole('switch').isChecked(), false)
    await click('保存更改')
    await page.getByRole('button', { name: '编辑 Atlas' }).waitFor()
    console.log('PASS DSH project tree, shared roots, revocation, primary folder, reload, archive and restore')
  } catch (error) {
    console.error(log.replace(/token=[\w-]+/g, 'token=...').slice(-3000))
    if (page) console.error((await page.locator('body').innerText()).slice(0, 650))
    throw error
  } finally {
    host.kill('SIGINT')
    await browser?.close()
  }
}
smoke().catch(error => { console.error(error); process.exitCode = 1 })
