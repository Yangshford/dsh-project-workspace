window.__ModuleLoader__.load({
  id: '@yangyuchen/dsh-project-workspace',
  factory(require) {
    const React = require('react')
    const { createPortal } = require('react-dom')
    const { useEffect, useState, useRef, useSyncExternalStore } = React
    const css = /* CSS */
    const palette = ['#6366d9', '#397bdc', '#138b96', '#309468', '#d38a29', '#de6342', '#d14c88', '#9655cf', '#76839b','#b65c38','#128375','#bf4663']
    const emptyProject = (sessions = []) => ({ name: '', folders: [], primary: '', sessions, icon: 'folder',
      color: palette[0], pinned: false, shared: true })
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
      more: 'M5 12h.1m6.9 0h.1m6.9 0h.1M5 11a1 1 0 1 0 .1 0M12 11a1 1 0 1 0 .1 0M19 11a1 1 0 1 0 .1 0',
      collapse: 'm6 4 6 5 6-5M6 20l6-5 6 5',
      expand: 'm6 9 6-5 6 5M6 15l6 5 6-5',
      group: 'M3 4h6v5H3zM6 9v9h6m-6-5h6m2-2h7v4h-7zm0 6h7v4h-7z',
      chat: 'M21 11.5a8.5 8.5 0 0 1-8.5 8.5H8l-5 3 1.5-5.5A8.5 8.5 0 1 1 21 11.5Z',
      archive: 'M2 4h20v5H2zm2 5v11h16V9m-11 4h6',
      unassign: 'M3 7V5a1 1 0 0 1 1-1h6l2.5 3H20a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm0 3h18M9 14h6',
      remove: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
      manage: 'M3 5l2 2 3-4M11 5h10M3 12l2 2 3-4m3 2h10M3 19l2 2 3-4m3 2h10',
    }
    const icons = ['folder','cube','code','layers','star','book','terminal','chart','heart','globe','briefcase','spark']
    const labels = ['文件夹','立方体','代码','图层','星星','书本','终端','图表','爱心','地球','公文包','星光']
    const colors = ['靛蓝','蓝色','青色','绿色','琥珀','珊瑚','玫红','紫色','灰蓝','赤陶','松绿','莓红']

    const emoji = ['🚀 🛠️ 🧩 🤖 💻 🧪 🔌 🔐 🛰️ ⚙️ 🧠 🗂️','✍️ 📚 📝 📐 📊 🗓️ 📦 🎓 💡 📷 🎨 🎧','🌱 🌙 🔥 🍊 ☕ 🪐 🌊 🏔️ 🐳 🐈 🎯 🏠'].flatMap(row => row.split(' '))

    function Icon({ name, size = 16 }) {
      if (!Object.hasOwn(shapes, name)) return <span className="pw-emoji">{name}</span>
      return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={shapes[name]} />
      </svg>
    }

    function AssignMenuIcon() {
      return <Icon name="folder" size={14}/>
    }

    function UnassignMenuIcon() {
      return <Icon name="unassign" size={14}/>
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

    function Editor({ initial, data, workspaces, sessions, archivedSessions, close, save, api }) {
      const dialog = useRef()
      const restoring = initial.archived
      const [draft, set] = useState(initial)
      const [path, setPath] = useState('')
      const [error, setError] = useState('')
      const [busy, setBusy] = useState(false)
      const [extra, setExtra] = useState([])
      const [listing, setListing] = useState(null)
      const update = fields => set(prev => ({ ...prev, ...fields }))
      const occupied = new Set(data.projects.filter(p => p.id !== draft.id && !p.archived).flatMap(p => p.folders))
      const claimed = new Set(data.projects.filter(p => p.id !== draft.id && !p.archived).flatMap(p => p.sessions))
      const all = new Map([...extra, ...workspaces].map(w => [w.workspaceId, w]))
      const places = new Map()
      for (const workspace of all.values()) for (const id of workspace.sessionIds || []) places.set(id, workspace)
      const sessionTitle = row => row.title || row.displayTitle || '新会话'
      const [hidden, setHidden] = useState(data.hidden)
      const [query, search] = useState('')
      const [reveal, showHidden] = useState(false)
      const [sessionQuery, searchSessions] = useState('')
      const choices = [...all.keys()].filter(id => !draft.folders.includes(id) && !occupied.has(id) &&
        (reveal || !hidden.includes(id)) && (all.get(id).title + ' ' + all.get(id).path).toLowerCase().includes(query.toLowerCase()))
      const candidates = Object.values(sessions).filter(row => row && !row.blank && row.origin !== 'subagent' &&
        row.origin !== 'side' && !draft.sessions.includes(row.id) && !claimed.has(row.id) && !archivedSessions.includes(row.id) &&
        [sessionTitle(row), places.get(row.id)?.title, row.cwd].join(' ').toLowerCase().includes(sessionQuery.trim().toLowerCase()))
        .sort((a, b) => b.updatedAt - a.updatedAt)
      useEffect(() => {
        dialog.current.showModal()
        dialog.current.querySelector('input').focus()
      }, [])

      function toggle(id) {
        const folders = draft.folders.includes(id) ? draft.folders.filter(key => key !== id) : [...draft.folders, id]
        update({ folders, primary: folders.includes(draft.primary) ? draft.primary : folders[0] || '' })
      }

      function toggleSession(id) {
        update({ sessions: draft.sessions.includes(id) ? draft.sessions.filter(key => key !== id) : [...draft.sessions, id] })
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
        await save({ ...draft, archived }, data.revision, hidden)
        close()
      })
      return <dialog ref={dialog} className="pw pw-editor" aria-labelledby="pw-title"
        onCancel={e => { e.preventDefault(); if (!busy) close() }}>
        <form onSubmit={e => { e.preventDefault(); if (!busy) submit(false) }}>
          <header>
            <h2 id="pw-title">{restoring ? '恢复项目' : draft.id ? '编辑项目' : '新建项目'}</h2>
            <Action label="关闭" icon="close" onClick={close} disabled={busy}/>
          </header>
          <div className="pw-editor-body">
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
            <details className="pw-symbols"><summary>更多图标 · 开发、创作与生活</summary>
              <div className="pw-icons">{emoji.map(icon => <Action key={icon} icon={icon} label={icon}
                aria-pressed={draft.icon === icon} onClick={() => update({ icon })}/>)}</div>
            </details>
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
              {draft.folders.map(id => {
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
            <details className="pw-candidates">
              <summary>添加已有工作区 · {choices.length}</summary>
              <div className="pw-add">
                <input aria-label="筛选工作区" placeholder="按名称或路径筛选" value={query}
                  onChange={e => search(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') e.preventDefault() }}/>
                <button type="button" className="pw-btn" onClick={() => showHidden(!reveal)}>
                  {reveal ? '收起隐藏项' : '显示隐藏项'} · {hidden.length}</button>
              </div>
              <div className="pw-folders">{choices.map(id => <div className="pw-choice" key={id}>
                <label><input type="checkbox" checked={false} onChange={() => toggle(id)}/>
                  <span className="pw-fill"><b>{all.get(id).title}</b><small>{all.get(id).path}</small></span></label>
                <button type="button" className="pw-link" onClick={() => setHidden(hidden.includes(id)
                  ? hidden.filter(k => k !== id) : [...hidden, id])}>{hidden.includes(id) ? '取消隐藏' : '隐藏'}</button>
              </div>)}</div>
            </details>
            </>}
            <div className="pw-label"><strong>单独会话</strong><small>已选 {draft.sessions.length} 条 · 保留原工作区，仅调整归组</small></div>
            {!!draft.sessions.length && <div className="pw-folders">
              {draft.sessions.map(id => {
                const row = sessions[id]
                const title = row ? sessionTitle(row) : '会话已失效'
                const place = row && (places.get(id)?.title || row.cwd || '')
                return <div className="pw-choice" key={id}>
                  <span className="pw-fill"><b>{title}</b>{place && <small title={place}>{place}</small>}</span>
                  <button type="button" className="pw-link" aria-label={'移出单独会话 ' + title} onClick={() => toggleSession(id)}>移除</button>
                </div>
              })}
            </div>}
            <details className="pw-candidates">
              <summary>添加已有会话 · {candidates.length}</summary>
              <div className="pw-add">
                <input aria-label="筛选会话" placeholder="按标题或工作区筛选" value={sessionQuery}
                  onChange={e => searchSessions(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') e.preventDefault() }}/>
              </div>
              <div className="pw-folders">{candidates.map(row => <div className="pw-choice" key={row.id}>
                <label><input type="checkbox" checked={false} onChange={() => toggleSession(row.id)}/>
                  <span className="pw-fill"><b>{sessionTitle(row)}</b><small>{places.get(row.id)?.title || row.cwd || '无工作区'}</small></span></label>
              </div>)}</div>
            </details>
            {!!draft.folders.length && <Model api={api} value={draft.model} change={model => update({ model })} fallback="跟随全局模型"/>}
            <label className="pw-share"><span><b>共享项目写入权限</b>
              <small>{!draft.folders.length ? '单独会话只改变归组，不改变工作区或写入权限。' : draft.shared ? '项目内已有和新建会话均可在工作区写入模式下修改所选目录。' : '仅分组显示，会话沿用各自的工作区权限。'}</small></span>
              <input type="checkbox" role="switch" checked={!!draft.folders.length && draft.shared} disabled={!draft.folders.length} onChange={e => update({ shared: e.target.checked })}/>
            </label>
          </fieldset>
          </div>
          {error && <div className="pw-error" role="alert">{error}</div>}
          <footer>
            {draft.id && !restoring && <button className="pw-link" type="button" disabled={busy}
              onClick={() => submit(true)}><Icon name="archive"/>归档项目</button>}
            <span className="pw-fill"/>
            <button className="pw-btn" type="button" disabled={busy} onClick={close}>取消</button>
            <button className="pw-btn accent" disabled={busy || !!listing || !draft.name.trim() || (!draft.folders.length && !draft.sessions.length) || !!path.trim()}>
              {restoring ? '确认恢复' : draft.id ? '保存更改' : '创建项目'}
            </button>
          </footer>
        </form>
      </dialog>
    }

    function AssignProject({ sessionId, title, data, error, close, assign, edit }) {
      const dialog = useRef()
      const results = useRef()
      const [query, search] = useState('')
      const [busy, setBusy] = useState(false)
      const active = data.projects.filter(p => !p.archived)
      const direct = active.find(p => p.sessions.includes(sessionId))?.id
      const ordered = direct ? [...active.filter(p => p.id === direct), ...active.filter(p => p.id !== direct)] : active
      const visible = ordered.filter(p => p.name.toLowerCase().includes(query.trim().toLowerCase()))
      useEffect(() => {
        dialog.current.showModal()
        dialog.current.querySelector('input').focus()
      }, [])
      useEffect(() => { if (results.current) results.current.scrollTop = 0 }, [query])
      async function choose(projectId) {
        if (busy) return
        setBusy(true)
        if (await assign(sessionId, projectId)) close()
        else setBusy(false)
      }
      const meta = p => [p.folders.length && p.folders.length + ' 个文件夹', p.sessions.length && p.sessions.length + ' 条会话']
        .filter(Boolean).join(' · ') || '空项目'
      return <dialog ref={dialog} className="pw pw-editor pw-assign" aria-labelledby="pw-assign-title"
        onCancel={e => { e.preventDefault(); if (!busy) close() }}>
        <form onSubmit={e => e.preventDefault()}>
          <header>
            <h2 id="pw-assign-title">归入项目</h2>
            <Action label="关闭" icon="close" onClick={close} disabled={busy}/>
          </header>
          <div className="pw-assign-body" onKeyDown={e => {
            if (e.nativeEvent.isComposing || !['ArrowDown','ArrowUp'].includes(e.key)) return
            const rows = [...e.currentTarget.querySelectorAll('.pw-assign-results button:enabled')]
            if (!rows.length) return
            e.preventDefault()
            const index = rows.indexOf(e.target)
            rows[e.key === 'ArrowDown' ? (index + 1) % rows.length : index < 1 ? rows.length - 1 : index - 1].focus()
          }}>
            <p className="pw-assign-lead">选择「<b>{title}</b>」要归入的项目。只改变显示位置，不改变工作区或权限。</p>
            <label className="pw-find"><Icon name="search" size={15}/>
              <input type="search" placeholder={'搜索 ' + active.length + ' 个启用项目'} aria-label="搜索项目"
                value={query} onChange={e => search(e.target.value)} onKeyDown={e => {
                  if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
                  e.preventDefault()
                  if (!query.trim()) return
                  const first = visible.find(p => p.id !== direct)
                  if (first) choose(first.id)
                }}/>
            </label>
            <div className="pw-results pw-assign-results" ref={results} role="group" aria-label="启用中的项目">
              {visible.map(p => <button key={p.id} type="button" disabled={p.id === direct || busy}
                aria-pressed={p.id === direct} onClick={() => choose(p.id)}>
                <Mark project={p}/>
                <span className="pw-fill pw-truncate">{p.name}</span>
                <small className="pw-truncate">{meta(p)}</small>
                {p.id === direct && <Icon name="check" size={15}/>}
              </button>)}
              {!visible.length && <small className="pw-zero">{active.length ? '没有匹配的项目' : '还没有启用中的项目'}</small>}
            </div>
            {error && <p className="pw-error pw-assign-error" role="alert">{error}</p>}
          </div>
          <footer>
            {direct && <button className="pw-link" type="button" disabled={busy} onClick={() => choose(null)}>
              <Icon name="unassign"/>取消归入</button>}
            <span className="pw-fill"/>
            <button className="pw-btn" type="button" disabled={busy} onClick={() => edit(emptyProject([sessionId]))}>新建项目…</button>
            <button className="pw-btn" type="button" disabled={busy} onClick={close}>取消</button>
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

    function Picker({ label, options, value, onChange, placeholder, initialOpen = false }) {
      const [open, toggle] = useState(initialOpen)
      const [query, search] = useState('')
      const trigger = useRef()
      const results = useRef()
      useEffect(() => { if (results.current) results.current.scrollTop = 0 }, [query])
      const current = options.find(o => o.id === value)
      const visible = options.filter(o => [o.title, o.path, o.note].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
      function close() {
        toggle(false)
        search('')
        trigger.current?.focus({ preventScroll: true })
      }
      function choose(item) {
        if (item.disabled) return
        onChange(item.id)
        close()
      }
      return <div className="pw-picker" onKeyDown={e => {
        if (!open || e.nativeEvent.isComposing) return
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close() }
        if (!['ArrowDown','ArrowUp'].includes(e.key)) return
        const rows = [...e.currentTarget.querySelectorAll('.pw-results button:enabled')]
        if (!rows.length) return
        e.preventDefault()
        const index = rows.indexOf(e.target)
        rows[e.key === 'ArrowDown' ? (index + 1) % rows.length : index < 1 ? rows.length - 1 : index - 1].focus()
      }}>
        <button type="button" ref={trigger} className="pw-pick" aria-label={label} aria-expanded={open}
          onClick={() => open ? close() : toggle(true)} title={current?.path || current?.title}>
          {current?.path && <Icon name="folder"/>}
          <span className="pw-fill pw-truncate">{current?.title || label}
            {current?.path && <small className="pw-truncate">{current.path}</small>}</span>
          <Icon name="arrow" size={14}/>
        </button>
        {open && <>
          {placeholder && <label className="pw-find"><Icon name="search" size={15}/>
            <input type="search" autoFocus={!initialOpen || !!current} placeholder={placeholder} aria-label={placeholder}
              value={query} onChange={e => search(e.target.value)} onKeyDown={e => {
                if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
                e.preventDefault()
                const first = visible.find(o => !o.disabled)
                if (first) choose(first)
              }}/></label>}
          <div className="pw-results" ref={results} role="group" aria-label={label}>
            {visible.map(item => <button key={item.id} type="button" disabled={item.disabled}
              aria-pressed={item.id === value} title={item.path || item.title} onClick={() => choose(item)}>
              {item.path && <Icon name="folder"/>}
              <span className="pw-fill pw-truncate">{item.title}
                {item.path && <small className="pw-truncate">{item.path}</small>}</span>
              {item.note && <small className="pw-truncate">{item.note}</small>}
              {item.id === value && <Icon name="check" size={15}/>}
            </button>)}
            {!visible.length && <small className="pw-zero">{options.length ? '没有匹配项' : '暂无可选项'}</small>}
          </div>
        </>}
      </div>
    }

    function Model({ api, value, change, fallback }) {
      const [groups, set] = useState([])
      const [error, fail] = useState('')
      useEffect(() => {
        api.models().then(result => {
          if (result.ok) set(result.value.groups)
          else fail(result.error.message)
        }).catch(e => fail(e.message))
      }, [])
      const models = groups.flatMap(g => g.models.map(m => ({
        provider: g.id, model: m.id, label: (g.name || g.id) + ' / ' + (m.name || m.id), efforts: m.reasoning?.efforts,
      })))
      const index = models.findIndex(m => m.provider === value?.provider && m.model === value?.model)
      const efforts = models[index]?.efforts
      return <div className="pw-model">
        <span className="pw-label"><strong>新会话默认模型</strong></span>
        <Picker label="提供商和模型" value={value ? String(index) : ''} placeholder="搜索提供商或模型"
          options={[{id:'', title:fallback},
            ...(value && index < 0 ? [{id:'-1', title:value.provider + ' / ' + value.model + ' · 未在列表中', disabled:true}] : []),
            ...models.map((m,i) => ({id:String(i), title:m.label}))]}
          onChange={key => {
            const item = models[key]
            change(item ? { provider:item.provider, model:item.model } : null)
          }}/>
        {!!efforts?.length && <><span className="pw-label"><strong>推理强度</strong></span>
          <Picker label="推理强度" value={value.reasoningEffort || ''}
            options={[{id:'',title:'默认推理强度'}, ...efforts.map(e => ({id:e.id, title:e.name || e.id}))]}
            onChange={key => change({ ...value, reasoningEffort:key || undefined })}/>
        </>}
        {error && <small className="pw-error">{error}</small>}
      </div>
    }

    function usePreference(key, initial) {
      const [value, set] = useState(() => {
        try { return JSON.parse(localStorage.getItem('pw.' + key)) ?? initial } catch { return initial }
      })
      useEffect(() => {
        try { localStorage.setItem('pw.' + key, JSON.stringify(value)) } catch {}
      }, [value, key])
      return [value, set]
    }

    function pinRanks(ids) {
      const ranks = new Map(ids.map((id, i) => [id, i]))
      const rank = id => ranks.get(id) ?? ranks.size
      return { has: id => ranks.has(id), compare: (a, b) => rank(a) - rank(b) }
    }

    const noPanelSubscription = () => () => {}

    // The layout keeps the current conversation selected while a global panel covers it.
    // Hide our selection then too, matching the native session tree.
    function usePanelActive(ctx) {
      const info = ctx.layout?.panelInfo
      return useSyncExternalStore(info ? info.subscribe : noPanelSubscription,
        () => info ? info.getSnapshot().activePanelId !== null : false,
        () => false)
    }

    function Tree({ api, manager, sessions, workspaces, data, statuses, bindScrollerRef, panelActive }) {
      const [filter, setFilter] = useState(null)
      const [levels, setLevels] = usePreference('levels', {})
      const [folds, setFolds] = usePreference('folds', {})
      const [searchFolds, setSearchFolds] = useState({})
      const searching = filter !== null
      const closed = searching ? searchFolds : folds
      const toggle = key => {
        const update = searching ? setSearchFolds : setFolds
        update(prev => ({ ...prev, [key]: !prev[key] }))
      }
      const [grouped, group] = usePreference('grouped', false)
      const drag = useRef()
      const query = filter?.trim().toLowerCase() || ''
      const matches = text => text.toLowerCase().includes(query)
      const level = key => query ? 2 : levels[key] || 0
      const setLevel = (key, value) => setLevels(prev => ({ ...prev, [key]: value }))
      const projects = data.projects.filter(p => !p.archived)
      const folders = new Map(workspaces.items.map(w => [w.workspaceId, w]))
      const assigned = new Set(projects.flatMap(p => p.folders))
      // Directly assigned sessions leave their folder listing and render under the project.
      const owner = new Map(projects.flatMap(p => p.sessions.map(id => [id, p.id])))
      const home = new Map()
      for (const workspace of workspaces.items) for (const id of workspace.sessionIds || []) home.set(id, workspace)
      const folderPins = pinRanks(data.pinnedFolders)
      const loose = workspaces.items.filter(w => !assigned.has(w.workspaceId))
        .sort((a, b) => folderPins.compare(a.workspaceId, b.workspaceId))
      const current = panelActive ? undefined : Object.values(sessions.byId).find(row => row.retainedBy?.mainView)?.id
      const hidden = new Set(workspaces.archivedSessionIds)
      const pinned = pinRanks(workspaces.pinnedSessionIds)
      const unavailable = id => !folders.has(id) || data.missing.includes(id)
      const keys = [...projects.map(p => p.id), ...folders.keys()]
      const expanded = !closed.tree && (
        projects.some(p => !closed[p.pinned ? 'pinned' : 'projects'] && level(p.id)) ||
        (!closed.loose && loose.some(w => level(w.workspaceId)))
      )
      function toggleAll() {
        if (!expanded) setFolds({})
        setLevels(expanded ? {} : Object.fromEntries(keys.map(id => [id, 1])))
      }
      function heading(key, name, count) {
        const title = (closed[key] ? '展开' : '收起') + name
        return <button type="button" className={key === 'tree' ? 'pw-disclosure pw-fill' : 'pw-disclosure pw-heading'}
          title={title} aria-label={title} aria-expanded={!closed[key]} onClick={() => toggle(key)}>
          <Icon name="arrow" size={13}/>
          {key === 'tree' ? <strong>{name}</strong> : <>{name}<span>{count}</span></>}
        </button>
      }
      const order = (a,b) => pinned.compare(a.id, b.id) || b.updatedAt - a.updatedAt
      function entries(id, project) {
        const folder = folders.get(id)
        const match = matches([project?.name, folder?.title, folder?.path].join(' '))
        const rows = (folder?.sessionIds || []).map(sid => sessions.byId[sid]).filter(row =>
          row && !owner.has(row.id) && !hidden.has(row.id) && row.origin !== 'subagent' && row.origin !== 'side' &&
          (!row.blank || current === row.id || row.running || pinned.has(row.id)) && (match || matches(row.title || row.displayTitle || ''))
        ).map(row => {
          const status = statuses.get(row.id)
          return { ...row, folder, bucket: id, running: status?.running ?? row.running,
            completionUnread: status?.completionUnread, pendingInteraction: status?.pendingInteraction }
        }).sort(order)
        return { id, folder, rows, visible: match || rows.length }
      }

      function directRows(project) {
        const match = matches(project.name)
        const rows = project.sessions.map(id => {
          const row = sessions.byId[id]
          if (!row || hidden.has(row.id) || row.origin === 'subagent' || row.origin === 'side') return null
          if (row.blank && current !== row.id && !row.running && !pinned.has(row.id)) return null
          const folder = home.get(row.id) || { workspaceId: undefined, title: '未关联工作区', path: row.cwd || '' }
          const status = statuses.get(row.id)
          return { ...row, folder, bucket: project.id + ':sessions', running: status?.running ?? row.running,
            completionUnread: status?.completionUnread, pendingInteraction: status?.pendingInteraction }
        }).filter(Boolean)
        return (query && !match ? rows.filter(row => matches(row.title || row.displayTitle || '')) : rows).sort(order)
      }

      function badges(rows, keys) {
        return [['pendingInteraction','待审批'],['running','运行中'],['completionUnread','未读']].map(([flag, label]) => {
          const items = rows.filter(r => r[flag])
          if (!items.length) return null
          const title = label + ' · ' + items.length
          return <button type="button" className={'pw-status ' + flag} key={flag} title={title} aria-label={title}
            onClick={() => {
              const row = items[0]
              for (const key of [...keys, row.folder.workspaceId, row.bucket]) if (key) setLevel(key, 2)
              api.open(row.id)
              requestAnimationFrame(() => document.querySelector('.pw-tree [data-session-id="' + CSS.escape(row.id) + '"]')
                ?.scrollIntoView({ block: 'nearest' }))
            }}><i/>{items.length > 1 ? items.length : ''}</button>
        })
      }

      const visible = []
      const attempted = useRef(new Set())
      useEffect(() => {
        for (const row of visible) {
          if (row.blank || row.title || attempted.current.has(row.id)) continue
          attempted.current.add(row.id)
          api.refreshTitle(row.id)
        }
      })
      // A project surface assigns the session; only a folder header (or a loose
      // workspace) migrates it to another workspace.
      const moving = useRef(null)
      const ghost = useRef()
      const ghostTitle = useRef()
      const ghostMeta = useRef()
      const dragLive = useRef()
      useEffect(() => () => {
        cancelSessionDrag(moving.current)
        moving.current = null
      }, [])
      // The ghost follows the pointer imperatively; React only mounts its hidden shell.
      function placeGhost(d, x, y) {
        const el = ghost.current
        if (!el) return
        const size = d.ghostSize || (d.ghostSize = { width: el.offsetWidth, height: el.offsetHeight })
        const left = Math.max(8, Math.min(window.innerWidth - size.width - 8, x + 14))
        const top = Math.max(8, Math.min(window.innerHeight - size.height - 8, y + 14))
        el.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`
      }
      function liftGhost(d, x, y) {
        const el = ghost.current
        const title = d.row.blank ? '新会话' : d.row.title || d.row.displayTitle || '未命名'
        d.source?.classList.add('pw-dragging')
        if (dragLive.current) dragLive.current.textContent = '正在拖动「' + title + '」'
        if (!el) return
        ghostTitle.current.textContent = title
        ghostMeta.current.textContent = d.row.folder.title || d.row.folder.path || '会话'
        d.ghostSize = null
        placeGhost(d, x, y)
        void el.offsetWidth
        el.classList.add('pw-active')
      }
      function startSessionDrag(e, row) {
        if ((!manager && !projects.length) || row.blank || e.button !== 0 || e.pointerType === 'touch') return
        e.currentTarget.setPointerCapture(e.pointerId)
        const d = { row, x: e.clientX, y: e.clientY, pointerId: e.pointerId, capture: e.currentTarget,
          source: e.currentTarget.closest('.pw-chat') }
        d.onKey = ev => {
          if (ev.key !== 'Escape') return
          ev.preventDefault()
          ev.stopPropagation()
          cancelSessionDrag(d)
        }
        d.onBlur = () => cancelSessionDrag(d)
        window.addEventListener('keydown', d.onKey, true)
        window.addEventListener('blur', d.onBlur)
        moving.current = d
      }
      function clearSessionDrop(d) {
        d.target?.classList.remove('pw-drop')
        d.target?.removeAttribute('data-pw-hint')
        d.area?.classList.remove('pw-drop-area')
        d.area = null
      }
      function stopSessionDrag(d) {
        window.removeEventListener('keydown', d.onKey, true)
        window.removeEventListener('blur', d.onBlur)
        clearSessionDrop(d)
        d.source?.classList.remove('pw-dragging')
        ghost.current?.classList.remove('pw-active')
        if (dragLive.current) dragLive.current.textContent = ''
      }
      // Keep pointer capture until release so the cancelled drag cannot turn into a row click.
      function cancelSessionDrag(d = moving.current) {
        if (!d || d.cancelled) return
        d.cancelled = true
        stopSessionDrag(d)
      }
      function trackSession(e) {
        const d = moving.current
        if (!d || d.cancelled || e.pointerId !== d.pointerId || (!d.active && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6)) return
        if (!d.active) {
          d.active = true
          liftGhost(d, e.clientX, e.clientY)
        } else placeGhost(d, e.clientX, e.clientY)
        const area = e.currentTarget.closest('.pw-scroll')
        const bounds = area.getBoundingClientRect()
        if (e.clientY < bounds.top + 22) area.scrollTop -= 12
        if (e.clientY > bounds.bottom - 22) area.scrollTop += 12
        const hit = document.elementFromPoint(e.clientX, e.clientY)
        const folder = hit?.closest('.pw-folder[data-pw-folder]')
        const header = folder?.querySelector(':scope > .pw-line[data-row-key^="workspace:"]')
        const project = hit?.closest('[data-pw-project]')
        const projectId = project?.dataset.pwProject
        const homeId = d.row.folder.workspaceId
        const ownedBy = owner.get(d.row.id)
        let next = null, kind = null, targetId = '', hint = ''
        const titleOf = () => folder?.querySelector('.pw-main .pw-truncate')?.textContent || folder?.dataset.pwFolder || ''
        const backHome = () => {
          next = header || folder
          kind = 'unassign'
          hint = '取消归入，回到工作区「' + titleOf() + '」'
        }
        if (folder && header?.contains(hit)) {
          // A folder header targets its workspace. Direct sessions can return to their original workspace without moving anything.
          if (ownedBy && folder.dataset.pwFolder === homeId) backHome()
          else if (manager && folder.dataset.pwFolder !== homeId && !unavailable(folder.dataset.pwFolder)) {
            next = header
            kind = 'folder'
            targetId = folder.dataset.pwFolder
            hint = '移至工作区「' + titleOf() + '」'
          }
        } else if (projectId && !d.source?.contains(hit) && ownedBy !== projectId) {
          // A small involuntary movement over the source row itself is not a drop.
          next = project.querySelector(':scope > .pw-line.pw-project')
          kind = 'group'
          targetId = projectId
          hint = '归入「' + (projects.find(p => p.id === projectId)?.name || '') + '」'
        } else if (!project && folder) {
          if (ownedBy && folder.dataset.pwFolder === homeId) backHome()
          else if (manager && folder.dataset.pwFolder !== homeId && !unavailable(folder.dataset.pwFolder)) {
            next = header || folder
            kind = 'folder'
            targetId = folder.dataset.pwFolder
            hint = '移至工作区「' + titleOf() + '」'
          }
        }
        if (next && !area.contains(next)) { next = null; kind = null; targetId = ''; hint = '' }
        if (d.target === next && d.kind === kind && d.targetId === targetId) return
        clearSessionDrop(d)
        d.target = next
        d.kind = kind
        d.targetId = targetId
        if (!next) {
          if (dragLive.current) dragLive.current.textContent = '拖动中，暂无可用目标'
          return
        }
        d.area = kind === 'group' ? next.closest('[data-pw-project]') : next.closest('.pw-folder')
        d.area?.classList.add('pw-drop-area')
        next.dataset.pwHint = hint
        next.classList.add('pw-drop')
        if (dragLive.current) dragLive.current.textContent = hint
      }
      function finishSession(e) {
        const d = moving.current
        if (!d || e.pointerId !== d.pointerId) return
        const up = e.type === 'pointerup'
        if (up && !d.cancelled && e.button === 0 && d.active) trackSession(e)
        moving.current = null
        stopSessionDrag(d)
        if (!up) return
        if (d.cancelled || e.button !== 0) return suppressClick(e.currentTarget)
        if (!d.active) return
        suppressClick(e.currentTarget)
        if (!d.target) return
        if (d.kind === 'group') return api.assign(d.row.id, d.targetId)
        if (d.kind === 'unassign') return api.assign(d.row.id, null)
        manager?.open({ action: 'move', id: d.row.id, target: d.targetId,
          from: d.row.folder.workspaceId, title: d.row.title || d.row.displayTitle })
      }

      function sessionRows(key, rows, showFolder, targets = showFolder) {
        const all = level(key) === 2
        const limit = 5 + rows.filter(row => pinned.has(row.id)).length
        return <>
          {(all ? rows : rows.slice(0, limit)).map(row => {
            visible.push(row)
            const title = row.blank ? '新会话' : row.title || row.displayTitle || '未命名'
            return <div className="pw-line pw-chat" data-session-id={row.id} data-row-key={'session:' + row.id}
              data-pw-folder={targets ? row.folder.workspaceId : undefined}
              key={row.id} onContextMenu={e => { cancelSessionDrag(); api.menu(e, row) }}>
              <button type="button" className="pw-session" data-movable={!row.blank && (manager || projects.length) ? '' : undefined}
                onPointerDown={e => startSessionDrag(e, row)} onPointerMove={trackSession}
                onPointerUp={finishSession} onPointerCancel={finishSession} onLostPointerCapture={finishSession}
                aria-current={current === row.id ? 'page' : undefined}
                title={title + (row.folder.path ? ' · ' + row.folder.path : '')} onClick={() => api.open(row.id)}>
                <span className="pw-fill pw-truncate">{title}</span>
                {showFolder && <small className="pw-tag pw-truncate">{row.folder.title}</small>}
                <small>{age(row.updatedAt)}</small>
              </button>
              {badges([row], [key])}
              <Action icon="pin" label={(pinned.has(row.id) ? '取消置顶会话 ' : '置顶会话 ') + title}
                aria-pressed={pinned.has(row.id)} onClick={() => api.pinSession(row.id, !pinned.has(row.id))}/>
              <Action label={'管理 ' + title} icon="more" onClick={e => api.menu(e, row)}/>
            </div>
          })}
          {!rows.length && <small className="pw-none">暂无会话</small>}
          {!query && rows.length > limit && <button type="button" className="pw-link" onClick={() => setLevel(key, all ? 1 : 2)}>
            {all ? (limit > 5 ? '只看置顶和最近 5 条' : '只看最近 5 条') : '显示全部 ' + rows.length + ' 条会话'}</button>}
        </>
      }

      function folderRow({ id, folder, rows, visible }, project) {
        if (!visible) return null
        const title = folder?.title || '工作区已失效'
        const isPinned = folderPins.has(id)
        return <div key={id} className={project ? 'pw-folder' : 'pw-folder pw-loose'} data-pw-folder={unavailable(id) ? undefined : id}>
          <div className="pw-line" data-row-key={'workspace:' + id}>
            <button type="button" className="pw-main" title={folder?.path} aria-expanded={!!level(id)}
              onClick={() => setLevel(id, level(id) ? 0 : 1)}>
              {project ? <Icon name="folder" size={15}/> : <Mark project={{ icon: 'folder', color: 'var(--muted)' }}/>}<span className="pw-truncate">{title}</span>
              {unavailable(id) ? <small className="pw-error">失效</small> :
                id === project?.primary && <small className="pw-tag">主目录</small>}
            </button>
            {badges(rows, [id])}
            {(folder || isPinned) && <Action icon="pin" label={(isPinned ? '取消置顶文件夹 ' : '置顶文件夹 ') + title}
              aria-pressed={isPinned} onClick={() => api.update({ action: 'pinFolder', id, pinned: !isPinned })}/>}
            {!project && <Action icon="remove" label={'移除工作区 ' + title} onClick={() => api.remove(folder)}/>}
            {!unavailable(id) && <Action icon="plus" label={'在 ' + title + ' 新建会话'} onClick={() => api.start(id)}/>}
          </div>
          {!!level(id) && <div className={project ? undefined : 'pw-branch'}>{sessionRows(id, rows, false)}</div>}
        </div>
      }

      function directGroup(project, rows) {
        if (!rows.length) return null
        const key = project.id + ':sessions'
        return <div key={key} className="pw-folder pw-direct" data-pw-group={project.id}>
          <div className="pw-line" data-row-key={key}>
            <span className="pw-main pw-direct-title"><Mark project={{ icon: 'chat', color: 'var(--muted)' }}/>
              <span className="pw-truncate">单独会话</span></span>
            {badges(rows, [key])}
          </div>
          <div className="pw-branch">{sessionRows(key, rows, true, false)}</div>
        </div>
      }

      const zone = (pinned, before) => ({ 'data-pw-zone': pinned ? 'pin' : 'normal', 'data-before': before })
      function startDrag(e, p) {
        if (query || e.button !== 0 || e.pointerType === 'touch') return
        e.currentTarget.setPointerCapture(e.pointerId)
        drag.current = { id: p.id, y: e.clientY }
      }
      function trackDrag(e) {
        const d = drag.current
        if (!d || (!d.active && Math.abs(e.clientY - d.y) < 5)) return
        d.active = true
        d.target?.classList.remove('pw-over', 'pw-after')
        d.target = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-pw-zone]')
        const bounds = d.target?.getBoundingClientRect()
        d.after = d.target?.dataset.before && e.clientY > bounds.top + bounds.height / 2
        d.target?.classList.add(d.after ? 'pw-after' : 'pw-over')
        const area = e.currentTarget.closest('.pw-scroll')
        const rect = area.getBoundingClientRect()
        if (e.clientY < rect.top + 20) area.scrollTop -= 10
        if (e.clientY > rect.bottom - 20) area.scrollTop += 10
      }
      function suppressClick(button) {
        function suppress(ev) { ev.preventDefault(); ev.stopPropagation() }
        button.addEventListener('click', suppress, { capture: true, once: true })
        setTimeout(() => button.removeEventListener('click', suppress, true), 0)
      }
      function endDrag(e) {
        const d = drag.current
        if (!d) return
        drag.current = null
        d.target?.classList.remove('pw-over', 'pw-after')
        if (!d.active || e.type === 'pointercancel') return
        suppressClick(e.currentTarget)
        if (!d.target || d.target.dataset.before === d.id) return
        const pinned = d.target.dataset.pwZone === 'pin'
        const group = projects.filter(p => p.pinned === pinned && p.id !== d.id)
        const index = group.findIndex(p => p.id === d.target.dataset.before)
        api.update({ action: 'move', id: d.id, pinned,
          beforeId: d.after ? group[index + 1]?.id : d.target.dataset.before })
      }
      function section(pinned) {
        const key = pinned ? 'pinned' : 'projects'
        const list = projects.filter(p => p.pinned === pinned).map(p => {
          const folders = closed[key] && !query ? [] : p.folders.map(id => entries(id, p)).filter(f => f.visible)
          const direct = closed[key] && !query ? [] : directRows(p)
          return { p, folders, direct }
        }).filter(item => !query || item.folders.length || item.direct.length)
        if (!list.length && (pinned || !projects.length || query)) return null
        return <div className="pw-section" {...zone(pinned)}>
          {heading(key, pinned ? '置顶' : '项目', list.length)}
          {!closed[key] && list.map(renderProject)}
        </div>
      }
      function renderProject({ p, folders, direct }) {
        const pinned = p.pinned
        folders.sort((a, b) => folderPins.compare(a.id, b.id))
        const rows = [...folders.flatMap(f => f.rows), ...direct].sort(order)
        return <section key={p.id} style={{ '--tint': p.color }} data-pw-project={p.id}
          data-pw-folder={p.folders.length === 1 && !unavailable(p.primary) ? p.primary : undefined}>
          <div className="pw-line pw-project" data-row-key={'workspace:' + (p.primary || p.id)}
            data-pw-group={p.id} {...zone(pinned, p.id)}>
            <button type="button" className="pw-main" title={p.name} aria-expanded={!!level(p.id)}
              onPointerDown={e => startDrag(e, p)} onPointerMove={trackDrag}
              onPointerUp={endDrag} onPointerCancel={endDrag}
              onClick={() => setLevel(p.id, level(p.id) ? 0 : 1)}>
              <Mark project={p}/><strong className="pw-truncate">{p.name}</strong>
            </button>
            {badges(rows, [p.id])}
            <Action label={(pinned ? '取消置顶 ' : '置顶 ') + p.name} icon="pin" aria-pressed={pinned}
              onClick={() => api.update({ action: 'move', id: p.id, pinned: !pinned })}/>
            <Action label={'编辑 ' + p.name} icon="edit" onClick={() => api.edit(p)}/>
            {!!p.folders.length && <Action label={'在 ' + p.name + ' 主目录新建会话'} icon="plus" onClick={() => api.start(p.primary)}
              disabled={unavailable(p.primary)}/>}
          </div>
          {!!level(p.id) && <div className="pw-branch" data-pw-group={!p.folders.length ? p.id : undefined}>
            {grouped && p.folders.length > 1
              ? <>{folders.map(f => folderRow(f, p))}{directGroup(p, direct)}</>
              : sessionRows(p.id, rows, p.folders.length > 1)}
          </div>}
        </section>
      }
      const rest = closed.tree ? [] : loose.map(w => entries(w.workspaceId)).filter(f => f.visible)
      const top = !closed.tree && section(true), other = !closed.tree && section(false)
      return <div className="pw pw-tree" data-collapsed={!!closed.tree}>
        <div className="pw-bar">
          {filter === null ? <>
            {heading('tree', '项目与会话')}
            <Action label="搜索项目、目录和会话" icon="search" onClick={() => { setSearchFolds({}); setFilter('') }}/>
            <div className="pw-tools" role="group" aria-label="视图选项">
              <Action label="原生工作区" icon="folder" onClick={api.native}/>
              <Action label={grouped ? '合并显示会话' : '按文件夹分组'} icon={grouped ? 'layers' : 'group'} onClick={() => group(!grouped)}/>
              <Action label={expanded ? '全部收起' : '全部展开'} icon={expanded ? 'collapse' : 'expand'}
                onClick={toggleAll}/>
            </div>
            {manager && <Action label="批量管理会话" icon="manage" onClick={() => manager.open({})}/>}
            <Action label="新建项目" icon="plus" onClick={() => api.edit()}/>
          </> : <>
            <input autoFocus aria-label="搜索" placeholder="搜索项目、目录和会话" value={filter}
              onChange={e => { setSearchFolds({}); setFilter(e.target.value) }} onKeyDown={e => { if (e.key === 'Escape') setFilter(null) }}/>
            <Action label="结束搜索" icon="close" onClick={() => setFilter(null)}/>
          </>}
        </div>
        <div className="pw-scroll" data-sidebar-list-area="" ref={bindScrollerRef} hidden={!!closed.tree}>
          {top}{other}
          {query && !top && !other && !rest.length && <p>没有匹配的项目或会话</p>}
          {!projects.length && !query && <div className="pw-empty">
            <div className="pw-art"><Icon name="folder" size={39}/><Icon name="folder" size={39}/></div>
            <strong>把相关文件夹放在一起</strong>
            <button type="button" className="pw-btn" onClick={() => api.edit()}><Icon name="plus"/>新建项目</button>
          </div>}
          {!!rest.length && <>
            {heading('loose', '独立工作区', rest.length)}
            {!closed.loose && rest.map(f => folderRow(f))}
          </>}
        </div>
        <span ref={dragLive} className="pw-sr" role="status" aria-live="polite" aria-atomic="true"/>
        {createPortal(<div ref={ghost} className="pw pw-drag-ghost" aria-hidden="true">
          <div className="pw-drag-ghost-card">
            <span className="pw-drag-ghost-icon"><Icon name="chat" size={14}/></span>
            <span className="pw-drag-ghost-copy"><b ref={ghostTitle}/><small ref={ghostMeta}/></span>
          </div>
        </div>, document.body)}
      </div>
    }

    function RemoveWorkspace({ folder, close, remove }) {
      const dialog = useRef()
      const [busy, setBusy] = useState(false)
      const [error, setError] = useState('')
      useEffect(() => { dialog.current.showModal() }, [])
      async function confirm() {
        setBusy(true)
        try { await remove(folder.workspaceId); close() }
        catch (e) { setBusy(false); setError(e.message) }
      }
      return <dialog ref={dialog} className="pw pw-editor" aria-label="移除独立工作区"
        onCancel={e => { e.preventDefault(); if (!busy) close() }}>
        <form onSubmit={e => e.preventDefault()}>
          <header><h2>移除独立工作区</h2></header>
          <div className="pw-editor-body">
            <fieldset><b>{folder.title}</b><small>{folder.path}</small>
              <p>仅从 DSH 列表移除，磁盘文件和会话记录都会保留。已有会话可在原生视图的「未分组」中找到。</p>
              {error && <p className="pw-error" role="alert">{error}</p>}
            </fieldset>
          </div>
          <footer><span className="pw-fill"/>
            <button type="button" className="pw-btn" disabled={busy} onClick={close}>取消</button>
            <button type="button" className="pw-btn pw-error" disabled={busy} onClick={confirm}>确认移除</button>
          </footer>
        </form>
      </dialog>
    }

    return {
      inject: ['slots', 'layout', 'connection', 'workspaces', 'sessions', 'uiWorkspace', 'contextMenus', 'remote', 'remote.models'],
      apply(ctx) {
        const connection = ctx.get('connection')
        const listeners = new Set()
        let state = { data: null, error: '', modal: null }
        const patch = fields => {
          state = { ...state, ...fields }
          for (const listener of listeners) listener()
        }
        const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn) }
        const useStore = () => React.useSyncExternalStore(subscribe, () => state)
        const fail = e => patch({ error: e.message })
        async function call(method, payload) {
          const result = await connection.rpc.call('/project-workspace', method, payload,
            AbortSignal.timeout(15000))
          if (!result.ok) throw new Error(result.error.message)
          return result.value
        }
        const accept = data => {
          if (!state.data || data.revision >= state.data.revision) patch({ data, error: '' })
        }
        const reload = () => call('list', {}).then(accept, fail)
        const save = async payload => {
          try { accept(await call('save', { revision: state.data.revision, ...payload })) }
          catch (e) { await reload(); throw e }
        }
        const api = {
          update: payload => save(payload).catch(fail),
          assign: async (id, projectId) => {
            try {
              await save({ action: 'assignSession', id, projectId })
              const name = projectId && state.data.projects.find(p => p.id === projectId)?.name
              ctx.contextMenus.notify(name ? '已归入「' + name + '」' : '已取消归入', true)
              return true
            } catch (e) {
              fail(e)
              ctx.contextMenus.notify(e.message)
              return false
            }
          },
          chooseProject: (id, title) => patch({ modal: { assign: { sessionId: id, title: title || '该会话' } }, error: '' }),
          remove: folder => patch({ modal: { folder } }),
          refreshTitle: id => ctx.sessions.refreshProjections(id).catch(() => {}),
          edit: initial => patch({ modal: { initial: initial || emptyProject(), data: state.data }, error: '' }),
          models: () => ctx.remote.models.catalog(),
          start: async workspaceId => {
            try {
              const { projects, workspaceModels } = state.data
              if (workspaceModels[workspaceId] || projects.some(p => p.model && !p.archived && p.folders.includes(workspaceId))) {
                await ctx.uiWorkspace.openSession(await ctx.sessions.create({ workspaceId }))
              } else await ctx.uiWorkspace.startSession(workspaceId)
            } catch (e) { fail(e) }
          },
          open: id => ctx.uiWorkspace.openSession(id),
          pinSession: async (id, pinned) => {
            try {
              if (pinned) await ctx.uiWorkspace.pinSession(id)
              else await ctx.uiWorkspace.unpinSession(id)
            } catch (error) { fail(error) }
          },
          menu: (event, row) => {
            event.preventDefault()
            const rect = event.currentTarget.getBoundingClientRect()
            ctx.contextMenus.open({ kind: 'session', value: { sessionId: row.id,
              displayTitle: row.title || row.displayTitle || '新会话' } },
              { x: event.clientX || rect.left, y: event.clientY || rect.bottom })
          },
          list: directory => ctx.uiWorkspace.listDirectory(directory, AbortSignal.timeout(15000)),
          pick: () => window.__DSH_DIRECTORY_PICKER__?.pick?.() ?? ctx.uiWorkspace.pickDirectory(),
          create: path => ctx.workspaces.create({ path }),
        }

        ctx.slots.inject('contextMenu.icon', () => {
          const assign = ctx.slots.register({ name: 'contextMenu.icon', key: 'project-workspace.assign' }, AssignMenuIcon)
          const unassign = ctx.slots.register({ name: 'contextMenu.icon', key: 'project-workspace.unassign' }, UnassignMenuIcon)
          return () => { assign(); unassign() }
        })
        ctx.effect(() => ctx.contextMenus.register({
          id: 'project-workspace.assign', target: 'session', order: 350,
          resolve({ sessionId, displayTitle }) {
            const actions = [{ id: 'pw-assign', label: '归入项目', icon: { key: 'project-workspace.assign' },
              run: () => api.chooseProject(sessionId, displayTitle) }]
            const active = state.data?.projects.filter(p => !p.archived) || []
            if (active.some(p => p.sessions.includes(sessionId))) {
              actions.push({ id: 'pw-unassign', label: '取消归入', icon: { key: 'project-workspace.unassign' },
                run: () => api.assign(sessionId, null) })
            }
            return actions
          },
        }))

        ctx.inject(['sessionManagement'], scope => {
          patch({ manager: scope.sessionManagement })
          scope.effect(() => () => patch({ manager: null }))
        })

        function Entry({ useWorkspaces, useSessions, useSessionStatus, useSectionScroller }) {
          const workspaces = useWorkspaces(s => s)
          const sessions = useSessions(s => s)
          const statuses = useSessionStatus(s => s)
          const { bindScrollerRef } = useSectionScroller()
          const { data, manager } = useStore()
          const panelActive = usePanelActive(ctx)
          return data && <Tree {...{ api, manager, workspaces, sessions, statuses, bindScrollerRef, data, panelActive }}/>
        }

        function Controls({ wide, useWorkspaces, useSessions }) {
          const { data, error, modal } = useStore()
          const workspaces = useWorkspaces(s => s.items)
          const sessions = useSessions(s => s.byId)
          const archivedSessions = useWorkspaces(s => s.archivedSessionIds)
          const anchor = useRef()
          const [header, setHeader] = useState(null)
          const [native, setNative] = usePreference('native', false)
          useEffect(() => {
            reload()
            window.addEventListener('focus', reload)
            const stop = ctx.on('connection/reset', reload)
            return () => { stop(); window.removeEventListener('focus', reload) }
          }, [workspaces])
          useEffect(() => {
            if (!wide || !native) return
            const sidebar = anchor.current?.closest('[data-slot="sidebar"]')
            if (!sidebar) return
            const locate = () => setHeader(sidebar.querySelector('[data-sidebar-workspace-header]'))
            locate()
            const observer = new MutationObserver(locate)
            observer.observe(sidebar, { subtree: true, childList: true })
            return () => { observer.disconnect(); setHeader(null) }
          }, [wide, native])
          const show = !!(wide && data?.enabled && !native)
          useEffect(() => {
            api.native = () => setNative(true)
            if (!show) return
            const dispose = ctx.slots.register({ name: 'sidebar.workspaces', priority: -10 }, Entry)
            return () => { dispose() }
          }, [show])
          const close = () => patch({ modal: null, error: '' })
          const toggle = <span className="pw pw-switch">
            <Action label="项目视图" icon="layers" onClick={() => { setNative(false); reload() }}/>
          </span>
          return <>
            <span ref={anchor} hidden/><style>{css}</style>
            {wide && native && data?.enabled && (header ? createPortal(toggle, header) : toggle)}
            {error && wide && <button type="button" className="pw pw-error" onClick={reload}>{error} · 重试</button>}
            {modal?.initial && <Editor {...modal} api={api} workspaces={workspaces} sessions={sessions}
              archivedSessions={archivedSessions} close={close}
              save={(project, revision, hidden) => save({ project, revision, hidden })}/>}
            {modal?.assign && <AssignProject {...modal.assign} data={data} error={error}
              close={close} assign={api.assign} edit={api.edit}/>}
            {modal?.folder && <RemoveWorkspace folder={modal.folder} close={close} remove={async id => {
              if (data.projects.some(p => !p.archived && p.folders.includes(id))) throw Error('此工作区已加入项目')
              await ctx.workspaces.delete(id)
            }}/>}
          </>
        }

        function Settings({ useWorkspaces }) {
          const { data, error } = useStore()
          const workspaces = useWorkspaces(s => s.items)
          const [id, select] = useState('')
          const archived = data?.projects.filter(p => p.archived) ?? []
          const selected = workspaces.find(w => w.workspaceId === id)
          const project = data?.enabled && data.projects.find(p => !p.archived && p.folders.includes(id))
          return <div className="pw pw-settings">
            <h2>项目与会话</h2>
            {data && <>
              <label className="pw-share"><span><b>启用项目</b>
                <small>关闭后切回原生工作区，停用项目模型和共享写入权限。已保存的配置会保留。</small></span>
                <input type="checkbox" role="switch" checked={data.enabled}
                  onChange={e => api.update({ action: 'enabled', enabled: e.target.checked })}/>
              </label>
              <h3>工作区模型</h3>
              <small>新会话优先使用工作区模型，其次是项目模型，最后是全局默认模型。</small>
              <Picker label="选择工作区" value={id} onChange={select} initialOpen placeholder="搜索工作区名称或路径"
                options={workspaces.map(w => ({
                  id:w.workspaceId, title:w.title, path:w.path, note:data.workspaceModels[w.workspaceId]?.model,
                }))}/>
              {selected && <Model key={id} api={api} value={data.workspaceModels[id]}
                fallback={project?.model ? '跟随项目 · ' + project.model.provider + ' / ' + project.model.model : '跟随全局模型'}
                change={model => api.update({ action: 'workspaceModel', id, model })}/>}
              <h3>已归档项目{archived.length > 0 && ' · ' + archived.length}</h3>
              {!archived.length ? <small>暂无已归档项目</small> : <div className="pw-archives">
                {archived.map(p => <div className="pw-choice" key={p.id}>
                  <Mark project={p}/>
                  <span className="pw-fill"><b title={p.name}>{p.name}</b><small>{[p.folders.length && p.folders.length + ' 个文件夹',
                    p.sessions.length && p.sessions.length + ' 条单独会话'].filter(Boolean).join(' · ') || '空项目'}</small></span>
                  <button type="button" className="pw-btn" aria-label={'恢复项目 ' + p.name}
                    onClick={() => api.edit({ ...p, shared: false })}>恢复</button>
                </div>)}
              </div>}
            </>}
            {error && <p role="alert">{error}</p>}
          </div>
        }
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action', id: 'project-workspace', order: 10,
        }, Controls))
        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section', id: 'project-workspace', label: () => '项目与会话', order: 55,
        }, Settings))
      },
    }
  },
})
