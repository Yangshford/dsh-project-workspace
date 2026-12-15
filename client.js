// Generated from src/client.jsx and src/style.css by node build.cjs
"use strict";
window.__ModuleLoader__.load({
    id: 'dsh-project-workspace',
    factory(require) {
        const React = require('react');
        const { createPortal } = require('react-dom');
        const { useEffect, useState, useRef } = React;
        const css = "/* The workspace seat is single-occupant. Keep the native browser mounted\n   beside our portal so switching back preserves its state and shortcuts. */\n[data-slot=\"sidebar.workspaces\"]:has(~ .pw-tree) { display: none !important; }\n.pw {\n  --ink: var(--dsw-alias-label-primary, light-dark(#242634,#eceef8));\n  --muted: var(--dsw-alias-label-secondary, light-dark(#747683,#a4a8b6));\n  --line: color-mix(in srgb, var(--ink) 12%, transparent);\n  --soft: color-mix(in srgb, var(--ink) 5%, transparent);\n  --accent: light-dark(#5154d3,#aaaaff);\n  --tint: var(--accent);\n  --wash: color-mix(in srgb, var(--tint) 11%, transparent);\n  color: var(--ink);\n  font-family: Inter, \"PingFang SC\", \"Noto Sans CJK SC\", system-ui, sans-serif;\n  font-size: 13px;\n  line-height: 1.45;\n  -webkit-app-region: no-drag;\n  text-align: left;\n}\n.pw *, .pw { box-sizing: border-box; }\n.pw button, .pw input { font: inherit; border: 0; color: inherit; padding: 0; background: transparent; min-width: 0; }\n.pw button { cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; border-radius: 7px; transition: background .14s; }\n.pw button:hover { background: var(--soft); }\n.pw button:disabled { opacity: .4; cursor: default; }\n.pw button:focus-visible, .pw input:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }\n.pw svg { flex: none; }\n.pw :is(strong,b) { font-weight: 570; }\n.pw .pw-fill { flex: 1; min-width: 0; }\n.pw :is(.pw-truncate,.pw-choice small,.pw-choice b) { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.pw small { font-size: 11px; display: block; color: var(--muted); }\n.pw .pw-action { flex: none; width: 26px; height: 26px; color: var(--muted); }\n.pw .pw-action:hover { background: var(--line); color: var(--ink); }\n.pw .pw-mark {\n  display: grid; place-items: center; flex: none; height: 25px; width: 25px;\n  background: color-mix(in srgb, var(--tint) 14%, transparent);\n  color: color-mix(in srgb, var(--tint) 87%, var(--ink)); border-radius: 8px; overflow: hidden;\n}\n.pw .pw-emoji { font-size: 16px; }\n.pw-tree { display: flex; flex-direction: column; max-height: 100cqh; min-width: 0; padding: 0 1px; }\n.pw-scroll { flex: 1; overflow-y: auto; min-height: 0; scrollbar-width: thin; padding-bottom: 12px; }\n.pw-bar, .pw-line, .pw-editor :is(header,footer,.pw-identity,.pw-add,.pw-palette,.pw-share,.pw-choice), .pw-label { display: flex; align-items: center; gap: 6px; }\n.pw-bar { padding: 4px 5px 6px 10px; font-size: 12px; color: var(--muted); min-height: 40px; }\n.pw-line { padding: 0 4px 0 8px; min-height: 31px; gap: 1px; border-radius: 8px; }\n.pw-line:hover { background: var(--soft); }\n.pw .pw-main { flex: 1; justify-content: start; text-align: left; min-height: 30px; gap: 8px; }\n.pw .pw-main:hover { background: transparent; }\n.pw .pw-line .pw-action { opacity: 0; }\n.pw .pw-line:hover .pw-action, .pw .pw-line:focus-within .pw-action, .pw .pw-project .pw-action:last-child { opacity: 1; }\n@media (hover: none) { .pw .pw-line .pw-action { opacity: 1; } }\n.pw-project { min-height: 37px; margin-top: 3px; }\n.pw-project .pw-main > svg { color: var(--muted); }\n.pw-branch { margin-left: 20px; border-left: 1px solid color-mix(in srgb, var(--tint) 25%, transparent); padding-left: 5px; }\n.pw-folder .pw-main { color: var(--muted); font-size: 12px; }\n.pw-folder .pw-main[aria-expanded=\"true\"] > svg { color: var(--tint); }\n.pw .pw-tag { font-size: 10px; white-space: nowrap; background: var(--soft); padding: 1px 5px; border-radius: 5px; }\n.pw .pw-session { width: calc(100% - 10px); min-height: 31px; margin-left: 10px; padding: 5px 9px 5px 17px; text-align: left; }\n.pw .pw-session[aria-current] { background: color-mix(in srgb, var(--tint) 13%, transparent); font-weight: 550; }\n.pw-session i { width: 6px; height: 6px; border-radius: 50%; background: #23ac7b; }\n.pw .pw-toggle { justify-content: start; width: 100%; padding: 6px 10px; margin-top: 14px; font-size: 12px; color: var(--muted); }\n.pw .pw-toggle[aria-expanded=\"true\"] svg { transform: rotate(90deg); }\n.pw .pw-empty { background: linear-gradient(145deg, var(--wash),var(--soft)); margin: 3px 5px; padding: 18px 7px; border-radius: 14px; display: grid; justify-items: center; gap: 12px; }\n.pw .pw-art { width: 66px; height: 44px; position: relative; }\n.pw-art svg { position: absolute; transform: rotate(-14deg); left: 4px; stroke: #898fdf; fill: #ced4ff; stroke-width: 1.15; }\n.pw-art svg + svg { transform: rotate(11deg); left: 24px; top: 6px; stroke: #565bd0; fill: #969df6; }\n.pw-switch button { width: 100%; padding: 7px 12px; justify-content: start; color: var(--muted); gap: 9px; }\n.pw.pw-editor {\n  color-scheme: inherit; width: min(470px, 95vw); max-height: 94dvh; padding: 0; margin: auto;\n  border-radius: 20px; background: light-dark(#fff,#22232a); border: 1px solid var(--line);\n  box-shadow: 0 18px 70px #0b10282b, 0 2px 10px #1118270d;\n}\n.pw-editor::backdrop { background: #11152452; backdrop-filter: blur(3px); }\n.pw-editor form { margin: 0; max-height: 92dvh; display: flex; flex-direction: column; }\n.pw-editor :is(header,footer) { padding: 17px 23px; justify-content: space-between; flex: none; }\n.pw-editor h2 { margin: 0; font-size: 17px; letter-spacing: -.3px; font-weight: 650; }\n.pw-editor fieldset { min-width: 0; padding: 0 23px 17px; border: none; margin: 0; overflow: auto; }\n.pw-editor .big { width: 49px; height: 49px; border-radius: 14px; }\n.pw-editor .big .pw-emoji { font-size: 29px; }\n.pw input:not([type=checkbox]) { width: 100%; border: 1px solid var(--line); border-radius: 9px; padding: 8px 11px; }\n.pw .pw-bar input { padding: 5px 8px; }\n.pw .pw-identity { gap: 11px; }\n.pw .pw-identity input { font-size: 15px; font-weight: 550; }\n.pw .pw-icons { margin: 16px 0; display: grid; grid-template-columns: repeat(12,1fr); gap: 3px; }\n.pw .pw-icons .pw-action { width: 100%; height: 32px; }\n.pw-editor .pw-action[aria-pressed=\"true\"], .pw-editor .pw-primary[aria-pressed=\"true\"] { background: var(--wash); color: var(--accent); }\n.pw .pw-palette { gap: 10px; flex-wrap: wrap; padding: 0 4px 18px; border-bottom: 1px solid var(--line); }\n.pw .pw-palette button { background: var(--tint); color: white; width: 21px; height: 21px; border-radius: 50%; }\n.pw .pw-palette button[aria-pressed=true] { outline: 1.5px solid var(--tint); outline-offset: 2px; }\n.pw .pw-palette .pw-custom { width: 104px; margin-left: auto; padding: 5px 8px; font-size: 12px; text-align: center; }\n.pw-editor .pw-label { justify-content: space-between; margin: 16px 0 9px; }\n.pw-folders:not(:empty) { max-height: 190px; overflow: auto; border: 1px solid var(--line); border-radius: 11px; margin-bottom: 9px; }\n.pw-choice { padding: 8px 10px; }\n.pw-browser .pw-add { margin-bottom: 10px; }\n.pw-browser .pw-folders button { width: 100%; padding: 7px 12px; text-align: left; }\n.pw-browser .pw-folders small { padding: 16px; }\n.pw-browser .pw-folders svg { color: var(--muted); }\n.pw-choice + .pw-choice { border-top: 1px solid var(--line); }\n.pw-choice label { flex: 1; min-width: 0; display: flex; align-items: center; gap: 11px; cursor: pointer; }\n.pw-choice input[type=checkbox] { appearance: auto; width: 15px; height: 15px; accent-color: var(--accent); flex: none; margin: 0; }\n.pw .pw-primary { font-size: 11px; padding: 4px 8px; color: var(--muted); }\n.pw .pw-btn { flex: none; border: 1px solid var(--line); padding: 7px 13px; border-radius: 9px; font-weight: 550; }\n.pw .accent { background: #5859d7; border-color: transparent; color: white; }\n.pw .accent:hover { background: #4547bf; }\n.pw .pw-share { margin-top: 18px; gap: 16px; justify-content: space-between; cursor: pointer; }\n.pw-share small { margin-top: 3px; line-height: 1.6; }\n.pw .pw-share input { appearance: none; background: var(--line); height: 21px; width: 36px; border-radius: 20px; flex: none; cursor: pointer; }\n.pw-share input::before { content: ''; display: block; height: 15px; width: 15px; background: white; border-radius: 50%; margin: 3px; box-shadow: 0 1px 4px #0003; }\n.pw .pw-share input:checked { background: #5859d7; }\n.pw-share input:checked::before { transform: translateX(15px); }\n.pw-editor footer { border-top: 1px solid var(--line); gap: 9px; }\n.pw .pw-link { padding: 6px; color: var(--muted); font-size: 12px; }\n.pw .pw-error { color: light-dark(#b34030,#ff9a8b); }\n.pw-editor div.pw-error { padding: 0 23px 10px; }\n@media(max-width: 445px) {\n  .pw .pw-icons { grid-template-columns: repeat(6, 1fr); }\n  .pw-editor :is(fieldset, header, footer) { padding-inline: 14px; }\n}\n";
        const palette = ['#6366d9', '#397bdc', '#138b96', '#309468', '#d38a29', '#de6342', '#d14c88', '#9655cf', '#76839b'];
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
        };
        const icons = ['folder', 'cube', 'code', 'layers', 'star', 'book', 'terminal', 'chart', 'heart', 'globe', 'briefcase', 'spark'];
        const labels = ['文件夹', '立方体', '代码', '图层', '星星', '书本', '终端', '图表', '爱心', '地球', '公文包', '星光'];
        const colors = ['靛蓝', '蓝色', '青色', '绿色', '琥珀', '珊瑚', '玫红', '紫色', '灰蓝'];
        function Icon({ name, size = 16 }) {
            if (!Object.hasOwn(shapes, name))
                return React.createElement("span", { className: "pw-emoji" }, name);
            return React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                React.createElement("path", { d: shapes[name] }));
        }
        function Mark({ project, large }) {
            return React.createElement("span", { className: 'pw-mark' + (large ? ' big' : ''), style: { '--tint': project.color } },
                React.createElement(Icon, { name: project.icon, size: large ? 27 : 16 }));
        }
        function Action({ label, icon, onClick, ...props }) {
            return React.createElement("button", { type: "button", title: label, "aria-label": label, onClick: onClick, className: "pw-action", ...props },
                React.createElement(Icon, { name: icon }));
        }
        function Editor({ initial, data, workspaces, close, save, api }) {
            const dialog = useRef();
            const [draft, set] = useState(initial);
            const [path, setPath] = useState('');
            const [error, setError] = useState('');
            const [busy, setBusy] = useState(false);
            const [extra, setExtra] = useState([]);
            const [listing, setListing] = useState(null);
            const update = fields => set(prev => ({ ...prev, ...fields }));
            const occupied = new Set(data.projects.filter(p => p.id !== draft.id && !p.archived).flatMap(p => p.folders));
            const all = new Map([...extra, ...workspaces].map(w => [w.workspaceId, w]));
            const choices = [...draft.folders, ...[...all.keys()].filter(id => !draft.folders.includes(id) && !occupied.has(id))];
            useEffect(() => {
                dialog.current.showModal();
                dialog.current.querySelector('input').focus();
            }, []);
            function toggle(id) {
                const folders = draft.folders.includes(id) ? draft.folders.filter(key => key !== id) : [...draft.folders, id];
                update({ folders, primary: folders.includes(draft.primary) ? draft.primary : folders[0] });
            }
            async function run(task) {
                setError('');
                setBusy(true);
                try {
                    await task();
                }
                catch (e) {
                    setError(e.message);
                }
                finally {
                    setBusy(false);
                }
            }
            function browse(directory) {
                run(async () => {
                    try {
                        setListing(await api.list(directory));
                    }
                    catch (e) {
                        if (directory || e.rpcError?.code !== 'directory-picker/unavailable')
                            throw e;
                        const picked = await api.pick();
                        if (picked)
                            await registerFolder(picked);
                    }
                });
            }
            async function registerFolder(picked) {
                const workspace = await api.create(picked);
                const id = workspace.workspaceId;
                if (occupied.has(id))
                    throw new Error('此目录已归入其他项目');
                if (!draft.folders.includes(id))
                    toggle(id);
                setExtra(prev => [...prev, workspace]);
                setPath('');
                setListing(null);
                if (!draft.name.trim())
                    update({ name: workspace.title });
            }
            function addFolder(picked = path.trim()) {
                if (!picked)
                    return browse();
                run(() => registerFolder(picked));
            }
            const submit = archived => run(async () => {
                await save({ ...draft, archived }, data.revision);
                close();
            });
            return React.createElement("dialog", { ref: dialog, className: "pw pw-editor", "aria-labelledby": "pw-title", onCancel: e => { e.preventDefault(); if (!busy)
                    close(); } },
                React.createElement("form", { onSubmit: e => { e.preventDefault(); if (!busy)
                        submit(false); } },
                    React.createElement("header", null,
                        React.createElement("h2", { id: "pw-title" }, draft.id ? '编辑项目' : '新建项目'),
                        React.createElement(Action, { label: "\u5173\u95ED", icon: "close", onClick: close, disabled: busy })),
                    React.createElement("fieldset", { disabled: busy },
                        React.createElement("div", { className: "pw-identity" },
                            React.createElement(Mark, { project: draft, large: true }),
                            React.createElement("input", { required: true, "aria-label": "\u9879\u76EE\u540D\u79F0", maxLength: 60, placeholder: "\u9879\u76EE\u540D\u79F0", value: draft.name, onChange: e => update({ name: e.target.value }) }),
                            React.createElement(Action, { label: draft.pinned ? '取消置顶' : '置顶项目', icon: "pin", "aria-pressed": draft.pinned, onClick: () => update({ pinned: !draft.pinned }) })),
                        React.createElement("div", { className: "pw-icons" }, icons.map((icon, i) => React.createElement(Action, { key: icon, icon: icon, label: labels[i], "aria-pressed": draft.icon === icon, onClick: () => update({ icon }) }))),
                        React.createElement("div", { className: "pw-palette" },
                            palette.map((color, i) => React.createElement("button", { key: color, type: "button", "aria-label": colors[i], style: { '--tint': color }, "aria-pressed": draft.color === color, onClick: () => update({ color }) }, draft.color === color && React.createElement(Icon, { name: "check", size: 14 }))),
                            React.createElement("input", { className: "pw-custom", placeholder: "\u81EA\u5B9A\u4E49\u8868\u60C5", "aria-label": "\u81EA\u5B9A\u4E49\u8868\u60C5", maxLength: 32, value: icons.includes(draft.icon) ? '' : draft.icon, onChange: e => update({ icon: e.target.value.trim() || 'folder' }) })),
                        React.createElement("div", { className: "pw-label" },
                            React.createElement("strong", null, "\u9879\u76EE\u6587\u4EF6\u5939"),
                            React.createElement("small", null,
                                "\u5DF2\u9009 ",
                                draft.folders.length,
                                " \u4E2A")),
                        listing ? React.createElement("div", { className: "pw-browser" },
                            React.createElement("div", { className: "pw-add" },
                                React.createElement("button", { type: "button", className: "pw-btn", disabled: listing.crumbs.length < 2, onClick: () => browse(listing.crumbs.at(-2).path) }, "\u4E0A\u4E00\u7EA7"),
                                React.createElement("span", { className: "pw-fill pw-truncate", title: listing.path }, listing.path),
                                React.createElement(Action, { label: "\u9000\u51FA\u6D4F\u89C8", icon: "close", onClick: () => setListing(null) })),
                            React.createElement("div", { className: "pw-folders" },
                                listing.entries.map(item => React.createElement("button", { key: item.path, type: "button", title: item.path, onClick: () => browse(item.path) },
                                    React.createElement(Icon, { name: "folder" }),
                                    React.createElement("span", { className: "pw-fill pw-truncate" }, item.name),
                                    React.createElement(Icon, { name: "arrow", size: 12 }))),
                                !listing.entries.length && React.createElement("small", null, "\u6CA1\u6709\u5B50\u76EE\u5F55")),
                            React.createElement("button", { className: "pw-btn", type: "button", onClick: () => addFolder(listing.path) }, "\u9009\u7528\u5F53\u524D\u76EE\u5F55")) : React.createElement(React.Fragment, null,
                            React.createElement("div", { className: "pw-folders" }, choices.map(id => {
                                const folder = all.get(id);
                                const selected = draft.folders.includes(id);
                                const invalid = !folder || data.missing.includes(id);
                                return React.createElement("div", { className: "pw-choice", key: id },
                                    React.createElement("label", null,
                                        React.createElement("input", { type: "checkbox", checked: selected, onChange: () => toggle(id) }),
                                        React.createElement("span", { className: "pw-fill" },
                                            React.createElement("b", null, folder?.title || '工作区已失效'),
                                            React.createElement("small", { title: folder?.path }, folder?.path || id))),
                                    invalid ? React.createElement("small", { className: "pw-error" }, "\u4E0D\u53EF\u7528") : selected &&
                                        React.createElement("button", { type: "button", className: "pw-primary", "aria-pressed": id === draft.primary, onClick: () => update({ primary: id }) }, id === draft.primary ? '主目录' : '设为主目录'));
                            })),
                            React.createElement("div", { className: "pw-add" },
                                React.createElement("input", { value: path, "aria-label": "\u6587\u4EF6\u5939\u8DEF\u5F84", placeholder: "\u7C98\u8D34\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u6216\u6D4F\u89C8\u9009\u62E9", onChange: e => setPath(e.target.value), onKeyDown: e => { if (e.key === 'Enter') {
                                        e.preventDefault();
                                        addFolder();
                                    } } }),
                                React.createElement("button", { className: "pw-btn", type: "button", onClick: () => addFolder() },
                                    React.createElement(Icon, { name: "folder" }),
                                    path.trim() ? '添加' : '浏览'))),
                        React.createElement("label", { className: "pw-share" },
                            React.createElement("span", null,
                                React.createElement("b", null, "\u5171\u4EAB\u9879\u76EE\u5199\u5165\u6743\u9650"),
                                React.createElement("small", null, draft.shared ? '项目内已有和新建会话均可在工作区写入模式下修改所选目录。' : '仅分组显示，会话沿用各自的工作区权限。')),
                            React.createElement("input", { type: "checkbox", role: "switch", checked: draft.shared, onChange: e => update({ shared: e.target.checked }) }))),
                    error && React.createElement("div", { className: "pw-error", role: "alert" }, error),
                    React.createElement("footer", null,
                        draft.id && React.createElement("button", { className: "pw-link", type: "button", disabled: busy, onClick: () => submit(true) },
                            React.createElement(Icon, { name: "archive" }),
                            "\u5F52\u6863\u9879\u76EE"),
                        React.createElement("span", { className: "pw-fill" }),
                        React.createElement("button", { className: "pw-btn", type: "button", disabled: busy, onClick: close }, "\u53D6\u6D88"),
                        React.createElement("button", { className: "pw-btn accent", disabled: busy || !!listing || !draft.name.trim() || !draft.folders.length || !!path.trim() }, draft.id ? '保存更改' : '创建项目'))));
        }
        function age(timestamp) {
            const minutes = Math.floor((Date.now() - timestamp) / 60000);
            if (minutes < 1)
                return '刚刚';
            if (minutes < 60)
                return minutes + '分';
            if (minutes < 1440)
                return Math.floor(minutes / 60) + '时';
            return Math.floor(minutes / 1440) + '天';
        }
        function Tree({ api, sessions, workspaces, data, edit }) {
            const [filter, setFilter] = useState(null);
            const [closed, setClosed] = useState({});
            const [archive, setArchive] = useState(false);
            const query = filter?.trim().toLowerCase() || '';
            const matches = text => text.toLowerCase().includes(query);
            const toggle = key => setClosed(prev => ({ ...prev, [key]: !prev[key] }));
            const projects = data.projects.filter(p => !p.archived).sort((a, b) => Number(b.pinned) - Number(a.pinned));
            const archived = data.projects.filter(p => p.archived);
            const folders = new Map(workspaces.items.map(w => [w.workspaceId, w]));
            const assigned = new Set(projects.flatMap(p => p.folders));
            const loose = workspaces.items.filter(w => !assigned.has(w.workspaceId));
            const current = Object.values(sessions.byId).find(row => row.retainedBy?.mainView)?.id;
            const hidden = new Set(workspaces.archivedSessionIds);
            const pinned = new Set(workspaces.pinnedSessionIds);
            function folderRow(id, project) {
                const folder = folders.get(id);
                const primary = id === project?.primary;
                const match = matches((project?.name || '') + ' ' + folder?.title + ' ' + folder?.path);
                const rows = (folder?.sessionIds || []).map(sid => sessions.byId[sid]).filter(row => row && !hidden.has(row.id) && row.origin !== 'subagent' && row.origin !== 'side' &&
                    (!row.blank || current === row.id) && (match || matches(row.title || row.displayTitle || ''))).sort((a, b) => Number(pinned.has(b.id)) - Number(pinned.has(a.id)) || b.updatedAt - a.updatedAt);
                if (!match && !rows.length)
                    return null;
                const expanded = !!query || !closed[id];
                const invalid = !folder || data.missing.includes(id);
                const title = folder?.title || '工作区已失效';
                return React.createElement("div", { key: id, className: "pw-folder" },
                    React.createElement("div", { className: "pw-line" },
                        React.createElement("button", { type: "button", className: "pw-main", title: folder?.path, "aria-expanded": expanded, onClick: () => toggle(id) },
                            React.createElement(Icon, { name: "folder", size: 15 }),
                            React.createElement("span", { className: "pw-truncate" }, title),
                            invalid ? React.createElement("small", { className: "pw-error" }, "\u5931\u6548") : primary && React.createElement("small", { className: "pw-tag" }, "\u4E3B\u76EE\u5F55")),
                        !invalid && React.createElement(Action, { icon: "plus", label: '在 ' + title + ' 新建会话', onClick: () => api.start(id) })),
                    expanded && rows.map(row => React.createElement("button", { type: "button", key: row.id, className: "pw-session", "aria-current": current === row.id ? 'page' : undefined, title: row.title || row.displayTitle, onClick: () => api.open(row.id) },
                        row.running ? React.createElement("i", { "aria-label": "\u8FD0\u884C\u4E2D" }) : pinned.has(row.id) && React.createElement(Icon, { name: "pin", size: 12 }),
                        React.createElement("span", { className: "pw-fill pw-truncate" }, row.blank ? '新会话' : row.title || row.displayTitle),
                        React.createElement("small", null, age(row.updatedAt)))));
            }
            const groups = projects.map(p => {
                const rows = p.folders.map(id => folderRow(id, p)).filter(Boolean);
                if (!rows.length)
                    return null;
                const expanded = !!query || !closed[p.id];
                const disabled = !folders.has(p.primary) || data.missing.includes(p.primary);
                return React.createElement("section", { key: p.id, style: { '--tint': p.color } },
                    React.createElement("div", { className: "pw-line pw-project" },
                        React.createElement("button", { type: "button", className: "pw-main", title: p.name, "aria-expanded": expanded, onClick: () => toggle(p.id) },
                            React.createElement(Mark, { project: p }),
                            React.createElement("strong", { className: "pw-truncate" }, p.name),
                            p.pinned && React.createElement(Icon, { name: "pin", size: 12 })),
                        React.createElement(Action, { label: '编辑 ' + p.name, icon: "edit", onClick: () => edit(p) }),
                        React.createElement(Action, { label: '在 ' + p.name + ' 主目录新建会话', icon: "plus", onClick: () => api.start(p.primary), disabled: disabled })),
                    expanded && React.createElement("div", { className: "pw-branch" }, rows));
            }).filter(Boolean);
            const rest = loose.map(w => folderRow(w.workspaceId)).filter(Boolean);
            return React.createElement("div", { className: "pw pw-tree" },
                React.createElement("div", { className: "pw-bar" }, filter === null ? React.createElement(React.Fragment, null,
                    React.createElement("strong", { className: "pw-fill" }, "\u9879\u76EE"),
                    React.createElement(Action, { label: "\u641C\u7D22\u9879\u76EE\u3001\u76EE\u5F55\u548C\u4F1A\u8BDD", icon: "search", onClick: () => setFilter('') }),
                    React.createElement(Action, { label: "\u65B0\u5EFA\u9879\u76EE", icon: "plus", onClick: () => edit() })) : React.createElement(React.Fragment, null,
                    React.createElement("input", { autoFocus: true, "aria-label": "\u641C\u7D22", placeholder: "\u641C\u7D22\u9879\u76EE\u3001\u76EE\u5F55\u548C\u4F1A\u8BDD", value: filter, onChange: e => setFilter(e.target.value), onKeyDown: e => { if (e.key === 'Escape')
                            setFilter(null); } }),
                    React.createElement(Action, { label: "\u7ED3\u675F\u641C\u7D22", icon: "close", onClick: () => setFilter(null) }))),
                React.createElement("div", { className: "pw-scroll" },
                    groups,
                    query && !groups.length && !rest.length && React.createElement("p", null, "\u6CA1\u6709\u5339\u914D\u7684\u9879\u76EE\u6216\u4F1A\u8BDD"),
                    !projects.length && !query && React.createElement("div", { className: "pw-empty" },
                        React.createElement("div", { className: "pw-art" },
                            React.createElement(Icon, { name: "folder", size: 39 }),
                            React.createElement(Icon, { name: "folder", size: 39 })),
                        React.createElement("strong", null, "\u628A\u76F8\u5173\u6587\u4EF6\u5939\u653E\u5728\u4E00\u8D77"),
                        React.createElement("button", { type: "button", className: "pw-btn", onClick: () => edit() },
                            React.createElement(Icon, { name: "plus" }),
                            "\u65B0\u5EFA\u9879\u76EE")),
                    !!rest.length && React.createElement(React.Fragment, null,
                        React.createElement("button", { type: "button", className: "pw-label pw-toggle", "aria-expanded": !closed.loose, onClick: () => toggle('loose') },
                            "\u72EC\u7ACB\u5DE5\u4F5C\u533A",
                            React.createElement(Icon, { name: "arrow", size: 12 })),
                        (!closed.loose || query) && rest),
                    !!archived.length && !query && React.createElement(React.Fragment, null,
                        React.createElement("button", { type: "button", className: "pw-label pw-toggle", "aria-expanded": archive, onClick: () => setArchive(!archive) },
                            "\u5DF2\u5F52\u6863\u9879\u76EE \u00B7 ",
                            archived.length,
                            React.createElement(Icon, { name: "arrow", size: 12 })),
                        archive && archived.map(p => React.createElement("div", { key: p.id, className: "pw-line" },
                            React.createElement(Mark, { project: p }),
                            React.createElement("span", { className: "pw-fill pw-truncate" }, p.name),
                            React.createElement("button", { type: "button", className: "pw-link", onClick: () => {
                                    edit({ ...p, archived: false, shared: false });
                                } }, "\u6062\u590D"))))));
        }
        function Sidebar({ wide, api, workspaces, sessions }) {
            const [target, setTarget] = useState(null);
            const [data, setData] = useState(null);
            const [error, setError] = useState('');
            const [native, setNative] = useState(false);
            const [editor, setEditor] = useState(null);
            const anchor = useRef();
            const loading = useRef(0);
            const apply = value => {
                setData(old => old && old.revision > value.revision ? old : value);
                setError('');
            };
            function reload() {
                const request = ++loading.current;
                api.call('list', {}).then(value => {
                    if (request === loading.current)
                        apply(value);
                }).catch(e => { if (request === loading.current)
                    setError(e.message); });
            }
            useEffect(() => {
                reload();
                window.addEventListener('focus', reload);
                const stop = api.onReset(reload);
                return () => { loading.current++; stop(); window.removeEventListener('focus', reload); };
            }, [workspaces.items]);
            useEffect(() => {
                if (!wide)
                    return;
                const sidebar = anchor.current?.closest('[data-slot="sidebar"]');
                if (!sidebar)
                    return;
                const locate = () => setTarget(sidebar.querySelector('[data-slot="sidebar.workspaces"]')?.parentElement);
                locate();
                const observer = new MutationObserver(locate);
                observer.observe(sidebar, { subtree: true, childList: true });
                return () => observer.disconnect();
            }, [wide]);
            function edit(project) {
                const initial = project || { name: '', folders: [], icon: 'folder', color: palette[0], pinned: false, shared: true };
                setEditor({ initial, data });
            }
            async function save(project, revision) {
                try {
                    const value = await api.call('save', { revision, project });
                    loading.current++;
                    apply(value);
                }
                catch (e) {
                    reload();
                    throw e;
                }
            }
            const show = wide && target && data && !native;
            return React.createElement(React.Fragment, null,
                React.createElement("span", { ref: anchor, hidden: true }),
                React.createElement("style", null, css),
                wide && React.createElement("div", { className: "pw pw-switch" }, error ? React.createElement("button", { title: error, type: "button", onClick: reload }, "\u91CD\u8BD5\u52A0\u8F7D\u9879\u76EE") :
                    React.createElement("button", { type: "button", onClick: () => { setNative(!native); if (native)
                            reload(); } },
                        React.createElement(Icon, { name: native ? 'layers' : 'folder' }),
                        native ? '切换到项目' : '原生工作区')),
                show && createPortal(React.createElement(Tree, { api: api, sessions: sessions, workspaces: workspaces, data: data, edit: edit }), target),
                editor && React.createElement(Editor, { ...editor, workspaces: workspaces.items, api: api, save: save, close: () => setEditor(null) }));
        }
        return {
            inject: ['slots', 'connection', 'workspaces', 'sessions', 'uiWorkspace'],
            apply(ctx) {
                const connection = ctx.get('connection');
                const api = {
                    async call(method, payload) {
                        const result = await connection.rpc.call('/project-workspace', method, payload, AbortSignal.timeout(15000));
                        if (!result.ok)
                            throw new Error(result.error.message);
                        return result.value;
                    },
                    onReset: callback => ctx.on('connection/reset', callback),
                    start: id => ctx.uiWorkspace.startSession(id),
                    open: id => ctx.uiWorkspace.openSession(id),
                    list: directory => ctx.uiWorkspace.listDirectory(directory, AbortSignal.timeout(15000)),
                    pick: () => window.__DSH_DIRECTORY_PICKER__?.pick?.() ?? ctx.uiWorkspace.pickDirectory(),
                    create: path => ctx.workspaces.create({ path }),
                };
                function Entry({ wide, useWorkspaces, useSessions }) {
                    const workspaces = useWorkspaces(s => s);
                    const sessions = useSessions(s => s);
                    return React.createElement(Sidebar, { wide: wide, api: api, workspaces: workspaces, sessions: sessions });
                }
                ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
                    name: 'sidebar.footer.action', id: 'project-workspace', order: 10,
                }, Entry));
            },
        };
    },
});
