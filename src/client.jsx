window.__ModuleLoader__.load({
  id: 'dsh-project-workspace',
  factory(require) {
    const React = require('react')
    const { createPortal } = require('react-dom')
    const { useEffect, useState, useRef } = React
    const css = /* CSS */
    const palette = ['#6366d9', '#397bdc', '#138b96', '#309468', '#d38a29', '#de6342', '#d14c88', '#9655cf', '#76839b']
    const shapes = {
      folder: 'M3 7V5a1 1 0 0 1 1-1h6l2.5 3H20a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm0 3h18',
      cube: 'm12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
      code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
      layers: 'm12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
      star: 'm12 2 3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5 1.2-7-5-5 7-1z',
      book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
      terminal: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2Zm3 5 3 3-3 3m6 0h4',
      chart: 'M4 3v17h17M8 15v-4m5 4V5m5 10V8',
      heart: 'M12 21 3.5 12.5C-2 5 8 1 12 7c4-6 14-2 8.5 5.5z',
      globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
      briefcase: 'M4 7h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Zm4 0V4h8v3M2 12q10 4 20 0m-10 1v3',
      spark: 'M10 3q1 9 9 10-8 1-9 9-1-8-8-9 7-1 8-10ZM19 2v6m-3-3h6',
      pin: 'm14 3 7 7m-8-6-5 6-4 1 9 9 1-4 6-6M8 16l-6 6',
      plus: 'M5 12h14m-7-7v14',
      edit: 'm4 16 13-13 4 4L8 20l-5 1zM14 6l4 4',
      close: 'm6 6 12 12M6 18 18 6',
      check: 'm4 12 5 5L20 6',
      arrow: 'm9 5 7 7-7 7',
      search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
      archive: 'M2 4h20v5H2zm2 5v11h16V9m-11 4h6',
    }
    const icons = ['folder','cube','code','layers','star','book','terminal','chart','heart','globe','briefcase','spark']
    const labels = ['文件夹','立方体','代码','图层','星星','书本','终端','图表','爱心','地球','公文包','星光']
    const colors = ['靛蓝','蓝色','青色','绿色','琥珀','珊瑚','玫红','紫色','灰蓝']

    function Icon({ name, size = 16 }) {
      if (!Object.hasOwn(shapes, name)) return <span className="pw-emoji">{name}</span>
      return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={shapes[name]} />
      </svg>
    }

    function Mark({ project, large }) {
      return <span className={'pw-mark' + (large ? ' big' : '')} style={{ '--tint': project.color }}>
        <Icon name={project.icon} size={large ? 27 : 16}/>
      </span>
    }

    function Action({ label, icon, onClick, ...props }) {
      return <button type="button" title={label} aria-label={label} onClick={onClick}
        className="pw-action" {...props}><Icon name={icon}/></button>
    }

    function Editor({ initial, data, workspaces, close, save, api }) {
      const dialog = useRef()
      const [draft, set] = useState(initial)
      const [path, setPath] = useState('')
      const [error, setError] = useState('')
      const [busy, setBusy] = useState(false)
      const [extra, setExtra] = useState([])
      const [listing, setListing] = useState(null)
      const update = fields => set(prev => ({ ...prev, ...fields }))
      const occupied = new Set(data.projects.filter(p => p.id !== draft.id && !p.archived).flatMap(p => p.folders))
      const all = new Map([...extra, ...workspaces].map(w => [w.workspaceId, w]))
      const choices = [...draft.folders, ...[...all.keys()].filter(id => !draft.folders.includes(id) && !occupied.has(id))]
      useEffect(() => {
        dialog.current.showModal()
        dialog.current.querySelector('input').focus()
      }, [])

      function toggle(id) {
        const folders = draft.folders.includes(id) ? draft.folders.filter(key => key !== id) : [...draft.folders, id]
        update({ folders, primary: folders.includes(draft.primary) ? draft.primary : folders[0] })
      }

      async function run(task) {
        setError('')
        setBusy(true)
        try { await task() } catch (e) { setError(e.message) }
        finally { setBusy(false) }
      }

      function browse(directory) {
        run(async () => {
          try {
            setListing(await api.list(directory))
          } catch (e) {
            if (directory || e.rpcError?.code !== 'directory-picker/unavailable') throw e
            const picked = await api.pick()
            if (picked) await registerFolder(picked)
          }
        })
      }

      async function registerFolder(picked) {
        const workspace = await api.create(picked)
        const id = workspace.workspaceId
        if (occupied.has(id)) throw new Error('此目录已归入其他项目')
        if (!draft.folders.includes(id)) toggle(id)
        setExtra(prev => [...prev, workspace])
        setPath('')
        setListing(null)
        if (!draft.name.trim()) update({ name: workspace.title })
      }

      function addFolder(picked = path.trim()) {
        if (!picked) return browse()
        run(() => registerFolder(picked))
      }

      const submit = archived => run(async () => {
        await save({ ...draft, archived }, data.revision)
        close()
      })
      return <dialog ref={dialog} className="pw pw-editor" aria-labelledby="pw-title"
        onCancel={e => { e.preventDefault(); if (!busy) close() }}>
        <form onSubmit={e => { e.preventDefault(); if (!busy) submit(false) }}>
          <header>
            <h2 id="pw-title">{draft.id ? '编辑项目' : '新建项目'}</h2>
            <Action label="关闭" icon="close" onClick={close} disabled={busy}/>
          </header>
          <fieldset disabled={busy}>
            <div className="pw-identity">
              <Mark project={draft} large/>
              <input required aria-label="项目名称" maxLength={60} placeholder="项目名称" value={draft.name}
                onChange={e => update({ name: e.target.value })}/>
              <Action label={draft.pinned ? '取消置顶' : '置顶项目'} icon="pin"
                aria-pressed={draft.pinned} onClick={() => update({ pinned: !draft.pinned })}/>
            </div>
            <div className="pw-icons">
              {icons.map((icon, i) => <Action key={icon} icon={icon} label={labels[i]}
                aria-pressed={draft.icon === icon} onClick={() => update({ icon })}/>)}
            </div>
            <div className="pw-palette">
              {palette.map((color, i) => <button key={color} type="button" aria-label={colors[i]}
                style={{ '--tint': color }} aria-pressed={draft.color === color} onClick={() => update({ color })}>
                {draft.color === color && <Icon name="check" size={14}/>}
              </button>)}
              <input className="pw-custom" placeholder="自定义表情" aria-label="自定义表情" maxLength={32}
                value={icons.includes(draft.icon) ? '' : draft.icon}
                onChange={e => update({ icon: e.target.value.trim() || 'folder' })}/>
            </div>
            <div className="pw-label"><strong>项目文件夹</strong><small>已选 {draft.folders.length} 个</small></div>
            {listing ? <div className="pw-browser">
              <div className="pw-add">
                <button type="button" className="pw-btn" disabled={listing.crumbs.length < 2}
                  onClick={() => browse(listing.crumbs.at(-2).path)}>上一级</button>
                <span className="pw-fill pw-truncate" title={listing.path}>{listing.path}</span>
                <Action label="退出浏览" icon="close" onClick={() => setListing(null)}/>
              </div>
              <div className="pw-folders">
                {listing.entries.map(item => <button key={item.path} type="button" title={item.path}
                  onClick={() => browse(item.path)}><Icon name="folder"/><span className="pw-fill pw-truncate">{item.name}</span>
                  <Icon name="arrow" size={12}/></button>)}
                {!listing.entries.length && <small>没有子目录</small>}
              </div>
              <button className="pw-btn" type="button" onClick={() => addFolder(listing.path)}>选用当前目录</button>
            </div> : <>
            <div className="pw-folders">
              {choices.map(id => {
                const folder = all.get(id)
                const selected = draft.folders.includes(id)
                const invalid = !folder || data.missing.includes(id)
                return <div className="pw-choice" key={id}>
                  <label>
                    <input type="checkbox" checked={selected} onChange={() => toggle(id)}/>
                    <span className="pw-fill"><b>{folder?.title || '工作区已失效'}</b>
                      <small title={folder?.path}>{folder?.path || id}</small></span>
                  </label>
                  {invalid ? <small className="pw-error">不可用</small> : selected &&
                    <button type="button" className="pw-primary" aria-pressed={id === draft.primary}
                      onClick={() => update({ primary: id })}>{id === draft.primary ? '主目录' : '设为主目录'}</button>}
                </div>
              })}
            </div>
            <div className="pw-add">
              <input value={path} aria-label="文件夹路径" placeholder="粘贴绝对路径，或浏览选择"
                onChange={e => setPath(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addFolder() } }}/>
              <button className="pw-btn" type="button" onClick={() => addFolder()}><Icon name="folder"/>
                {path.trim() ? '添加' : '浏览'}</button>
            </div>
            </>}
            <label className="pw-share"><span><b>共享项目写入权限</b>
              <small>{draft.shared ? '项目内已有和新建会话均可在工作区写入模式下修改所选目录。' : '仅分组显示，会话沿用各自的工作区权限。'}</small></span>
              <input type="checkbox" role="switch" checked={draft.shared} onChange={e => update({ shared: e.target.checked })}/>
            </label>
          </fieldset>
          {error && <div className="pw-error" role="alert">{error}</div>}
          <footer>
            {draft.id && <button className="pw-link" type="button" disabled={busy}
              onClick={() => submit(true)}><Icon name="archive"/>归档项目</button>}
            <span className="pw-fill"/>
            <button className="pw-btn" type="button" disabled={busy} onClick={close}>取消</button>
            <button className="pw-btn accent" disabled={busy || !!listing || !draft.name.trim() || !draft.folders.length || !!path.trim()}>
              {draft.id ? '保存更改' : '创建项目'}
            </button>
          </footer>
        </form>
      </dialog>
    }

    function age(timestamp) {
      const minutes = Math.floor((Date.now() - timestamp) / 60000)
      if (minutes < 1) return '刚刚'
      if (minutes < 60) return minutes + '分'
      if (minutes < 1440) return Math.floor(minutes / 60) + '时'
      return Math.floor(minutes / 1440) + '天'
    }

    function Tree({ api, sessions, workspaces, data, edit }) {
      const [filter, setFilter] = useState(null)
      const [closed, setClosed] = useState({})
      const [archive, setArchive] = useState(false)
      const query = filter?.trim().toLowerCase() || ''
      const matches = text => text.toLowerCase().includes(query)
      const toggle = key => setClosed(prev => ({ ...prev, [key]: !prev[key] }))
      const projects = data.projects.filter(p => !p.archived).sort((a, b) => Number(b.pinned) - Number(a.pinned))
      const archived = data.projects.filter(p => p.archived)
      const folders = new Map(workspaces.items.map(w => [w.workspaceId, w]))
      const assigned = new Set(projects.flatMap(p => p.folders))
      const loose = workspaces.items.filter(w => !assigned.has(w.workspaceId))
      const current = Object.values(sessions.byId).find(row => row.retainedBy?.mainView)?.id
      const hidden = new Set(workspaces.archivedSessionIds)
      const pinned = new Set(workspaces.pinnedSessionIds)

      function folderRow(id, project) {
        const folder = folders.get(id)
        const primary = id === project?.primary
        const match = matches((project?.name || '') + ' ' + folder?.title + ' ' + folder?.path)
        const rows = (folder?.sessionIds || []).map(sid => sessions.byId[sid]).filter(row =>
          row && !hidden.has(row.id) && row.origin !== 'subagent' && row.origin !== 'side' &&
          (!row.blank || current === row.id) && (match || matches(row.title || row.displayTitle || ''))
        ).sort((a, b) => Number(pinned.has(b.id)) - Number(pinned.has(a.id)) || b.updatedAt - a.updatedAt)
        if (!match && !rows.length) return null
        const expanded = !!query || !closed[id]
        const invalid = !folder || data.missing.includes(id)
        const title = folder?.title || '工作区已失效'
        return <div key={id} className="pw-folder">
          <div className="pw-line">
            <button type="button" className="pw-main" title={folder?.path} aria-expanded={expanded} onClick={() => toggle(id)}>
              <Icon name="folder" size={15}/><span className="pw-truncate">{title}</span>
              {invalid ? <small className="pw-error">失效</small> : primary && <small className="pw-tag">主目录</small>}
            </button>
            {!invalid && <Action icon="plus" label={'在 ' + title + ' 新建会话'} onClick={() => api.start(id)}/>}
          </div>
          {expanded && rows.map(row => <button type="button" key={row.id} className="pw-session"
            aria-current={current === row.id ? 'page' : undefined}
            title={row.title || row.displayTitle} onClick={() => api.open(row.id)}>
            {row.running ? <i aria-label="运行中"/> : pinned.has(row.id) && <Icon name="pin" size={12}/>}
            <span className="pw-fill pw-truncate">{row.blank ? '新会话' : row.title || row.displayTitle}</span>
            <small>{age(row.updatedAt)}</small>
          </button>)}
        </div>
      }

      const groups = projects.map(p => {
        const rows = p.folders.map(id => folderRow(id, p)).filter(Boolean)
        if (!rows.length) return null
        const expanded = !!query || !closed[p.id]
        const disabled = !folders.has(p.primary) || data.missing.includes(p.primary)
        return <section key={p.id} style={{ '--tint': p.color }}>
          <div className="pw-line pw-project">
            <button type="button" className="pw-main" title={p.name} aria-expanded={expanded} onClick={() => toggle(p.id)}>
              <Mark project={p}/><strong className="pw-truncate">{p.name}</strong>
              {p.pinned && <Icon name="pin" size={12}/>}
            </button>
            <Action label={'编辑 ' + p.name} icon="edit" onClick={() => edit(p)}/>
            <Action label={'在 ' + p.name + ' 主目录新建会话'} icon="plus" onClick={() => api.start(p.primary)} disabled={disabled}/>
          </div>
          {expanded && <div className="pw-branch">{rows}</div>}
        </section>
      }).filter(Boolean)
      const rest = loose.map(w => folderRow(w.workspaceId)).filter(Boolean)
      return <div className="pw pw-tree">
        <div className="pw-bar">
          {filter === null ? <>
            <strong className="pw-fill">项目</strong>
            <Action label="搜索项目、目录和会话" icon="search" onClick={() => setFilter('')}/>
            <Action label="新建项目" icon="plus" onClick={() => edit()}/>
          </> : <>
            <input autoFocus aria-label="搜索" placeholder="搜索项目、目录和会话" value={filter}
              onChange={e => setFilter(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') setFilter(null) }}/>
            <Action label="结束搜索" icon="close" onClick={() => setFilter(null)}/>
          </>}
        </div>
        <div className="pw-scroll">
          {groups}
          {query && !groups.length && !rest.length && <p>没有匹配的项目或会话</p>}
          {!projects.length && !query && <div className="pw-empty">
            <div className="pw-art"><Icon name="folder" size={39}/><Icon name="folder" size={39}/></div>
            <strong>把相关文件夹放在一起</strong>
            <button type="button" className="pw-btn" onClick={() => edit()}><Icon name="plus"/>新建项目</button>
          </div>}
          {!!rest.length && <>
            <button type="button" className="pw-label pw-toggle" aria-expanded={!closed.loose}
              onClick={() => toggle('loose')}>独立工作区<Icon name="arrow" size={12}/></button>
            {(!closed.loose || query) && rest}
          </>}
          {!!archived.length && !query && <>
            <button type="button" className="pw-label pw-toggle" aria-expanded={archive}
              onClick={() => setArchive(!archive)}>已归档项目 · {archived.length}<Icon name="arrow" size={12}/></button>
            {archive && archived.map(p => <div key={p.id} className="pw-line">
              <Mark project={p}/><span className="pw-fill pw-truncate">{p.name}</span>
              <button type="button" className="pw-link" onClick={() => {
                edit({ ...p, archived: false, shared: false })
              }}>恢复</button>
            </div>)}
          </>}
        </div>
      </div>
    }

    function Sidebar({ wide, api, workspaces, sessions }) {
      const [target, setTarget] = useState(null)
      const [data, setData] = useState(null)
      const [error, setError] = useState('')
      const [native, setNative] = useState(false)
      const [editor, setEditor] = useState(null)
      const anchor = useRef()
      const loading = useRef(0)
      const apply = value => {
        setData(old => old && old.revision > value.revision ? old : value)
        setError('')
      }
      function reload() {
        const request = ++loading.current
        api.call('list', {}).then(value => {
          if (request === loading.current) apply(value)
        }).catch(e => { if (request === loading.current) setError(e.message) })
      }
      useEffect(() => {
        reload()
        window.addEventListener('focus', reload)
        const stop = api.onReset(reload)
        return () => { loading.current++; stop(); window.removeEventListener('focus', reload) }
      }, [workspaces.items])
      useEffect(() => {
        if (!wide) return
        const sidebar = anchor.current?.closest('[data-slot="sidebar"]')
        if (!sidebar) return
        const locate = () => setTarget(sidebar.querySelector('[data-slot="sidebar.workspaces"]')?.parentElement)
        locate()
        const observer = new MutationObserver(locate)
        observer.observe(sidebar, { subtree: true, childList: true })
        return () => observer.disconnect()
      }, [wide])

      function edit(project) {
        const initial = project || { name: '', folders: [], icon: 'folder', color: palette[0], pinned: false, shared: true }
        setEditor({ initial, data })
      }

      async function save(project, revision) {
        try {
          const value = await api.call('save', { revision, project })
          loading.current++
          apply(value)
        } catch (e) {
          reload()
          throw e
        }
      }
      const show = wide && target && data && !native
      return <>
        <span ref={anchor} hidden/>
        <style>{css}</style>
        {wide && <div className="pw pw-switch">
          {error ? <button title={error} type="button" onClick={reload}>重试加载项目</button> :
            <button type="button" onClick={() => { setNative(!native); if (native) reload() }}>
              <Icon name={native ? 'layers' : 'folder'}/>{native ? '切换到项目' : '原生工作区'}
            </button>}
        </div>}
        {show && createPortal(<Tree api={api} sessions={sessions} workspaces={workspaces} data={data} edit={edit}/>, target)}
        {editor && <Editor {...editor} workspaces={workspaces.items} api={api} save={save} close={() => setEditor(null)}/>}
      </>
    }

    return {
      inject: ['slots', 'connection', 'workspaces', 'sessions', 'uiWorkspace'],
      apply(ctx) {
        const connection = ctx.get('connection')
        const api = {
          async call(method, payload) {
            const result = await connection.rpc.call('/project-workspace', method, payload, AbortSignal.timeout(15000))
            if (!result.ok) throw new Error(result.error.message)
            return result.value
          },
          onReset: callback => ctx.on('connection/reset', callback),
          start: id => ctx.uiWorkspace.startSession(id),
          open: id => ctx.uiWorkspace.openSession(id),
          list: directory => ctx.uiWorkspace.listDirectory(directory, AbortSignal.timeout(15000)),
          pick: () => window.__DSH_DIRECTORY_PICKER__?.pick?.() ?? ctx.uiWorkspace.pickDirectory(),
          create: path => ctx.workspaces.create({ path }),
        }
        function Entry({ wide, useWorkspaces, useSessions }) {
          const workspaces = useWorkspaces(s => s)
          const sessions = useSessions(s => s)
          return <Sidebar wide={wide} api={api} workspaces={workspaces} sessions={sessions}/>
        }
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action', id: 'project-workspace', order: 10,
        }, Entry))
      },
    }
  },
})
