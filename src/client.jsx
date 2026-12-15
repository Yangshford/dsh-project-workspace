window.__ModuleLoader__.load({
  id: '@yangshford/dsh-project-workspace',
  factory(require) {
    const React = require('react')
    const { createPortal } = require('react-dom')
    const { useEffect, useState, useRef } = React
    const css = /* CSS */
    const palette = ['#6366d9', '#397bdc', '#138b96', '#309468', '#d38a29', '#de6342', '#d14c88', '#9655cf', '#76839b','#b65c38','#128375','#bf4663']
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
      archive: 'M2 4h20v5H2zm2 5v11h16V9m-11 4h6',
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
      const [hidden, setHidden] = useState(data.hidden)
      const [query, search] = useState('')
      const [reveal, showHidden] = useState(false)
      const choices = [...all.keys()].filter(id => !draft.folders.includes(id) && !occupied.has(id) &&
        (reveal || !hidden.includes(id)) && (all.get(id).title + ' ' + all.get(id).path).toLowerCase().includes(query.toLowerCase()))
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
        await save({ ...draft, archived }, data.revision, hidden)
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
            <Model api={api} value={draft.model} change={model => update({ model })} fallback="跟随全局模型"/>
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
        <select aria-label="提供商和模型" value={value ? String(index) : ''} onChange={e => {
          const item = models[e.target.value]
          change(item ? { provider: item.provider, model: item.model } : null)
        }}>
          <option value="">{fallback}</option>
          {value && index < 0 && <option disabled value="-1">{value.provider} / {value.model} · 未在列表中</option>}
          {models.map((m, i) => <option key={i} value={i}>{m.label}</option>)}
        </select>
        {!!efforts?.length && <select aria-label="推理强度" value={value.reasoningEffort || ''}
          onChange={e => change({ ...value, reasoningEffort: e.target.value || undefined })}>
          <option value="">默认推理强度</option>
          {efforts.map(e => <option key={e.id} value={e.id}>{e.name || e.id}</option>)}
        </select>}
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

    function Tree({ api, sessions, workspaces, data, statuses, bindScrollerRef }) {
      const [filter, setFilter] = useState(null)
      const [levels, setLevels] = usePreference('levels', {})
      const [grouped, group] = usePreference('grouped', false)
      const [archive, setArchive] = useState(false)
      const drag = useRef()
      const query = filter?.trim().toLowerCase() || ''
      const matches = text => text.toLowerCase().includes(query)
      const level = key => query ? 2 : levels[key] || 0
      const setLevel = (key, value) => setLevels(prev => ({ ...prev, [key]: value }))
      const projects = data.projects.filter(p => !p.archived)
      const archived = data.projects.filter(p => p.archived)
      const folders = new Map(workspaces.items.map(w => [w.workspaceId, w]))
      const assigned = new Set(projects.flatMap(p => p.folders))
      const loose = workspaces.items.filter(w => !assigned.has(w.workspaceId))
      const current = Object.values(sessions.byId).find(row => row.retainedBy?.mainView)?.id
      const hidden = new Set(workspaces.archivedSessionIds)
      const pinned = new Set(workspaces.pinnedSessionIds)
      const unavailable = id => !folders.has(id) || data.missing.includes(id)
      const keys = [...projects.map(p => p.id), ...folders.keys()]
      const expanded = [...projects.map(p => p.id), ...loose.map(w => w.workspaceId)].some(id => level(id))
      const order = (a,b) => Number(pinned.has(b.id)) - Number(pinned.has(a.id)) || b.updatedAt - a.updatedAt
      function entries(id, project) {
        const folder = folders.get(id)
        const match = matches([project?.name, folder?.title, folder?.path].join(' '))
        const rows = (folder?.sessionIds || []).map(sid => sessions.byId[sid]).filter(row =>
          row && !hidden.has(row.id) && row.origin !== 'subagent' && row.origin !== 'side' &&
          (!row.blank || current === row.id || row.running) && (match || matches(row.title || row.displayTitle || ''))
        ).map(row => {
          const status = statuses.get(row.id)
          return { ...row, folder, running: status?.running ?? row.running,
            completionUnread: status?.completionUnread, pendingInteraction: status?.pendingInteraction }
        }).sort(order)
        return { id, folder, rows, visible: match || rows.length }
      }

      function badges(rows, keys) {
        return [['pendingInteraction','待审批'],['running','运行中'],['completionUnread','未读']].map(([flag, label]) => {
          const items = rows.filter(r => r[flag])
          if (!items.length) return null
          const title = label + ' · ' + items.length
          return <button type="button" className={'pw-status ' + flag} key={flag} title={title} aria-label={title}
            onClick={() => {
              const row = items[0]
              for (const key of [...keys, row.folder.workspaceId]) setLevel(key, 2)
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
      function sessionRows(key, rows, showFolder) {
        const all = level(key) === 2
        return <>
          {(all ? rows : rows.slice(0, 5)).map(row => {
            visible.push(row)
            const title = row.blank ? '新会话' : row.title || row.displayTitle || '未命名'
            return <div className="pw-line pw-chat" data-session-id={row.id} data-row-key={'session:' + row.id}
              key={row.id} onContextMenu={e => api.menu(e, row)}>
              <button type="button" className="pw-session" aria-current={current === row.id ? 'page' : undefined}
                title={title + ' · ' + row.folder.path} onClick={() => api.open(row.id)}>
                {pinned.has(row.id) && <Icon name="pin" size={12}/>}
                <span className="pw-fill pw-truncate">{title}</span>
                {showFolder && <small className="pw-tag pw-truncate">{row.folder.title}</small>}
                <small>{age(row.updatedAt)}</small>
              </button>
              {badges([row], [key])}
              <Action label={'管理 ' + title} icon="more" onClick={e => api.menu(e, row)}/>
            </div>
          })}
          {!rows.length && <small className="pw-none">暂无会话</small>}
          {!query && rows.length > 5 && <button type="button" className="pw-link" onClick={() => setLevel(key, all ? 1 : 2)}>
            {all ? '只看最近 5 条' : '显示全部 ' + rows.length + ' 条会话'}</button>}
        </>
      }

      function folderRow({ id, folder, rows, visible }, project) {
        if (!visible) return null
        const title = folder?.title || '工作区已失效'
        return <div key={id} className="pw-folder">
          <div className="pw-line" data-row-key={'workspace:' + id}>
            <button type="button" className="pw-main" title={folder?.path} aria-expanded={!!level(id)}
              onClick={() => setLevel(id, level(id) ? 0 : 1)}>
              <Icon name="folder" size={15}/><span className="pw-truncate">{title}</span>
              {unavailable(id) ? <small className="pw-error">失效</small> :
                id === project?.primary && <small className="pw-tag">主目录</small>}
            </button>
            {badges(rows, [id])}
            {!unavailable(id) && <Action icon="plus" label={'在 ' + title + ' 新建会话'} onClick={() => api.start(id)}/>}
          </div>
          {!!level(id) && sessionRows(id, rows, false)}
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
      function endDrag(e) {
        const d = drag.current
        if (!d) return
        drag.current = null
        d.target?.classList.remove('pw-over', 'pw-after')
        if (!d.active || e.type === 'pointercancel') return
        e.currentTarget.addEventListener('click', suppress, { capture: true, once: true })
        const button = e.currentTarget
        setTimeout(() => button.removeEventListener('click', suppress, true), 0)
        function suppress(ev) { ev.preventDefault(); ev.stopPropagation() }
        if (!d.target || d.target.dataset.before === d.id) return
        const pinned = d.target.dataset.pwZone === 'pin'
        const group = projects.filter(p => p.pinned === pinned && p.id !== d.id)
        const index = group.findIndex(p => p.id === d.target.dataset.before)
        api.update({ action: 'move', id: d.id, pinned,
          beforeId: d.after ? group[index + 1]?.id : d.target.dataset.before })
      }
      function section(pinned) {
        const list = projects.filter(p => p.pinned === pinned).map(p => {
          const folders = p.folders.map(id => entries(id, p)).filter(f => f.visible)
          if (!folders.length) return null
          const rows = folders.flatMap(f => f.rows).sort(order)
          return <section key={p.id} style={{ '--tint': p.color }}>
            <div className="pw-line pw-project" data-row-key={'workspace:' + p.primary}
              {...zone(pinned, p.id)}>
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
              <Action label={'在 ' + p.name + ' 主目录新建会话'} icon="plus" onClick={() => api.start(p.primary)}
                disabled={unavailable(p.primary)}/>
            </div>
            {!!level(p.id) && <div className="pw-branch">
              {grouped && p.folders.length > 1 ? folders.map(f => folderRow(f, p)) : sessionRows(p.id, rows, p.folders.length > 1)}
            </div>}
          </section>
        }).filter(Boolean)
        if (!list.length && (pinned || !projects.length || query)) return null
        return <div className="pw-section" {...zone(pinned)}>
          <div className="pw-heading">{pinned ? '置顶' : '项目'}<span>{list.length}</span></div>
          {list}
        </div>
      }
      const rest = loose.map(w => folderRow(entries(w.workspaceId))).filter(Boolean)
      const top = section(true), other = section(false)
      return <div className="pw pw-tree">
        <div className="pw-bar">
          {filter === null ? <>
            <strong className="pw-fill">项目与会话</strong>
            <Action label="搜索项目、目录和会话" icon="search" onClick={() => setFilter('')}/>
            <Action label={grouped ? '合并显示会话' : '按文件夹分组'} icon={grouped ? 'layers' : 'group'} onClick={() => group(!grouped)}/>
            <Action label={expanded ? '全部收起' : '全部展开'} icon={expanded ? 'collapse' : 'expand'}
              onClick={() => setLevels(expanded ? {} : Object.fromEntries(keys.map(id => [id, 1])))}/>
            <Action label="新建项目" icon="plus" onClick={() => api.edit()}/>
          </> : <>
            <input autoFocus aria-label="搜索" placeholder="搜索项目、目录和会话" value={filter}
              onChange={e => setFilter(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') setFilter(null) }}/>
            <Action label="结束搜索" icon="close" onClick={() => setFilter(null)}/>
          </>}
        </div>
        <div className="pw-scroll" data-sidebar-list-area="" ref={bindScrollerRef}>
          {top}{other}
          {query && !top && !other && !rest.length && <p>没有匹配的项目或会话</p>}
          {!projects.length && !query && <div className="pw-empty">
            <div className="pw-art"><Icon name="folder" size={39}/><Icon name="folder" size={39}/></div>
            <strong>把相关文件夹放在一起</strong>
            <button type="button" className="pw-btn" onClick={() => api.edit()}><Icon name="plus"/>新建项目</button>
          </div>}
          {!!rest.length && <><div className="pw-heading">独立工作区<span>{rest.length}</span></div>{rest}</>}
          {!!archived.length && !query && <>
            <button type="button" className="pw-label pw-toggle" aria-expanded={archive}
              onClick={() => setArchive(!archive)}>已归档项目 · {archived.length}<Icon name="arrow" size={12}/></button>
            {archive && archived.map(p => <div key={p.id} className="pw-line">
              <Mark project={p}/><span className="pw-fill pw-truncate">{p.name}</span>
              <button type="button" className="pw-link" onClick={() => api.edit({ ...p, archived: false, shared: false })}>恢复</button>
            </div>)}
          </>}
          <button type="button" className="pw-link" onClick={api.trash}><Icon name="archive"/>会话回收站</button>
        </div>
      </div>
    }

    function SessionDialog({ item, api, close, data, workspaces }) {
      const dialog = useRef()
      const [info, setInfo] = useState(null)
      const [busy, setBusy] = useState(false)
      const [error, fail] = useState('')
      const [target, select] = useState('')
      const { action, id, title } = item
      const bin = action === 'trashList'
      const transfer = ['copy','move'].includes(action)
      const choices = workspaces.map(w => {
        const p = data.enabled && data.projects.find(p => !p.archived && p.folders.includes(w.workspaceId))
        return { id: w.workspaceId, label: (p ? p.name + ' / ' : '') + w.title + (p?.primary === w.workspaceId ? ' · 主目录' : ''),
          primary: p?.primary === w.workspaceId, path: w.path }
      }).filter(w => action !== 'move' || w.id !== info?.workspaceId).sort((a,b) => Number(b.primary) - Number(a.primary))
      useEffect(() => {
        dialog.current.showModal()
        api.session({ action: bin ? 'trashList' : 'inspect', id }).then(setInfo).catch(e => fail(e.message))
      }, [])
      async function run(request) {
        setBusy(true)
        try {
          await api.session(request)
          await api.refresh()
          close()
        } catch (e) { fail(e.message); setBusy(false) }
      }
      const blocked = action !== 'copy' && (info?.live || info?.children)
      const label = { copy: '复制会话', move: '迁移会话', trash: '移入回收站', trashList: '会话回收站' }[action]
      return <dialog ref={dialog} className="pw pw-editor" aria-label={label}
        onCancel={e => { e.preventDefault(); if (!busy) close() }}>
        <header><h2>{label}</h2><Action label="关闭" icon="close" onClick={close} disabled={busy}/></header>
        <fieldset disabled={busy}>
          {bin ? <>
            {!info?.length && <small>{info ? '回收站为空' : '正在读取…'}</small>}
            {info?.map(r => <div key={r.key} className="pw-choice"><span className="pw-fill">
              <b>{r.title}</b><small>{r.cwd} · {new Date(r.time).toLocaleString()}</small></span>
              <button type="button" className="pw-btn" onClick={() => run({ action: 'restore', key: r.key })}>恢复会话</button>
            </div>)}
          </> : <>
            <b>{title}</b>
            {blocked ? <p>会话已打开或含子会话，当前只支持复制。已打开的会话可在重启 DSH 后从其他会话进行管理。</p> :
              transfer && <select aria-label="目标工作区" value={target} onChange={e => select(e.target.value)}>
                <option value="">选择目标工作区</option>
                {choices.map(w => <option key={w.id} value={w.id}>{w.label} · {w.path}</option>)}
              </select>}
            {blocked && <button className="pw-btn" type="button" onClick={() => api.copy(item)}>改为复制</button>}
            {!blocked && action !== 'copy' && <p>原记录将移入本机 trash 文件夹，可从会话回收站恢复。</p>}
            {!blocked && transfer && <small>副本保留历史和模型选择，后续操作使用目标工作区的权限。</small>}
          </>}
          {error && <p className="pw-error" role="alert">{error}</p>}
        </fieldset>
        {!bin && <footer><span className="pw-fill"/>
          <button type="button" className="pw-btn" disabled={busy} onClick={close}>取消</button>
          <button type="button" className="pw-btn accent" disabled={busy || !info || blocked || (transfer && !target)}
            onClick={() => run({ ...item, target, revision: info.revision })}>{label}</button>
        </footer>}
      </dialog>
    }

    return {
      inject: ['slots', 'connection', 'workspaces', 'sessions', 'uiWorkspace', 'contextMenus', 'remote', 'remote.models'],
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
            AbortSignal.timeout(method === 'session' ? 120000 : 15000))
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
          session: payload => call('session', payload),
          refresh: () => ctx.sessions.refresh(),
          refreshTitle: id => ctx.sessions.refreshProjections(id).catch(() => {}),
          copy: item => patch({ modal: { ...item, action: 'copy' } }),
          trash: () => patch({ modal: { action: 'trashList' } }),
          edit: initial => patch({ modal: { initial: initial || { name: '', folders: [], icon: 'folder',
            color: palette[0], pinned: false, shared: true }, data: state.data } }),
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

        function Entry({ useWorkspaces, useSessions, useSessionStatus, useSectionScroller }) {
          const workspaces = useWorkspaces(s => s)
          const sessions = useSessions(s => s)
          const statuses = useSessionStatus(s => s)
          const { bindScrollerRef } = useSectionScroller()
          const { data } = useStore()
          return data && <Tree {...{ api, workspaces, sessions, statuses, bindScrollerRef, data }}/>
        }

        function Controls({ wide, useWorkspaces }) {
          const { data, error, modal } = useStore()
          const workspaces = useWorkspaces(s => s.items)
          const anchor = useRef()
          const [nav, setNav] = useState(null)
          const [native, setNative] = usePreference('native', false)
          useEffect(() => {
            reload()
            window.addEventListener('focus', reload)
            const stop = ctx.on('connection/reset', reload)
            return () => { stop(); window.removeEventListener('focus', reload) }
          }, [workspaces])
          useEffect(() => {
            if (!wide) return
            const sidebar = anchor.current?.closest('[data-slot="sidebar"]')
            if (!sidebar) return
            const locate = () => setNav(sidebar.querySelector('[data-sidebar-scrollport] > nav'))
            locate()
            const observer = new MutationObserver(locate)
            observer.observe(sidebar, { subtree: true, childList: true })
            return () => observer.disconnect()
          }, [wide])
          const show = !!(wide && data?.enabled && !native && nav)
          useEffect(() => {
            if (!show) return
            const dispose = ctx.slots.register({ name: 'sidebar.workspaces', priority: -10 }, Entry)
            return () => { dispose() }
          }, [show])
          const close = () => patch({ modal: null })
          return <>
            <span ref={anchor} hidden/><style>{css}</style>
            {wide && nav && data?.enabled && createPortal(<div className="pw pw-switch" role="group" aria-label="侧栏视图">
              <button type="button" aria-pressed={!native} onClick={() => { setNative(false); reload() }}>
                <Icon name="layers" size={15}/>项目视图</button>
              <button type="button" aria-pressed={native} onClick={() => setNative(true)}>
                <Icon name="folder" size={15}/>原生工作区</button>
            </div>, nav)}
            {error && wide && <button type="button" className="pw pw-error" onClick={reload}>{error} · 重试</button>}
            {modal?.initial && <Editor {...modal} api={api} workspaces={workspaces} close={close}
              save={(project, revision, hidden) => save({ project, revision, hidden })}/>}
            {modal?.action && <SessionDialog item={modal} {...{ api, close, data, workspaces }}/>}
          </>
        }

        function Settings({ useWorkspaces }) {
          const { data, error } = useStore()
          const workspaces = useWorkspaces(s => s.items)
          const [id, select] = useState('')
          const project = data?.enabled && data.projects.find(p => !p.archived && p.folders.includes(id))
          return <div className="pw pw-settings">
            <h2>项目与会话</h2>
            {data && <>
              <label className="pw-share"><span><b>启用项目</b>
                <small>关闭后恢复原生工作区，撤销项目额外写入权限并停用项目默认模型。保留项目配置与工作区偏好。</small></span>
                <input type="checkbox" role="switch" checked={data.enabled}
                  onChange={e => api.update({ action: 'enabled', enabled: e.target.checked })}/>
              </label>
              <h3>工作区模型</h3>
              <small>新会话优先使用工作区设置，其次使用项目设置，最后使用全局默认值。已有会话保留原选择。</small>
              <select value={id} aria-label="选择工作区" onChange={e => select(e.target.value)}>
                <option value="">选择工作区</option>
                {workspaces.map(w => <option key={w.workspaceId} value={w.workspaceId}>{w.title} · {w.path}</option>)}
              </select>
              {id && <Model api={api} value={data.workspaceModels[id]}
                fallback={project?.model ? '跟随项目 · ' + project.model.provider + ' / ' + project.model.model : '跟随全局模型'}
                change={model => api.update({ action: 'workspaceModel', id, model })}/>}
              <button type="button" className="pw-btn" onClick={api.trash}>会话回收站</button>
            </>}
            {error && <p role="alert">{error}</p>}
          </div>
        }
        ctx.effect(() => ctx.contextMenus.register({
          id: 'project.transfer', target: 'session', order: 400,
          resolve: ({ sessionId, displayTitle }) => [['copy', '复制到工作区…'], ['move', '迁移到工作区…'],
            ['trash', '移入回收站…']].map(([action, label]) => ({ id: action, label,
              run: () => patch({ modal: { action, id: sessionId, title: displayTitle } }) })),
        }))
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
