// Generated from src/client.jsx and src/style.css by node build.cjs
"use strict";
window.__ModuleLoader__.load({
    id: '@yangyuchen/dsh-project-workspace',
    factory(require) {
        const React = require('react');
        const { createPortal } = require('react-dom');
        const { useEffect, useState, useRef, useSyncExternalStore } = React;
        const css = ".pw {\n  --ink: var(--dsw-alias-label-primary, light-dark(#242634,#eceef8));\n  --muted: var(--dsw-alias-label-secondary, light-dark(#747683,#a4a8b6));\n  --line: color-mix(in srgb, var(--ink) 12%, transparent);\n  --soft: color-mix(in srgb, var(--ink) 5%, transparent);\n  --accent: light-dark(#5154d3,#aaaaff);\n  --tint: var(--accent);\n  --wash: color-mix(in srgb, var(--tint) 11%, transparent);\n  color: var(--ink);\n  font-family: Inter, \"PingFang SC\", \"Noto Sans CJK SC\", system-ui, sans-serif;\n  font-size: 13px;\n  line-height: 1.45;\n  -webkit-app-region: no-drag;\n  text-align: left;\n}\n.pw *, .pw { box-sizing: border-box; }\n.pw button, .pw input { font: inherit; border: 0; color: inherit; padding: 0; background: transparent; min-width: 0; }\n.pw button { cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; border-radius: 7px; transition: background .14s; }\n.pw button:hover { background: var(--soft); }\n.pw button:disabled { opacity: .4; cursor: default; }\n.pw button:focus-visible, .pw input:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }\n.pw svg { flex: none; }\n.pw :is(strong,b) { font-weight: 570; }\n.pw .pw-fill { flex: 1; min-width: 0; }\n.pw :is(.pw-truncate,.pw-choice small,.pw-choice b) { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.pw small { font-size: 11px; display: block; color: var(--muted); }\n.pw .pw-action { flex: none; width: 26px; height: 26px; color: var(--muted); }\n.pw .pw-action:hover { background: var(--line); color: var(--ink); }\n.pw .pw-mark {\n  display: grid; place-items: center; flex: none; height: 21px; width: 21px;\n  background: color-mix(in srgb, var(--tint) 14%, transparent);\n  color: color-mix(in srgb, var(--tint) 87%, var(--ink)); border-radius: 8px; overflow: hidden;\n}\n.pw .pw-emoji { font-size: 14px; }\n.pw-tree { display: flex; flex-direction: column; max-height: 100cqh; min-width: 0; padding: 0 1px; }\n.pw-scroll { flex: 1; overflow-y: auto; min-height: 0; scrollbar-width: thin; padding-bottom: 12px; }\n.pw-bar, .pw-line, .pw-editor :is(header,footer,.pw-identity,.pw-add,.pw-palette,.pw-share,.pw-choice), .pw-label { display: flex; align-items: center; gap: 6px; }\n.pw-bar { padding: 4px 5px 6px 3px; font-size: 12px; color: var(--muted); min-height: 40px; }\n.pw-line { padding: 0 4px 0 8px; min-height: 31px; gap: 1px; border-radius: 8px; }\n.pw-line:hover { background: var(--soft); }\n.pw .pw-main { flex: 1; justify-content: start; text-align: left; min-height: 30px; gap: 8px; }\n.pw .pw-main:hover { background: transparent; }\n.pw .pw-line .pw-action { opacity: 0; }\n.pw .pw-line:hover .pw-action, .pw .pw-line:focus-within .pw-action, .pw .pw-project .pw-action:last-child { opacity: 1; }\n@media (hover: none) { .pw .pw-line .pw-action { opacity: 1; } }\n.pw-project { min-height: 31px; }\n.pw-project .pw-main > svg { color: var(--muted); }\n.pw-branch { margin-left: 20px; border-left: 1px solid color-mix(in srgb, var(--tint) 25%, transparent); padding-left: 5px; }\n.pw-folder .pw-main { color: var(--muted); font-size: 12px; }\n.pw-folder .pw-main[aria-expanded=\"true\"] > svg { color: var(--tint); }\n.pw .pw-tag { font-size: 10px; white-space: nowrap; background: var(--soft); padding: 1px 5px; border-radius: 5px; }\n.pw .pw-session { width: calc(100% - 10px); min-height: 31px; margin-left: 10px; padding: 5px 9px 5px 17px; text-align: left; }\n.pw .pw-session[aria-current] { background: color-mix(in srgb, var(--tint) 13%, transparent); font-weight: 550; }\n.pw-session i { width: 6px; height: 6px; border-radius: 50%; background: #23ac7b; }\n.pw .pw-empty { background: linear-gradient(145deg, var(--wash),var(--soft)); margin: 3px 5px; padding: 18px 7px; border-radius: 14px; display: grid; justify-items: center; gap: 12px; }\n.pw .pw-art { width: 66px; height: 44px; position: relative; }\n.pw-art svg { position: absolute; transform: rotate(-14deg); left: 4px; stroke: #898fdf; fill: #ced4ff; stroke-width: 1.15; }\n.pw-art svg + svg { transform: rotate(11deg); left: 24px; top: 6px; stroke: #565bd0; fill: #969df6; }\n.pw.pw-editor {\n  color-scheme: inherit; width: min(470px, 95vw); max-height: 94dvh; padding: 0; margin: auto;\n  border-radius: 20px; background: light-dark(#fff,#22232a); border: 1px solid var(--line);\n  box-shadow: 0 18px 70px #0b10282b, 0 2px 10px #1118270d; overflow: hidden;\n  animation: pw-editor-in var(--ds-transition-duration, .2s) var(--ds-ease-in-out, cubic-bezier(.4, 0, .2, 1));\n}\n.pw-editor::backdrop {\n  background: #11152452; backdrop-filter: blur(3px);\n  animation: pw-editor-mask-in var(--ds-transition-duration, .2s) var(--ds-ease-in-out, cubic-bezier(.4, 0, .2, 1));\n}\n@keyframes pw-editor-in { from { opacity: 0; } }\n@keyframes pw-editor-mask-in { from { opacity: 0; } }\n@media (prefers-reduced-motion: reduce) { .pw-editor, .pw-editor::backdrop { animation: none; } }\n.pw-editor form { margin: 0; max-height: 92dvh; min-height: 0; display: flex; flex-direction: column; }\n.pw-editor .pw-editor-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }\n.pw-editor :is(header,footer) { padding: 17px 23px; justify-content: space-between; flex: none; }\n.pw-editor h2 { margin: 0; font-size: 17px; letter-spacing: -.3px; font-weight: 650; }\n.pw-editor fieldset { min-width: 0; padding: 0 23px 17px; border: none; margin: 0; }\n.pw-editor .big { width: 49px; height: 49px; border-radius: 14px; }\n.pw-editor .big .pw-emoji { font-size: 29px; }\n.pw input:not([type=checkbox]) { width: 100%; border: 1px solid var(--line); border-radius: 9px; padding: 8px 11px; }\n.pw .pw-bar input { padding: 5px 8px; }\n.pw .pw-identity { gap: 11px; }\n.pw .pw-identity input { font-size: 15px; font-weight: 550; }\n.pw .pw-icons { margin: 16px 0; display: grid; grid-template-columns: repeat(12,1fr); gap: 3px; }\n.pw .pw-icons .pw-action { width: 100%; height: 32px; }\n.pw-editor .pw-action[aria-pressed=\"true\"], .pw-editor .pw-primary[aria-pressed=\"true\"] { background: var(--wash); color: var(--accent); }\n.pw .pw-palette { gap: 10px; flex-wrap: wrap; padding: 0 4px 18px; border-bottom: 1px solid var(--line); }\n.pw .pw-palette button { background: var(--tint); color: white; width: 21px; height: 21px; border-radius: 50%; }\n.pw .pw-palette button[aria-pressed=true] { outline: 1.5px solid var(--tint); outline-offset: 2px; }\n.pw .pw-palette .pw-custom { width: 104px; margin-left: auto; padding: 5px 8px; font-size: 12px; text-align: center; }\n.pw-editor .pw-label { justify-content: space-between; margin: 16px 0 9px; }\n.pw-folders:not(:empty) { max-height: 190px; overflow: auto; border: 1px solid var(--line); border-radius: 11px; margin-bottom: 9px; }\n.pw-choice { padding: 8px 10px; }\n.pw-browser .pw-add { margin-bottom: 10px; }\n.pw-browser .pw-folders button { width: 100%; padding: 7px 12px; text-align: left; }\n.pw-browser .pw-folders small { padding: 16px; }\n.pw-browser .pw-folders svg { color: var(--muted); }\n.pw-choice + .pw-choice { border-top: 1px solid var(--line); }\n.pw-choice label { flex: 1; min-width: 0; display: flex; align-items: center; gap: 11px; cursor: pointer; }\n.pw-choice input[type=checkbox] { appearance: auto; width: 15px; height: 15px; accent-color: var(--accent); flex: none; margin: 0; }\n.pw .pw-primary { font-size: 11px; padding: 4px 8px; color: var(--muted); }\n.pw .pw-btn { flex: none; border: 1px solid var(--line); padding: 7px 13px; border-radius: 9px; font-weight: 550; }\n.pw .accent { background: #5859d7; border-color: transparent; color: white; }\n.pw .accent:hover { background: #4547bf; }\n.pw .pw-share { margin-top: 18px; gap: 16px; justify-content: space-between; cursor: pointer; }\n.pw-share small { margin-top: 3px; line-height: 1.6; }\n.pw .pw-share input { appearance: none; background: var(--line); height: 21px; width: 36px; border-radius: 20px; flex: none; cursor: pointer; }\n.pw-share input::before { content: ''; display: block; height: 15px; width: 15px; background: white; border-radius: 50%; margin: 3px; box-shadow: 0 1px 4px #0003; }\n.pw .pw-share input:checked { background: #5859d7; }\n.pw-share input:checked::before { transform: translateX(15px); }\n.pw-editor footer { border-top: 1px solid var(--line); gap: 9px; }\n.pw .pw-link { padding: 6px; color: var(--muted); font-size: 12px; }\n.pw .pw-error { color: light-dark(#b34030,#ff9a8b); }\n.pw-editor div.pw-error { flex: none; padding: 0 23px 10px; overflow-wrap: anywhere; }\n@media(max-width: 445px) {\n  .pw .pw-icons { grid-template-columns: repeat(6, 1fr); }\n  .pw-editor :is(fieldset, .pw-assign-body, header, footer) { padding-inline: 14px; }\n}\n.pw-switch { display: inline-flex; flex: none; }\n.pw .pw-loose .pw-main { font-size: 13px; gap: 6px; color: var(--ink); }\n.pw :is(.pw-folder,.pw-chat) .pw-action { width: 23px; }\n.pw .pw-loose .pw-action:last-child { opacity: .8; }\n.pw-session[data-movable] { user-select: none; cursor: grab; }\n.pw .pw-session[data-movable]:active { cursor: grabbing; }\n.pw .pw-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }\n.pw.pw-drag-ghost { position: fixed; left: 0; top: 0; z-index: 1150; width: min(212px, calc(100vw - 24px)); visibility: hidden; opacity: 0; pointer-events: none; will-change: transform; }\n.pw.pw-drag-ghost.pw-active { visibility: visible; opacity: 1; transition: transform 90ms cubic-bezier(.2,.78,.25,1); }\n.pw .pw-drag-ghost-card { display: flex; align-items: center; gap: 9px; padding: 8px 11px 8px 8px; border: 1px solid var(--line); border-radius: 12px; background: var(--dsw-alias-bg-layer-3, light-dark(#fff,#2b2c35)); box-shadow: 0 12px 30px color-mix(in srgb,#0b1028 18%,transparent), 0 2px 6px color-mix(in srgb,#0b1028 10%,transparent); transform-origin: 26px 50%; }\n.pw.pw-drag-ghost.pw-active .pw-drag-ghost-card { animation: pw-drag-lift var(--ds-transition-duration,.2s) var(--ds-ease-in-out,cubic-bezier(.4,0,.2,1)) both; }\n.pw .pw-drag-ghost-icon { flex: none; display: grid; place-items: center; width: 25px; height: 25px; border-radius: 8px; background: var(--wash); color: var(--accent); }\n.pw .pw-drag-ghost-copy { flex: 1; min-width: 0; }\n.pw .pw-drag-ghost-copy b { display: block; color: var(--ink); font-size: 12px; font-weight: 600; line-height: 1.35; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pw .pw-drag-ghost-copy small { display: block; margin-top: 1px; color: var(--muted); font-size: 10px; line-height: 1.35; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n@keyframes pw-drag-lift { from { opacity: 0; transform: translateY(5px) scale(.94) rotate(-1deg); } to { opacity: 1; transform: translateY(0) scale(1) rotate(0deg); } }\n.pw .pw-chat.pw-dragging { opacity: .42; animation: pw-drag-source var(--ds-transition-duration,.2s) var(--ds-ease-in-out,cubic-bezier(.4,0,.2,1)) both; }\n@keyframes pw-drag-source { from { opacity: 1; } to { opacity: .42; } }\n.pw .pw-drop { border-radius: 9px; background: color-mix(in srgb,var(--accent) 10%,transparent); outline: 1.5px dashed var(--accent); outline-offset: -1.5px; animation: pw-drop-target var(--ds-transition-duration,.2s) var(--ds-ease-in-out,cubic-bezier(.4,0,.2,1)); }\n@keyframes pw-drop-target { from { background-color: transparent; outline-offset: 3px; } }\n.pw .pw-drop .pw-line:hover, .pw .pw-drop .pw-session:hover { background: transparent; }\n.pw .pw-drop[data-pw-hint] { position: relative; }\n.pw .pw-drop[data-pw-hint]::after { content: attr(data-pw-hint); position: absolute; inset: 2px 5px; display: flex; align-items: center; padding: 0 8px; background: var(--dsw-alias-bg-layer-3,Canvas); color: var(--accent); font-size: 12px; pointer-events: none; overflow: hidden; white-space: nowrap; animation: pw-drop-hint var(--ds-transition-duration,.2s) var(--ds-ease-in-out,cubic-bezier(.4,0,.2,1)); }\n@keyframes pw-drop-hint { from { opacity: 0; transform: translateY(2px); } }\n.pw-bar strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pw .pw-bar .pw-action { width: clamp(20px, 9cqw, 26px); }\n.pw-tree { min-height: 0; flex: 1; height: 100cqh; }\n.pw-scroll { overflow-x: hidden; scrollbar-gutter: stable; }\n.pw-bar { gap: 1px; flex-shrink: 0; }\n.pw-tools { display: flex; align-items: center; padding-inline: 2px; margin-inline: 2px; border-inline: 1px solid var(--line); }\n.pw .pw-tools .pw-action { height: 22px; }\n.pw-tree[data-collapsed=true] { flex: none; height: auto; }\n.pw .pw-disclosure { justify-content: flex-start; gap: 4px; padding: 0 3px; min-height: 26px; }\n.pw-disclosure svg { transition: transform .14s; }\n.pw-disclosure[aria-expanded=true] svg { transform: rotate(90deg); }\n.pw .pw-heading { width: 100%; padding-left: 6px; margin-top: 3px; color: var(--muted); font-size: 11px; font-weight: 550; }\n.pw .pw-disclosure:hover { color: var(--ink); }\n.pw-heading span { opacity: .8; font-size: 10px; font-variant-numeric: tabular-nums; }\n.pw-section { padding-bottom: 6px; }\n.pw-section + .pw-section { border-top: 1px solid var(--line); }\n.pw-section.pw-over { box-shadow: inset 0 -2px var(--accent); }\n.pw-project.pw-after { box-shadow: inset 0 -2px var(--accent); }\n.pw-project .pw-main { user-select: none; cursor: grab; }\n.pw-project .pw-main:active { cursor: grabbing; }\n.pw-project.pw-over { box-shadow: inset 0 2px var(--accent); }\n.pw .pw-project .pw-action { width: 23px; opacity: .8; }\n.pw .pw-line .pw-action[aria-pressed=true] { color: var(--accent); opacity: 1; }\n.pw .pw-project .pw-action[aria-pressed=true] { color: var(--tint); }\n@media (hover: hover) {\n  .pw .pw-chat:not(:hover,:focus-within) .pw-action[aria-pressed=false] { width: 0; overflow: hidden; }\n}\n.pw .pw-project .pw-main { gap: 6px; }\n.pw .pw-project .pw-main[aria-expanded=true] .pw-mark { box-shadow: inset 0 0 0 1px color-mix(in srgb,var(--tint) 26%,transparent); }\n.pw .pw-chat { padding: 0 0 0 2px; }\n.pw .pw-session { flex: 1; width: auto; padding: 5px 5px 5px 7px; margin: 0; font-size: 12px; }\n.pw .pw-tag { max-width: 32%; }\n.pw .pw-status { min-width: 12px; min-height: 22px; gap: 2px; font-size: 10px; color: var(--muted); }\n.pw-status i { background: #5683ec; width: 6px; height: 6px; border-radius: 50%; }\n.pw-status.running i { background: #1eaf83; box-shadow: 0 0 0 3px #1eaf8320; }\n.pw-status.pendingInteraction i { background: #df9527; box-shadow: 0 0 0 3px #df95271f; }\n.pw .pw-none { padding: 6px 10px; }\n.pw .pw-symbols { margin: -8px 0 12px; }\n.pw .pw-candidates { margin-top: 12px; }\n.pw summary { cursor: pointer; font-size: 12px; color: var(--muted); padding: 4px; }\n.pw .pw-candidates .pw-add { margin: 8px 0; }\n.pw .pw-palette { gap: 6px; padding-inline: 0; }\n.pw .pw-palette button { width: 19px; height: 19px; }\n.pw .pw-palette .pw-custom { width: 94px; }\n.pw-settings { padding: 20px; max-width: 720px; margin: auto; min-width: 0; font-size: 14px; }\n.pw-settings h2 { font-size: 20px; margin: 0 0 20px; font-weight: 650; }\n.pw-settings h3 { margin: 22px 0 6px; font-size: 15px; font-weight: 600; }\n.pw-settings > small, .pw-settings .pw-share small { font-size: 12px; line-height: 1.65; }\n.pw-settings .pw-share { padding-bottom: 19px; border-bottom: 1px solid var(--line); }\n.pw-settings .pw-share input { margin: 0 2px; }\n.pw-settings .pw-model .pw-label { margin-top: 16px; font-size: 13px; }\n.pw-settings .pw-archives { margin-top: 12px; }\n.pw .pw-picker { margin: 10px 0 4px; border: 1px solid var(--line); border-radius: 11px; overflow: hidden; min-width: 0; }\n.pw .pw-pick, .pw .pw-results button { width: 100%; padding: 9px 12px; gap: 10px; text-align: left; font-size: 13px; }\n.pw .pw-picker small { margin-top: 2px; font-size: 11px; }\n.pw .pw-picker .pw-fill > small { direction: rtl; text-align: left; unicode-bidi: plaintext; }\n.pw .pw-picker button > small { max-width: 36%; color: var(--accent); }\n.pw .pw-picker button svg { color: var(--muted); }\n.pw .pw-picker .pw-pick > svg:last-child { rotate: 90deg; }\n.pw .pw-picker .pw-pick[aria-expanded=true] > svg:last-child { rotate: -90deg; }\n.pw .pw-pick[aria-expanded=true] { background: var(--soft); border-radius: 0; }\n.pw .pw-find { display: flex; align-items: center; gap: 9px; padding: 0 13px; color: var(--muted); border-block: 1px solid var(--line); }\n.pw .pw-find input[type=search] { border: 0; background: transparent; outline: none; color: var(--ink); padding: 9px 0; font-size: 13px; }\n.pw .pw-find:focus-within { box-shadow: inset 0 -1px var(--accent); }\n.pw .pw-results { max-height: clamp(135px,29vh,254px); overflow-y: auto; padding: 5px; scrollbar-width: thin; overscroll-behavior: contain; }\n.pw .pw-results button { padding: 7px 9px; }\n.pw .pw-results button[aria-pressed=true] { color: var(--accent); background: var(--wash); }\n.pw .pw-zero { text-align: center; padding: 16px; }\n.pw-archives { border: 1px solid var(--line); border-radius: 12px; }\n.pw-archives .pw-choice { display: flex; align-items: center; gap: 10px; padding: 12px; }\n.pw-archives .pw-btn { padding: 5px 12px; }\n.pw-settings .pw-share { display: flex; align-items: center; justify-content: space-between; }\n.pw-settings .pw-btn { gap: 6px; }\n.pw-editor .pw-folders { max-height: 148px; }\n.pw-editor .pw-model { border-top: 1px solid var(--line); margin-top: 12px; }\n.pw-editor .pw-model .pw-label { margin-top: 12px; }\n.pw-editor .pw-choice { overflow-wrap: anywhere; }\n\n/* Project chooser for “归入项目”: search keeps long project lists bounded. */\n.pw .pw-assign-body { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; padding: 0 23px 17px; }\n.pw .pw-assign-lead { flex: none; margin: 0 0 12px; color: var(--muted); font-size: 12px; line-height: 1.55; }\n.pw .pw-assign-lead b { color: var(--ink); overflow-wrap: anywhere; }\n.pw .pw-assign .pw-find { flex: none; margin-bottom: 10px; border: 1px solid var(--line); border-radius: 10px; }\n.pw .pw-assign .pw-assign-results { flex: 1 1 auto; min-height: 0; max-height: min(46dvh, 336px); border: 1px solid var(--line); border-radius: 11px; }\n.pw .pw-assign-results button > small { flex: none; max-width: 44%; text-align: right; color: var(--muted); }\n.pw .pw-assign-results button[aria-pressed=true] { opacity: 1; cursor: default; }\n.pw .pw-assign-error { flex: none; margin: 10px 0 0; font-size: 12px; overflow-wrap: anywhere; }\n.pw .pw-drop-area { border-radius: 12px; background: color-mix(in srgb, var(--accent) 5%, transparent); animation: pw-drop-area var(--ds-transition-duration,.2s) var(--ds-ease-in-out,cubic-bezier(.4,0,.2,1)); }\n@keyframes pw-drop-area { from { background-color: transparent; } }\n@media (prefers-reduced-motion: reduce) {\n  .pw.pw-drag-ghost.pw-active { transition: none; }\n  .pw.pw-drag-ghost.pw-active .pw-drag-ghost-card, .pw .pw-chat.pw-dragging, .pw .pw-drop, .pw .pw-drop[data-pw-hint]::after, .pw .pw-drop-area { animation: none; }\n}\n";
        const palette = ['#6366d9', '#397bdc', '#138b96', '#309468', '#d38a29', '#de6342', '#d14c88', '#9655cf', '#76839b', '#b65c38', '#128375', '#bf4663'];
        const emptyProject = (sessions = []) => ({ name: '', folders: [], primary: '', sessions, icon: 'folder',
            color: palette[0], pinned: false, shared: true });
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
        };
        const icons = ['folder', 'cube', 'code', 'layers', 'star', 'book', 'terminal', 'chart', 'heart', 'globe', 'briefcase', 'spark'];
        const labels = ['文件夹', '立方体', '代码', '图层', '星星', '书本', '终端', '图表', '爱心', '地球', '公文包', '星光'];
        const colors = ['靛蓝', '蓝色', '青色', '绿色', '琥珀', '珊瑚', '玫红', '紫色', '灰蓝', '赤陶', '松绿', '莓红'];
        const emoji = ['🚀 🛠️ 🧩 🤖 💻 🧪 🔌 🔐 🛰️ ⚙️ 🧠 🗂️', '✍️ 📚 📝 📐 📊 🗓️ 📦 🎓 💡 📷 🎨 🎧', '🌱 🌙 🔥 🍊 ☕ 🪐 🌊 🏔️ 🐳 🐈 🎯 🏠'].flatMap(row => row.split(' '));
        function Icon({ name, size = 16 }) {
            if (!Object.hasOwn(shapes, name))
                return React.createElement("span", { className: "pw-emoji" }, name);
            return React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                React.createElement("path", { d: shapes[name] }));
        }
        function AssignMenuIcon() {
            return React.createElement(Icon, { name: "folder", size: 14 });
        }
        function UnassignMenuIcon() {
            return React.createElement(Icon, { name: "unassign", size: 14 });
        }
        function Mark({ project, large }) {
            return React.createElement("span", { className: 'pw-mark' + (large ? ' big' : ''), style: { '--tint': project.color } },
                React.createElement(Icon, { name: project.icon, size: large ? 27 : 16 }));
        }
        function Action({ label, icon, onClick, ...props }) {
            return React.createElement("button", { type: "button", title: label, "aria-label": label, onClick: onClick, className: "pw-action", ...props },
                React.createElement(Icon, { name: icon }));
        }
        function Editor({ initial, data, workspaces, sessions, archivedSessions, close, save, api }) {
            const dialog = useRef();
            const restoring = initial.archived;
            const [draft, set] = useState(initial);
            const [path, setPath] = useState('');
            const [error, setError] = useState('');
            const [busy, setBusy] = useState(false);
            const [extra, setExtra] = useState([]);
            const [listing, setListing] = useState(null);
            const update = fields => set(prev => ({ ...prev, ...fields }));
            const occupied = new Set(data.projects.filter(p => p.id !== draft.id && !p.archived).flatMap(p => p.folders));
            const claimed = new Set(data.projects.filter(p => p.id !== draft.id && !p.archived).flatMap(p => p.sessions));
            const all = new Map([...extra, ...workspaces].map(w => [w.workspaceId, w]));
            const places = new Map();
            for (const workspace of all.values())
                for (const id of workspace.sessionIds || [])
                    places.set(id, workspace);
            const sessionTitle = row => row.title || row.displayTitle || '新会话';
            const [hidden, setHidden] = useState(data.hidden);
            const [query, search] = useState('');
            const [reveal, showHidden] = useState(false);
            const [sessionQuery, searchSessions] = useState('');
            const choices = [...all.keys()].filter(id => !draft.folders.includes(id) && !occupied.has(id) &&
                (reveal || !hidden.includes(id)) && (all.get(id).title + ' ' + all.get(id).path).toLowerCase().includes(query.toLowerCase()));
            const candidates = Object.values(sessions).filter(row => row && !row.blank && row.origin !== 'subagent' &&
                row.origin !== 'side' && !draft.sessions.includes(row.id) && !claimed.has(row.id) && !archivedSessions.includes(row.id) &&
                [sessionTitle(row), places.get(row.id)?.title, row.cwd].join(' ').toLowerCase().includes(sessionQuery.trim().toLowerCase()))
                .sort((a, b) => b.updatedAt - a.updatedAt);
            useEffect(() => {
                dialog.current.showModal();
                dialog.current.querySelector('input').focus();
            }, []);
            function toggle(id) {
                const folders = draft.folders.includes(id) ? draft.folders.filter(key => key !== id) : [...draft.folders, id];
                update({ folders, primary: folders.includes(draft.primary) ? draft.primary : folders[0] || '' });
            }
            function toggleSession(id) {
                update({ sessions: draft.sessions.includes(id) ? draft.sessions.filter(key => key !== id) : [...draft.sessions, id] });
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
                await save({ ...draft, archived }, data.revision, hidden);
                close();
            });
            return React.createElement("dialog", { ref: dialog, className: "pw pw-editor", "aria-labelledby": "pw-title", onCancel: e => { e.preventDefault(); if (!busy)
                    close(); } },
                React.createElement("form", { onSubmit: e => { e.preventDefault(); if (!busy)
                        submit(false); } },
                    React.createElement("header", null,
                        React.createElement("h2", { id: "pw-title" }, restoring ? '恢复项目' : draft.id ? '编辑项目' : '新建项目'),
                        React.createElement(Action, { label: "\u5173\u95ED", icon: "close", onClick: close, disabled: busy })),
                    React.createElement("div", { className: "pw-editor-body" },
                        React.createElement("fieldset", { disabled: busy },
                            React.createElement("div", { className: "pw-identity" },
                                React.createElement(Mark, { project: draft, large: true }),
                                React.createElement("input", { required: true, "aria-label": "\u9879\u76EE\u540D\u79F0", maxLength: 60, placeholder: "\u9879\u76EE\u540D\u79F0", value: draft.name, onChange: e => update({ name: e.target.value }) }),
                                React.createElement(Action, { label: draft.pinned ? '取消置顶' : '置顶项目', icon: "pin", "aria-pressed": draft.pinned, onClick: () => update({ pinned: !draft.pinned }) })),
                            React.createElement("div", { className: "pw-icons" }, icons.map((icon, i) => React.createElement(Action, { key: icon, icon: icon, label: labels[i], "aria-pressed": draft.icon === icon, onClick: () => update({ icon }) }))),
                            React.createElement("details", { className: "pw-symbols" },
                                React.createElement("summary", null, "\u66F4\u591A\u56FE\u6807 \u00B7 \u5F00\u53D1\u3001\u521B\u4F5C\u4E0E\u751F\u6D3B"),
                                React.createElement("div", { className: "pw-icons" }, emoji.map(icon => React.createElement(Action, { key: icon, icon: icon, label: icon, "aria-pressed": draft.icon === icon, onClick: () => update({ icon }) })))),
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
                                React.createElement("div", { className: "pw-folders" }, draft.folders.map(id => {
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
                                        path.trim() ? '添加' : '浏览')),
                                React.createElement("details", { className: "pw-candidates" },
                                    React.createElement("summary", null,
                                        "\u6DFB\u52A0\u5DF2\u6709\u5DE5\u4F5C\u533A \u00B7 ",
                                        choices.length),
                                    React.createElement("div", { className: "pw-add" },
                                        React.createElement("input", { "aria-label": "\u7B5B\u9009\u5DE5\u4F5C\u533A", placeholder: "\u6309\u540D\u79F0\u6216\u8DEF\u5F84\u7B5B\u9009", value: query, onChange: e => search(e.target.value), onKeyDown: e => { if (e.key === 'Enter')
                                                e.preventDefault(); } }),
                                        React.createElement("button", { type: "button", className: "pw-btn", onClick: () => showHidden(!reveal) },
                                            reveal ? '收起隐藏项' : '显示隐藏项',
                                            " \u00B7 ",
                                            hidden.length)),
                                    React.createElement("div", { className: "pw-folders" }, choices.map(id => React.createElement("div", { className: "pw-choice", key: id },
                                        React.createElement("label", null,
                                            React.createElement("input", { type: "checkbox", checked: false, onChange: () => toggle(id) }),
                                            React.createElement("span", { className: "pw-fill" },
                                                React.createElement("b", null, all.get(id).title),
                                                React.createElement("small", null, all.get(id).path))),
                                        React.createElement("button", { type: "button", className: "pw-link", onClick: () => setHidden(hidden.includes(id)
                                                ? hidden.filter(k => k !== id) : [...hidden, id]) }, hidden.includes(id) ? '取消隐藏' : '隐藏')))))),
                            React.createElement("div", { className: "pw-label" },
                                React.createElement("strong", null, "\u5355\u72EC\u4F1A\u8BDD"),
                                React.createElement("small", null,
                                    "\u5DF2\u9009 ",
                                    draft.sessions.length,
                                    " \u6761 \u00B7 \u4FDD\u7559\u539F\u5DE5\u4F5C\u533A\uFF0C\u4EC5\u8C03\u6574\u5F52\u7EC4")),
                            !!draft.sessions.length && React.createElement("div", { className: "pw-folders" }, draft.sessions.map(id => {
                                const row = sessions[id];
                                const title = row ? sessionTitle(row) : '会话已失效';
                                const place = row && (places.get(id)?.title || row.cwd || '');
                                return React.createElement("div", { className: "pw-choice", key: id },
                                    React.createElement("span", { className: "pw-fill" },
                                        React.createElement("b", null, title),
                                        place && React.createElement("small", { title: place }, place)),
                                    React.createElement("button", { type: "button", className: "pw-link", "aria-label": '移出单独会话 ' + title, onClick: () => toggleSession(id) }, "\u79FB\u9664"));
                            })),
                            React.createElement("details", { className: "pw-candidates" },
                                React.createElement("summary", null,
                                    "\u6DFB\u52A0\u5DF2\u6709\u4F1A\u8BDD \u00B7 ",
                                    candidates.length),
                                React.createElement("div", { className: "pw-add" },
                                    React.createElement("input", { "aria-label": "\u7B5B\u9009\u4F1A\u8BDD", placeholder: "\u6309\u6807\u9898\u6216\u5DE5\u4F5C\u533A\u7B5B\u9009", value: sessionQuery, onChange: e => searchSessions(e.target.value), onKeyDown: e => { if (e.key === 'Enter')
                                            e.preventDefault(); } })),
                                React.createElement("div", { className: "pw-folders" }, candidates.map(row => React.createElement("div", { className: "pw-choice", key: row.id },
                                    React.createElement("label", null,
                                        React.createElement("input", { type: "checkbox", checked: false, onChange: () => toggleSession(row.id) }),
                                        React.createElement("span", { className: "pw-fill" },
                                            React.createElement("b", null, sessionTitle(row)),
                                            React.createElement("small", null, places.get(row.id)?.title || row.cwd || '无工作区'))))))),
                            !!draft.folders.length && React.createElement(Model, { api: api, value: draft.model, change: model => update({ model }), fallback: "\u8DDF\u968F\u5168\u5C40\u6A21\u578B" }),
                            React.createElement("label", { className: "pw-share" },
                                React.createElement("span", null,
                                    React.createElement("b", null, "\u5171\u4EAB\u9879\u76EE\u5199\u5165\u6743\u9650"),
                                    React.createElement("small", null, !draft.folders.length ? '单独会话只改变归组，不改变工作区或写入权限。' : draft.shared ? '项目内已有和新建会话均可在工作区写入模式下修改所选目录。' : '仅分组显示，会话沿用各自的工作区权限。')),
                                React.createElement("input", { type: "checkbox", role: "switch", checked: !!draft.folders.length && draft.shared, disabled: !draft.folders.length, onChange: e => update({ shared: e.target.checked }) })))),
                    error && React.createElement("div", { className: "pw-error", role: "alert" }, error),
                    React.createElement("footer", null,
                        draft.id && !restoring && React.createElement("button", { className: "pw-link", type: "button", disabled: busy, onClick: () => submit(true) },
                            React.createElement(Icon, { name: "archive" }),
                            "\u5F52\u6863\u9879\u76EE"),
                        React.createElement("span", { className: "pw-fill" }),
                        React.createElement("button", { className: "pw-btn", type: "button", disabled: busy, onClick: close }, "\u53D6\u6D88"),
                        React.createElement("button", { className: "pw-btn accent", disabled: busy || !!listing || !draft.name.trim() || (!draft.folders.length && !draft.sessions.length) || !!path.trim() }, restoring ? '确认恢复' : draft.id ? '保存更改' : '创建项目'))));
        }
        function AssignProject({ sessionId, title, data, error, close, assign, edit }) {
            const dialog = useRef();
            const results = useRef();
            const [query, search] = useState('');
            const [busy, setBusy] = useState(false);
            const active = data.projects.filter(p => !p.archived);
            const direct = active.find(p => p.sessions.includes(sessionId))?.id;
            const ordered = direct ? [...active.filter(p => p.id === direct), ...active.filter(p => p.id !== direct)] : active;
            const visible = ordered.filter(p => p.name.toLowerCase().includes(query.trim().toLowerCase()));
            useEffect(() => {
                dialog.current.showModal();
                dialog.current.querySelector('input').focus();
            }, []);
            useEffect(() => { if (results.current)
                results.current.scrollTop = 0; }, [query]);
            async function choose(projectId) {
                if (busy)
                    return;
                setBusy(true);
                if (await assign(sessionId, projectId))
                    close();
                else
                    setBusy(false);
            }
            const meta = p => [p.folders.length && p.folders.length + ' 个文件夹', p.sessions.length && p.sessions.length + ' 条会话']
                .filter(Boolean).join(' · ') || '空项目';
            return React.createElement("dialog", { ref: dialog, className: "pw pw-editor pw-assign", "aria-labelledby": "pw-assign-title", onCancel: e => { e.preventDefault(); if (!busy)
                    close(); } },
                React.createElement("form", { onSubmit: e => e.preventDefault() },
                    React.createElement("header", null,
                        React.createElement("h2", { id: "pw-assign-title" }, "\u5F52\u5165\u9879\u76EE"),
                        React.createElement(Action, { label: "\u5173\u95ED", icon: "close", onClick: close, disabled: busy })),
                    React.createElement("div", { className: "pw-assign-body", onKeyDown: e => {
                            if (e.nativeEvent.isComposing || !['ArrowDown', 'ArrowUp'].includes(e.key))
                                return;
                            const rows = [...e.currentTarget.querySelectorAll('.pw-assign-results button:enabled')];
                            if (!rows.length)
                                return;
                            e.preventDefault();
                            const index = rows.indexOf(e.target);
                            rows[e.key === 'ArrowDown' ? (index + 1) % rows.length : index < 1 ? rows.length - 1 : index - 1].focus();
                        } },
                        React.createElement("p", { className: "pw-assign-lead" },
                            "\u9009\u62E9\u300C",
                            React.createElement("b", null, title),
                            "\u300D\u8981\u5F52\u5165\u7684\u9879\u76EE\u3002\u53EA\u6539\u53D8\u663E\u793A\u4F4D\u7F6E\uFF0C\u4E0D\u6539\u53D8\u5DE5\u4F5C\u533A\u6216\u6743\u9650\u3002"),
                        React.createElement("label", { className: "pw-find" },
                            React.createElement(Icon, { name: "search", size: 15 }),
                            React.createElement("input", { type: "search", placeholder: '搜索 ' + active.length + ' 个启用项目', "aria-label": "\u641C\u7D22\u9879\u76EE", value: query, onChange: e => search(e.target.value), onKeyDown: e => {
                                    if (e.key !== 'Enter' || e.nativeEvent.isComposing)
                                        return;
                                    e.preventDefault();
                                    if (!query.trim())
                                        return;
                                    const first = visible.find(p => p.id !== direct);
                                    if (first)
                                        choose(first.id);
                                } })),
                        React.createElement("div", { className: "pw-results pw-assign-results", ref: results, role: "group", "aria-label": "\u542F\u7528\u4E2D\u7684\u9879\u76EE" },
                            visible.map(p => React.createElement("button", { key: p.id, type: "button", disabled: p.id === direct || busy, "aria-pressed": p.id === direct, onClick: () => choose(p.id) },
                                React.createElement(Mark, { project: p }),
                                React.createElement("span", { className: "pw-fill pw-truncate" }, p.name),
                                React.createElement("small", { className: "pw-truncate" }, meta(p)),
                                p.id === direct && React.createElement(Icon, { name: "check", size: 15 }))),
                            !visible.length && React.createElement("small", { className: "pw-zero" }, active.length ? '没有匹配的项目' : '还没有启用中的项目')),
                        error && React.createElement("p", { className: "pw-error pw-assign-error", role: "alert" }, error)),
                    React.createElement("footer", null,
                        direct && React.createElement("button", { className: "pw-link", type: "button", disabled: busy, onClick: () => choose(null) },
                            React.createElement(Icon, { name: "unassign" }),
                            "\u53D6\u6D88\u5F52\u5165"),
                        React.createElement("span", { className: "pw-fill" }),
                        React.createElement("button", { className: "pw-btn", type: "button", disabled: busy, onClick: () => edit(emptyProject([sessionId])) }, "\u65B0\u5EFA\u9879\u76EE\u2026"),
                        React.createElement("button", { className: "pw-btn", type: "button", disabled: busy, onClick: close }, "\u53D6\u6D88"))));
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
        function Picker({ label, options, value, onChange, placeholder, initialOpen = false }) {
            const [open, toggle] = useState(initialOpen);
            const [query, search] = useState('');
            const trigger = useRef();
            const results = useRef();
            useEffect(() => { if (results.current)
                results.current.scrollTop = 0; }, [query]);
            const current = options.find(o => o.id === value);
            const visible = options.filter(o => [o.title, o.path, o.note].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
            function close() {
                toggle(false);
                search('');
                trigger.current?.focus({ preventScroll: true });
            }
            function choose(item) {
                if (item.disabled)
                    return;
                onChange(item.id);
                close();
            }
            return React.createElement("div", { className: "pw-picker", onKeyDown: e => {
                    if (!open || e.nativeEvent.isComposing)
                        return;
                    if (e.key === 'Escape') {
                        e.preventDefault();
                        e.stopPropagation();
                        close();
                    }
                    if (!['ArrowDown', 'ArrowUp'].includes(e.key))
                        return;
                    const rows = [...e.currentTarget.querySelectorAll('.pw-results button:enabled')];
                    if (!rows.length)
                        return;
                    e.preventDefault();
                    const index = rows.indexOf(e.target);
                    rows[e.key === 'ArrowDown' ? (index + 1) % rows.length : index < 1 ? rows.length - 1 : index - 1].focus();
                } },
                React.createElement("button", { type: "button", ref: trigger, className: "pw-pick", "aria-label": label, "aria-expanded": open, onClick: () => open ? close() : toggle(true), title: current?.path || current?.title },
                    current?.path && React.createElement(Icon, { name: "folder" }),
                    React.createElement("span", { className: "pw-fill pw-truncate" },
                        current?.title || label,
                        current?.path && React.createElement("small", { className: "pw-truncate" }, current.path)),
                    React.createElement(Icon, { name: "arrow", size: 14 })),
                open && React.createElement(React.Fragment, null,
                    placeholder && React.createElement("label", { className: "pw-find" },
                        React.createElement(Icon, { name: "search", size: 15 }),
                        React.createElement("input", { type: "search", autoFocus: !initialOpen || !!current, placeholder: placeholder, "aria-label": placeholder, value: query, onChange: e => search(e.target.value), onKeyDown: e => {
                                if (e.key !== 'Enter' || e.nativeEvent.isComposing)
                                    return;
                                e.preventDefault();
                                const first = visible.find(o => !o.disabled);
                                if (first)
                                    choose(first);
                            } })),
                    React.createElement("div", { className: "pw-results", ref: results, role: "group", "aria-label": label },
                        visible.map(item => React.createElement("button", { key: item.id, type: "button", disabled: item.disabled, "aria-pressed": item.id === value, title: item.path || item.title, onClick: () => choose(item) },
                            item.path && React.createElement(Icon, { name: "folder" }),
                            React.createElement("span", { className: "pw-fill pw-truncate" },
                                item.title,
                                item.path && React.createElement("small", { className: "pw-truncate" }, item.path)),
                            item.note && React.createElement("small", { className: "pw-truncate" }, item.note),
                            item.id === value && React.createElement(Icon, { name: "check", size: 15 }))),
                        !visible.length && React.createElement("small", { className: "pw-zero" }, options.length ? '没有匹配项' : '暂无可选项'))));
        }
        function Model({ api, value, change, fallback }) {
            const [groups, set] = useState([]);
            const [error, fail] = useState('');
            useEffect(() => {
                api.models().then(result => {
                    if (result.ok)
                        set(result.value.groups);
                    else
                        fail(result.error.message);
                }).catch(e => fail(e.message));
            }, []);
            const models = groups.flatMap(g => g.models.map(m => ({
                provider: g.id, model: m.id, label: (g.name || g.id) + ' / ' + (m.name || m.id), efforts: m.reasoning?.efforts,
            })));
            const index = models.findIndex(m => m.provider === value?.provider && m.model === value?.model);
            const efforts = models[index]?.efforts;
            return React.createElement("div", { className: "pw-model" },
                React.createElement("span", { className: "pw-label" },
                    React.createElement("strong", null, "\u65B0\u4F1A\u8BDD\u9ED8\u8BA4\u6A21\u578B")),
                React.createElement(Picker, { label: "\u63D0\u4F9B\u5546\u548C\u6A21\u578B", value: value ? String(index) : '', placeholder: "\u641C\u7D22\u63D0\u4F9B\u5546\u6216\u6A21\u578B", options: [{ id: '', title: fallback },
                        ...(value && index < 0 ? [{ id: '-1', title: value.provider + ' / ' + value.model + ' · 未在列表中', disabled: true }] : []),
                        ...models.map((m, i) => ({ id: String(i), title: m.label }))], onChange: key => {
                        const item = models[key];
                        change(item ? { provider: item.provider, model: item.model } : null);
                    } }),
                !!efforts?.length && React.createElement(React.Fragment, null,
                    React.createElement("span", { className: "pw-label" },
                        React.createElement("strong", null, "\u63A8\u7406\u5F3A\u5EA6")),
                    React.createElement(Picker, { label: "\u63A8\u7406\u5F3A\u5EA6", value: value.reasoningEffort || '', options: [{ id: '', title: '默认推理强度' }, ...efforts.map(e => ({ id: e.id, title: e.name || e.id }))], onChange: key => change({ ...value, reasoningEffort: key || undefined }) })),
                error && React.createElement("small", { className: "pw-error" }, error));
        }
        function usePreference(key, initial) {
            const [value, set] = useState(() => {
                try {
                    return JSON.parse(localStorage.getItem('pw.' + key)) ?? initial;
                }
                catch {
                    return initial;
                }
            });
            useEffect(() => {
                try {
                    localStorage.setItem('pw.' + key, JSON.stringify(value));
                }
                catch { }
            }, [value, key]);
            return [value, set];
        }
        function pinRanks(ids) {
            const ranks = new Map(ids.map((id, i) => [id, i]));
            const rank = id => ranks.get(id) ?? ranks.size;
            return { has: id => ranks.has(id), compare: (a, b) => rank(a) - rank(b) };
        }
        const noPanelSubscription = () => () => { };
        // The layout keeps the current conversation selected while a global panel covers it.
        // Hide our selection then too, matching the native session tree.
        function usePanelActive(ctx) {
            const info = ctx.layout?.panelInfo;
            return useSyncExternalStore(info ? info.subscribe : noPanelSubscription, () => info ? info.getSnapshot().activePanelId !== null : false, () => false);
        }
        function Tree({ api, manager, sessions, workspaces, data, statuses, bindScrollerRef, panelActive }) {
            const [filter, setFilter] = useState(null);
            const [levels, setLevels] = usePreference('levels', {});
            const [folds, setFolds] = usePreference('folds', {});
            const [searchFolds, setSearchFolds] = useState({});
            const searching = filter !== null;
            const closed = searching ? searchFolds : folds;
            const toggle = key => {
                const update = searching ? setSearchFolds : setFolds;
                update(prev => ({ ...prev, [key]: !prev[key] }));
            };
            const [grouped, group] = usePreference('grouped', false);
            const drag = useRef();
            const query = filter?.trim().toLowerCase() || '';
            const matches = text => text.toLowerCase().includes(query);
            const level = key => query ? 2 : levels[key] || 0;
            const setLevel = (key, value) => setLevels(prev => ({ ...prev, [key]: value }));
            const projects = data.projects.filter(p => !p.archived);
            const folders = new Map(workspaces.items.map(w => [w.workspaceId, w]));
            const assigned = new Set(projects.flatMap(p => p.folders));
            // Directly assigned sessions leave their folder listing and render under the project.
            const owner = new Map(projects.flatMap(p => p.sessions.map(id => [id, p.id])));
            const home = new Map();
            for (const workspace of workspaces.items)
                for (const id of workspace.sessionIds || [])
                    home.set(id, workspace);
            const folderPins = pinRanks(data.pinnedFolders);
            const loose = workspaces.items.filter(w => !assigned.has(w.workspaceId))
                .sort((a, b) => folderPins.compare(a.workspaceId, b.workspaceId));
            const current = panelActive ? undefined : Object.values(sessions.byId).find(row => row.retainedBy?.mainView)?.id;
            const hidden = new Set(workspaces.archivedSessionIds);
            const pinned = pinRanks(workspaces.pinnedSessionIds);
            const unavailable = id => !folders.has(id) || data.missing.includes(id);
            const keys = [...projects.map(p => p.id), ...folders.keys()];
            const expanded = !closed.tree && (projects.some(p => !closed[p.pinned ? 'pinned' : 'projects'] && level(p.id)) ||
                (!closed.loose && loose.some(w => level(w.workspaceId))));
            function toggleAll() {
                if (!expanded)
                    setFolds({});
                setLevels(expanded ? {} : Object.fromEntries(keys.map(id => [id, 1])));
            }
            function heading(key, name, count) {
                const title = (closed[key] ? '展开' : '收起') + name;
                return React.createElement("button", { type: "button", className: key === 'tree' ? 'pw-disclosure pw-fill' : 'pw-disclosure pw-heading', title: title, "aria-label": title, "aria-expanded": !closed[key], onClick: () => toggle(key) },
                    React.createElement(Icon, { name: "arrow", size: 13 }),
                    key === 'tree' ? React.createElement("strong", null, name) : React.createElement(React.Fragment, null,
                        name,
                        React.createElement("span", null, count)));
            }
            const order = (a, b) => pinned.compare(a.id, b.id) || b.updatedAt - a.updatedAt;
            function entries(id, project) {
                const folder = folders.get(id);
                const match = matches([project?.name, folder?.title, folder?.path].join(' '));
                const rows = (folder?.sessionIds || []).map(sid => sessions.byId[sid]).filter(row => row && !owner.has(row.id) && !hidden.has(row.id) && row.origin !== 'subagent' && row.origin !== 'side' &&
                    (!row.blank || current === row.id || row.running || pinned.has(row.id)) && (match || matches(row.title || row.displayTitle || ''))).map(row => {
                    const status = statuses.get(row.id);
                    return { ...row, folder, bucket: id, running: status?.running ?? row.running,
                        completionUnread: status?.completionUnread, pendingInteraction: status?.pendingInteraction };
                }).sort(order);
                return { id, folder, rows, visible: match || rows.length };
            }
            function directRows(project) {
                const match = matches(project.name);
                const rows = project.sessions.map(id => {
                    const row = sessions.byId[id];
                    if (!row || hidden.has(row.id) || row.origin === 'subagent' || row.origin === 'side')
                        return null;
                    if (row.blank && current !== row.id && !row.running && !pinned.has(row.id))
                        return null;
                    const folder = home.get(row.id) || { workspaceId: undefined, title: '未关联工作区', path: row.cwd || '' };
                    const status = statuses.get(row.id);
                    return { ...row, folder, bucket: project.id + ':sessions', running: status?.running ?? row.running,
                        completionUnread: status?.completionUnread, pendingInteraction: status?.pendingInteraction };
                }).filter(Boolean);
                return (query && !match ? rows.filter(row => matches(row.title || row.displayTitle || '')) : rows).sort(order);
            }
            function badges(rows, keys) {
                return [['pendingInteraction', '待审批'], ['running', '运行中'], ['completionUnread', '未读']].map(([flag, label]) => {
                    const items = rows.filter(r => r[flag]);
                    if (!items.length)
                        return null;
                    const title = label + ' · ' + items.length;
                    return React.createElement("button", { type: "button", className: 'pw-status ' + flag, key: flag, title: title, "aria-label": title, onClick: () => {
                            const row = items[0];
                            for (const key of [...keys, row.folder.workspaceId, row.bucket])
                                if (key)
                                    setLevel(key, 2);
                            api.open(row.id);
                            requestAnimationFrame(() => document.querySelector('.pw-tree [data-session-id="' + CSS.escape(row.id) + '"]')
                                ?.scrollIntoView({ block: 'nearest' }));
                        } },
                        React.createElement("i", null),
                        items.length > 1 ? items.length : '');
                });
            }
            const visible = [];
            const attempted = useRef(new Set());
            useEffect(() => {
                for (const row of visible) {
                    if (row.blank || row.title || attempted.current.has(row.id))
                        continue;
                    attempted.current.add(row.id);
                    api.refreshTitle(row.id);
                }
            });
            // A project surface assigns the session; only a folder header (or a loose
            // workspace) migrates it to another workspace.
            const moving = useRef(null);
            const ghost = useRef();
            const ghostTitle = useRef();
            const ghostMeta = useRef();
            const dragLive = useRef();
            useEffect(() => () => {
                cancelSessionDrag(moving.current);
                moving.current = null;
            }, []);
            // The ghost follows the pointer imperatively; React only mounts its hidden shell.
            function placeGhost(d, x, y) {
                const el = ghost.current;
                if (!el)
                    return;
                const size = d.ghostSize || (d.ghostSize = { width: el.offsetWidth, height: el.offsetHeight });
                const left = Math.max(8, Math.min(window.innerWidth - size.width - 8, x + 14));
                const top = Math.max(8, Math.min(window.innerHeight - size.height - 8, y + 14));
                el.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
            }
            function liftGhost(d, x, y) {
                const el = ghost.current;
                const title = d.row.blank ? '新会话' : d.row.title || d.row.displayTitle || '未命名';
                d.source?.classList.add('pw-dragging');
                if (dragLive.current)
                    dragLive.current.textContent = '正在拖动「' + title + '」';
                if (!el)
                    return;
                ghostTitle.current.textContent = title;
                ghostMeta.current.textContent = d.row.folder.title || d.row.folder.path || '会话';
                d.ghostSize = null;
                placeGhost(d, x, y);
                void el.offsetWidth;
                el.classList.add('pw-active');
            }
            function startSessionDrag(e, row) {
                if ((!manager && !projects.length) || row.blank || e.button !== 0 || e.pointerType === 'touch')
                    return;
                e.currentTarget.setPointerCapture(e.pointerId);
                const d = { row, x: e.clientX, y: e.clientY, pointerId: e.pointerId, capture: e.currentTarget,
                    source: e.currentTarget.closest('.pw-chat') };
                d.onKey = ev => {
                    if (ev.key !== 'Escape')
                        return;
                    ev.preventDefault();
                    ev.stopPropagation();
                    cancelSessionDrag(d);
                };
                d.onBlur = () => cancelSessionDrag(d);
                window.addEventListener('keydown', d.onKey, true);
                window.addEventListener('blur', d.onBlur);
                moving.current = d;
            }
            function clearSessionDrop(d) {
                d.target?.classList.remove('pw-drop');
                d.target?.removeAttribute('data-pw-hint');
                d.area?.classList.remove('pw-drop-area');
                d.area = null;
            }
            function stopSessionDrag(d) {
                window.removeEventListener('keydown', d.onKey, true);
                window.removeEventListener('blur', d.onBlur);
                clearSessionDrop(d);
                d.source?.classList.remove('pw-dragging');
                ghost.current?.classList.remove('pw-active');
                if (dragLive.current)
                    dragLive.current.textContent = '';
            }
            // Keep pointer capture until release so the cancelled drag cannot turn into a row click.
            function cancelSessionDrag(d = moving.current) {
                if (!d || d.cancelled)
                    return;
                d.cancelled = true;
                stopSessionDrag(d);
            }
            function trackSession(e) {
                const d = moving.current;
                if (!d || d.cancelled || e.pointerId !== d.pointerId || (!d.active && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6))
                    return;
                if (!d.active) {
                    d.active = true;
                    liftGhost(d, e.clientX, e.clientY);
                }
                else
                    placeGhost(d, e.clientX, e.clientY);
                const area = e.currentTarget.closest('.pw-scroll');
                const bounds = area.getBoundingClientRect();
                if (e.clientY < bounds.top + 22)
                    area.scrollTop -= 12;
                if (e.clientY > bounds.bottom - 22)
                    area.scrollTop += 12;
                const hit = document.elementFromPoint(e.clientX, e.clientY);
                const folder = hit?.closest('.pw-folder[data-pw-folder]');
                const header = folder?.querySelector(':scope > .pw-line[data-row-key^="workspace:"]');
                const project = hit?.closest('[data-pw-project]');
                const projectId = project?.dataset.pwProject;
                const homeId = d.row.folder.workspaceId;
                const ownedBy = owner.get(d.row.id);
                let next = null, kind = null, targetId = '', hint = '';
                const titleOf = () => folder?.querySelector('.pw-main .pw-truncate')?.textContent || folder?.dataset.pwFolder || '';
                const backHome = () => {
                    next = header || folder;
                    kind = 'unassign';
                    hint = '取消归入，回到工作区「' + titleOf() + '」';
                };
                if (folder && header?.contains(hit)) {
                    // A folder header targets its workspace. Direct sessions can return to their original workspace without moving anything.
                    if (ownedBy && folder.dataset.pwFolder === homeId)
                        backHome();
                    else if (manager && folder.dataset.pwFolder !== homeId && !unavailable(folder.dataset.pwFolder)) {
                        next = header;
                        kind = 'folder';
                        targetId = folder.dataset.pwFolder;
                        hint = '移至工作区「' + titleOf() + '」';
                    }
                }
                else if (projectId && !d.source?.contains(hit) && ownedBy !== projectId) {
                    // A small involuntary movement over the source row itself is not a drop.
                    next = project.querySelector(':scope > .pw-line.pw-project');
                    kind = 'group';
                    targetId = projectId;
                    hint = '归入「' + (projects.find(p => p.id === projectId)?.name || '') + '」';
                }
                else if (!project && folder) {
                    if (ownedBy && folder.dataset.pwFolder === homeId)
                        backHome();
                    else if (manager && folder.dataset.pwFolder !== homeId && !unavailable(folder.dataset.pwFolder)) {
                        next = header || folder;
                        kind = 'folder';
                        targetId = folder.dataset.pwFolder;
                        hint = '移至工作区「' + titleOf() + '」';
                    }
                }
                if (next && !area.contains(next)) {
                    next = null;
                    kind = null;
                    targetId = '';
                    hint = '';
                }
                if (d.target === next && d.kind === kind && d.targetId === targetId)
                    return;
                clearSessionDrop(d);
                d.target = next;
                d.kind = kind;
                d.targetId = targetId;
                if (!next) {
                    if (dragLive.current)
                        dragLive.current.textContent = '拖动中，暂无可用目标';
                    return;
                }
                d.area = kind === 'group' ? next.closest('[data-pw-project]') : next.closest('.pw-folder');
                d.area?.classList.add('pw-drop-area');
                next.dataset.pwHint = hint;
                next.classList.add('pw-drop');
                if (dragLive.current)
                    dragLive.current.textContent = hint;
            }
            function finishSession(e) {
                const d = moving.current;
                if (!d || e.pointerId !== d.pointerId)
                    return;
                const up = e.type === 'pointerup';
                if (up && !d.cancelled && e.button === 0 && d.active)
                    trackSession(e);
                moving.current = null;
                stopSessionDrag(d);
                if (!up)
                    return;
                if (d.cancelled || e.button !== 0)
                    return suppressClick(e.currentTarget);
                if (!d.active)
                    return;
                suppressClick(e.currentTarget);
                if (!d.target)
                    return;
                if (d.kind === 'group')
                    return api.assign(d.row.id, d.targetId);
                if (d.kind === 'unassign')
                    return api.assign(d.row.id, null);
                manager?.open({ action: 'move', id: d.row.id, target: d.targetId,
                    from: d.row.folder.workspaceId, title: d.row.title || d.row.displayTitle });
            }
            function sessionRows(key, rows, showFolder, targets = showFolder) {
                const all = level(key) === 2;
                const limit = 5 + rows.filter(row => pinned.has(row.id)).length;
                return React.createElement(React.Fragment, null,
                    (all ? rows : rows.slice(0, limit)).map(row => {
                        visible.push(row);
                        const title = row.blank ? '新会话' : row.title || row.displayTitle || '未命名';
                        return React.createElement("div", { className: "pw-line pw-chat", "data-session-id": row.id, "data-row-key": 'session:' + row.id, "data-pw-folder": targets ? row.folder.workspaceId : undefined, key: row.id, onContextMenu: e => { cancelSessionDrag(); api.menu(e, row); } },
                            React.createElement("button", { type: "button", className: "pw-session", "data-movable": !row.blank && (manager || projects.length) ? '' : undefined, onPointerDown: e => startSessionDrag(e, row), onPointerMove: trackSession, onPointerUp: finishSession, onPointerCancel: finishSession, onLostPointerCapture: finishSession, "aria-current": current === row.id ? 'page' : undefined, title: title + (row.folder.path ? ' · ' + row.folder.path : ''), onClick: () => api.open(row.id) },
                                React.createElement("span", { className: "pw-fill pw-truncate" }, title),
                                showFolder && React.createElement("small", { className: "pw-tag pw-truncate" }, row.folder.title),
                                React.createElement("small", null, age(row.updatedAt))),
                            badges([row], [key]),
                            React.createElement(Action, { icon: "pin", label: (pinned.has(row.id) ? '取消置顶会话 ' : '置顶会话 ') + title, "aria-pressed": pinned.has(row.id), onClick: () => api.pinSession(row.id, !pinned.has(row.id)) }),
                            React.createElement(Action, { label: '管理 ' + title, icon: "more", onClick: e => api.menu(e, row) }));
                    }),
                    !rows.length && React.createElement("small", { className: "pw-none" }, "\u6682\u65E0\u4F1A\u8BDD"),
                    !query && rows.length > limit && React.createElement("button", { type: "button", className: "pw-link", onClick: () => setLevel(key, all ? 1 : 2) }, all ? (limit > 5 ? '只看置顶和最近 5 条' : '只看最近 5 条') : '显示全部 ' + rows.length + ' 条会话'));
            }
            function folderRow({ id, folder, rows, visible }, project) {
                if (!visible)
                    return null;
                const title = folder?.title || '工作区已失效';
                const isPinned = folderPins.has(id);
                return React.createElement("div", { key: id, className: project ? 'pw-folder' : 'pw-folder pw-loose', "data-pw-folder": unavailable(id) ? undefined : id },
                    React.createElement("div", { className: "pw-line", "data-row-key": 'workspace:' + id },
                        React.createElement("button", { type: "button", className: "pw-main", title: folder?.path, "aria-expanded": !!level(id), onClick: () => setLevel(id, level(id) ? 0 : 1) },
                            project ? React.createElement(Icon, { name: "folder", size: 15 }) : React.createElement(Mark, { project: { icon: 'folder', color: 'var(--muted)' } }),
                            React.createElement("span", { className: "pw-truncate" }, title),
                            unavailable(id) ? React.createElement("small", { className: "pw-error" }, "\u5931\u6548") :
                                id === project?.primary && React.createElement("small", { className: "pw-tag" }, "\u4E3B\u76EE\u5F55")),
                        badges(rows, [id]),
                        (folder || isPinned) && React.createElement(Action, { icon: "pin", label: (isPinned ? '取消置顶文件夹 ' : '置顶文件夹 ') + title, "aria-pressed": isPinned, onClick: () => api.update({ action: 'pinFolder', id, pinned: !isPinned }) }),
                        !project && React.createElement(Action, { icon: "remove", label: '移除工作区 ' + title, onClick: () => api.remove(folder) }),
                        !unavailable(id) && React.createElement(Action, { icon: "plus", label: '在 ' + title + ' 新建会话', onClick: () => api.start(id) })),
                    !!level(id) && React.createElement("div", { className: project ? undefined : 'pw-branch' }, sessionRows(id, rows, false)));
            }
            function directGroup(project, rows) {
                if (!rows.length)
                    return null;
                const key = project.id + ':sessions';
                return React.createElement("div", { key: key, className: "pw-folder pw-direct", "data-pw-group": project.id },
                    React.createElement("div", { className: "pw-line", "data-row-key": key },
                        React.createElement("span", { className: "pw-main pw-direct-title" },
                            React.createElement(Mark, { project: { icon: 'chat', color: 'var(--muted)' } }),
                            React.createElement("span", { className: "pw-truncate" }, "\u5355\u72EC\u4F1A\u8BDD")),
                        badges(rows, [key])),
                    React.createElement("div", { className: "pw-branch" }, sessionRows(key, rows, true, false)));
            }
            const zone = (pinned, before) => ({ 'data-pw-zone': pinned ? 'pin' : 'normal', 'data-before': before });
            function startDrag(e, p) {
                if (query || e.button !== 0 || e.pointerType === 'touch')
                    return;
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = { id: p.id, y: e.clientY };
            }
            function trackDrag(e) {
                const d = drag.current;
                if (!d || (!d.active && Math.abs(e.clientY - d.y) < 5))
                    return;
                d.active = true;
                d.target?.classList.remove('pw-over', 'pw-after');
                d.target = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-pw-zone]');
                const bounds = d.target?.getBoundingClientRect();
                d.after = d.target?.dataset.before && e.clientY > bounds.top + bounds.height / 2;
                d.target?.classList.add(d.after ? 'pw-after' : 'pw-over');
                const area = e.currentTarget.closest('.pw-scroll');
                const rect = area.getBoundingClientRect();
                if (e.clientY < rect.top + 20)
                    area.scrollTop -= 10;
                if (e.clientY > rect.bottom - 20)
                    area.scrollTop += 10;
            }
            function suppressClick(button) {
                function suppress(ev) { ev.preventDefault(); ev.stopPropagation(); }
                button.addEventListener('click', suppress, { capture: true, once: true });
                setTimeout(() => button.removeEventListener('click', suppress, true), 0);
            }
            function endDrag(e) {
                const d = drag.current;
                if (!d)
                    return;
                drag.current = null;
                d.target?.classList.remove('pw-over', 'pw-after');
                if (!d.active || e.type === 'pointercancel')
                    return;
                suppressClick(e.currentTarget);
                if (!d.target || d.target.dataset.before === d.id)
                    return;
                const pinned = d.target.dataset.pwZone === 'pin';
                const group = projects.filter(p => p.pinned === pinned && p.id !== d.id);
                const index = group.findIndex(p => p.id === d.target.dataset.before);
                api.update({ action: 'move', id: d.id, pinned,
                    beforeId: d.after ? group[index + 1]?.id : d.target.dataset.before });
            }
            function section(pinned) {
                const key = pinned ? 'pinned' : 'projects';
                const list = projects.filter(p => p.pinned === pinned).map(p => {
                    const folders = closed[key] && !query ? [] : p.folders.map(id => entries(id, p)).filter(f => f.visible);
                    const direct = closed[key] && !query ? [] : directRows(p);
                    return { p, folders, direct };
                }).filter(item => !query || item.folders.length || item.direct.length);
                if (!list.length && (pinned || !projects.length || query))
                    return null;
                return React.createElement("div", { className: "pw-section", ...zone(pinned) },
                    heading(key, pinned ? '置顶' : '项目', list.length),
                    !closed[key] && list.map(renderProject));
            }
            function renderProject({ p, folders, direct }) {
                const pinned = p.pinned;
                folders.sort((a, b) => folderPins.compare(a.id, b.id));
                const rows = [...folders.flatMap(f => f.rows), ...direct].sort(order);
                return React.createElement("section", { key: p.id, style: { '--tint': p.color }, "data-pw-project": p.id, "data-pw-folder": p.folders.length === 1 && !unavailable(p.primary) ? p.primary : undefined },
                    React.createElement("div", { className: "pw-line pw-project", "data-row-key": 'workspace:' + (p.primary || p.id), "data-pw-group": p.id, ...zone(pinned, p.id) },
                        React.createElement("button", { type: "button", className: "pw-main", title: p.name, "aria-expanded": !!level(p.id), onPointerDown: e => startDrag(e, p), onPointerMove: trackDrag, onPointerUp: endDrag, onPointerCancel: endDrag, onClick: () => setLevel(p.id, level(p.id) ? 0 : 1) },
                            React.createElement(Mark, { project: p }),
                            React.createElement("strong", { className: "pw-truncate" }, p.name)),
                        badges(rows, [p.id]),
                        React.createElement(Action, { label: (pinned ? '取消置顶 ' : '置顶 ') + p.name, icon: "pin", "aria-pressed": pinned, onClick: () => api.update({ action: 'move', id: p.id, pinned: !pinned }) }),
                        React.createElement(Action, { label: '编辑 ' + p.name, icon: "edit", onClick: () => api.edit(p) }),
                        !!p.folders.length && React.createElement(Action, { label: '在 ' + p.name + ' 主目录新建会话', icon: "plus", onClick: () => api.start(p.primary), disabled: unavailable(p.primary) })),
                    !!level(p.id) && React.createElement("div", { className: "pw-branch", "data-pw-group": !p.folders.length ? p.id : undefined }, grouped && p.folders.length > 1
                        ? React.createElement(React.Fragment, null,
                            folders.map(f => folderRow(f, p)),
                            directGroup(p, direct))
                        : sessionRows(p.id, rows, p.folders.length > 1)));
            }
            const rest = closed.tree ? [] : loose.map(w => entries(w.workspaceId)).filter(f => f.visible);
            const top = !closed.tree && section(true), other = !closed.tree && section(false);
            return React.createElement("div", { className: "pw pw-tree", "data-collapsed": !!closed.tree },
                React.createElement("div", { className: "pw-bar" }, filter === null ? React.createElement(React.Fragment, null,
                    heading('tree', '项目与会话'),
                    React.createElement(Action, { label: "\u641C\u7D22\u9879\u76EE\u3001\u76EE\u5F55\u548C\u4F1A\u8BDD", icon: "search", onClick: () => { setSearchFolds({}); setFilter(''); } }),
                    React.createElement("div", { className: "pw-tools", role: "group", "aria-label": "\u89C6\u56FE\u9009\u9879" },
                        React.createElement(Action, { label: "\u539F\u751F\u5DE5\u4F5C\u533A", icon: "folder", onClick: api.native }),
                        React.createElement(Action, { label: grouped ? '合并显示会话' : '按文件夹分组', icon: grouped ? 'layers' : 'group', onClick: () => group(!grouped) }),
                        React.createElement(Action, { label: expanded ? '全部收起' : '全部展开', icon: expanded ? 'collapse' : 'expand', onClick: toggleAll })),
                    manager && React.createElement(Action, { label: "\u6279\u91CF\u7BA1\u7406\u4F1A\u8BDD", icon: "manage", onClick: () => manager.open({}) }),
                    React.createElement(Action, { label: "\u65B0\u5EFA\u9879\u76EE", icon: "plus", onClick: () => api.edit() })) : React.createElement(React.Fragment, null,
                    React.createElement("input", { autoFocus: true, "aria-label": "\u641C\u7D22", placeholder: "\u641C\u7D22\u9879\u76EE\u3001\u76EE\u5F55\u548C\u4F1A\u8BDD", value: filter, onChange: e => { setSearchFolds({}); setFilter(e.target.value); }, onKeyDown: e => { if (e.key === 'Escape')
                            setFilter(null); } }),
                    React.createElement(Action, { label: "\u7ED3\u675F\u641C\u7D22", icon: "close", onClick: () => setFilter(null) }))),
                React.createElement("div", { className: "pw-scroll", "data-sidebar-list-area": "", ref: bindScrollerRef, hidden: !!closed.tree },
                    top,
                    other,
                    query && !top && !other && !rest.length && React.createElement("p", null, "\u6CA1\u6709\u5339\u914D\u7684\u9879\u76EE\u6216\u4F1A\u8BDD"),
                    !projects.length && !query && React.createElement("div", { className: "pw-empty" },
                        React.createElement("div", { className: "pw-art" },
                            React.createElement(Icon, { name: "folder", size: 39 }),
                            React.createElement(Icon, { name: "folder", size: 39 })),
                        React.createElement("strong", null, "\u628A\u76F8\u5173\u6587\u4EF6\u5939\u653E\u5728\u4E00\u8D77"),
                        React.createElement("button", { type: "button", className: "pw-btn", onClick: () => api.edit() },
                            React.createElement(Icon, { name: "plus" }),
                            "\u65B0\u5EFA\u9879\u76EE")),
                    !!rest.length && React.createElement(React.Fragment, null,
                        heading('loose', '独立工作区', rest.length),
                        !closed.loose && rest.map(f => folderRow(f)))),
                React.createElement("span", { ref: dragLive, className: "pw-sr", role: "status", "aria-live": "polite", "aria-atomic": "true" }),
                createPortal(React.createElement("div", { ref: ghost, className: "pw pw-drag-ghost", "aria-hidden": "true" },
                    React.createElement("div", { className: "pw-drag-ghost-card" },
                        React.createElement("span", { className: "pw-drag-ghost-icon" },
                            React.createElement(Icon, { name: "chat", size: 14 })),
                        React.createElement("span", { className: "pw-drag-ghost-copy" },
                            React.createElement("b", { ref: ghostTitle }),
                            React.createElement("small", { ref: ghostMeta })))), document.body));
        }
        function RemoveWorkspace({ folder, close, remove }) {
            const dialog = useRef();
            const [busy, setBusy] = useState(false);
            const [error, setError] = useState('');
            useEffect(() => { dialog.current.showModal(); }, []);
            async function confirm() {
                setBusy(true);
                try {
                    await remove(folder.workspaceId);
                    close();
                }
                catch (e) {
                    setBusy(false);
                    setError(e.message);
                }
            }
            return React.createElement("dialog", { ref: dialog, className: "pw pw-editor", "aria-label": "\u79FB\u9664\u72EC\u7ACB\u5DE5\u4F5C\u533A", onCancel: e => { e.preventDefault(); if (!busy)
                    close(); } },
                React.createElement("form", { onSubmit: e => e.preventDefault() },
                    React.createElement("header", null,
                        React.createElement("h2", null, "\u79FB\u9664\u72EC\u7ACB\u5DE5\u4F5C\u533A")),
                    React.createElement("div", { className: "pw-editor-body" },
                        React.createElement("fieldset", null,
                            React.createElement("b", null, folder.title),
                            React.createElement("small", null, folder.path),
                            React.createElement("p", null, "\u4EC5\u4ECE DSH \u5217\u8868\u79FB\u9664\uFF0C\u78C1\u76D8\u6587\u4EF6\u548C\u4F1A\u8BDD\u8BB0\u5F55\u90FD\u4F1A\u4FDD\u7559\u3002\u5DF2\u6709\u4F1A\u8BDD\u53EF\u5728\u539F\u751F\u89C6\u56FE\u7684\u300C\u672A\u5206\u7EC4\u300D\u4E2D\u627E\u5230\u3002"),
                            error && React.createElement("p", { className: "pw-error", role: "alert" }, error))),
                    React.createElement("footer", null,
                        React.createElement("span", { className: "pw-fill" }),
                        React.createElement("button", { type: "button", className: "pw-btn", disabled: busy, onClick: close }, "\u53D6\u6D88"),
                        React.createElement("button", { type: "button", className: "pw-btn pw-error", disabled: busy, onClick: confirm }, "\u786E\u8BA4\u79FB\u9664"))));
        }
        return {
            inject: ['slots', 'layout', 'connection', 'workspaces', 'sessions', 'uiWorkspace', 'contextMenus', 'remote', 'remote.models'],
            apply(ctx) {
                const connection = ctx.get('connection');
                const listeners = new Set();
                let state = { data: null, error: '', modal: null };
                const patch = fields => {
                    state = { ...state, ...fields };
                    for (const listener of listeners)
                        listener();
                };
                const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn); };
                const useStore = () => React.useSyncExternalStore(subscribe, () => state);
                const fail = e => patch({ error: e.message });
                async function call(method, payload) {
                    const result = await connection.rpc.call('/project-workspace', method, payload, AbortSignal.timeout(15000));
                    if (!result.ok)
                        throw new Error(result.error.message);
                    return result.value;
                }
                const accept = data => {
                    if (!state.data || data.revision >= state.data.revision)
                        patch({ data, error: '' });
                };
                const reload = () => call('list', {}).then(accept, fail);
                const save = async (payload) => {
                    try {
                        accept(await call('save', { revision: state.data.revision, ...payload }));
                    }
                    catch (e) {
                        await reload();
                        throw e;
                    }
                };
                const api = {
                    update: payload => save(payload).catch(fail),
                    assign: async (id, projectId) => {
                        try {
                            await save({ action: 'assignSession', id, projectId });
                            const name = projectId && state.data.projects.find(p => p.id === projectId)?.name;
                            ctx.contextMenus.notify(name ? '已归入「' + name + '」' : '已取消归入', true);
                            return true;
                        }
                        catch (e) {
                            fail(e);
                            ctx.contextMenus.notify(e.message);
                            return false;
                        }
                    },
                    chooseProject: (id, title) => patch({ modal: { assign: { sessionId: id, title: title || '该会话' } }, error: '' }),
                    remove: folder => patch({ modal: { folder } }),
                    refreshTitle: id => ctx.sessions.refreshProjections(id).catch(() => { }),
                    edit: initial => patch({ modal: { initial: initial || emptyProject(), data: state.data }, error: '' }),
                    models: () => ctx.remote.models.catalog(),
                    start: async (workspaceId) => {
                        try {
                            const { projects, workspaceModels } = state.data;
                            if (workspaceModels[workspaceId] || projects.some(p => p.model && !p.archived && p.folders.includes(workspaceId))) {
                                await ctx.uiWorkspace.openSession(await ctx.sessions.create({ workspaceId }));
                            }
                            else
                                await ctx.uiWorkspace.startSession(workspaceId);
                        }
                        catch (e) {
                            fail(e);
                        }
                    },
                    open: id => ctx.uiWorkspace.openSession(id),
                    pinSession: async (id, pinned) => {
                        try {
                            if (pinned)
                                await ctx.uiWorkspace.pinSession(id);
                            else
                                await ctx.uiWorkspace.unpinSession(id);
                        }
                        catch (error) {
                            fail(error);
                        }
                    },
                    menu: (event, row) => {
                        event.preventDefault();
                        const rect = event.currentTarget.getBoundingClientRect();
                        ctx.contextMenus.open({ kind: 'session', value: { sessionId: row.id,
                                displayTitle: row.title || row.displayTitle || '新会话' } }, { x: event.clientX || rect.left, y: event.clientY || rect.bottom });
                    },
                    list: directory => ctx.uiWorkspace.listDirectory(directory, AbortSignal.timeout(15000)),
                    pick: () => window.__DSH_DIRECTORY_PICKER__?.pick?.() ?? ctx.uiWorkspace.pickDirectory(),
                    create: path => ctx.workspaces.create({ path }),
                };
                ctx.slots.inject('contextMenu.icon', () => {
                    const assign = ctx.slots.register({ name: 'contextMenu.icon', key: 'project-workspace.assign' }, AssignMenuIcon);
                    const unassign = ctx.slots.register({ name: 'contextMenu.icon', key: 'project-workspace.unassign' }, UnassignMenuIcon);
                    return () => { assign(); unassign(); };
                });
                ctx.effect(() => ctx.contextMenus.register({
                    id: 'project-workspace.assign', target: 'session', order: 350,
                    resolve({ sessionId, displayTitle }) {
                        const actions = [{ id: 'pw-assign', label: '归入项目', icon: { key: 'project-workspace.assign' },
                                run: () => api.chooseProject(sessionId, displayTitle) }];
                        const active = state.data?.projects.filter(p => !p.archived) || [];
                        if (active.some(p => p.sessions.includes(sessionId))) {
                            actions.push({ id: 'pw-unassign', label: '取消归入', icon: { key: 'project-workspace.unassign' },
                                run: () => api.assign(sessionId, null) });
                        }
                        return actions;
                    },
                }));
                ctx.inject(['sessionManagement'], scope => {
                    patch({ manager: scope.sessionManagement });
                    scope.effect(() => () => patch({ manager: null }));
                });
                function Entry({ useWorkspaces, useSessions, useSessionStatus, useSectionScroller }) {
                    const workspaces = useWorkspaces(s => s);
                    const sessions = useSessions(s => s);
                    const statuses = useSessionStatus(s => s);
                    const { bindScrollerRef } = useSectionScroller();
                    const { data, manager } = useStore();
                    const panelActive = usePanelActive(ctx);
                    return data && React.createElement(Tree, { api, manager, workspaces, sessions, statuses, bindScrollerRef, data, panelActive });
                }
                function Controls({ wide, useWorkspaces, useSessions }) {
                    const { data, error, modal } = useStore();
                    const workspaces = useWorkspaces(s => s.items);
                    const sessions = useSessions(s => s.byId);
                    const archivedSessions = useWorkspaces(s => s.archivedSessionIds);
                    const anchor = useRef();
                    const [header, setHeader] = useState(null);
                    const [native, setNative] = usePreference('native', false);
                    useEffect(() => {
                        reload();
                        window.addEventListener('focus', reload);
                        const stop = ctx.on('connection/reset', reload);
                        return () => { stop(); window.removeEventListener('focus', reload); };
                    }, [workspaces]);
                    useEffect(() => {
                        if (!wide || !native)
                            return;
                        const sidebar = anchor.current?.closest('[data-slot="sidebar"]');
                        if (!sidebar)
                            return;
                        const locate = () => setHeader(sidebar.querySelector('[data-sidebar-workspace-header]'));
                        locate();
                        const observer = new MutationObserver(locate);
                        observer.observe(sidebar, { subtree: true, childList: true });
                        return () => { observer.disconnect(); setHeader(null); };
                    }, [wide, native]);
                    const show = !!(wide && data?.enabled && !native);
                    useEffect(() => {
                        api.native = () => setNative(true);
                        if (!show)
                            return;
                        const dispose = ctx.slots.register({ name: 'sidebar.workspaces', priority: -10 }, Entry);
                        return () => { dispose(); };
                    }, [show]);
                    const close = () => patch({ modal: null, error: '' });
                    const toggle = React.createElement("span", { className: "pw pw-switch" },
                        React.createElement(Action, { label: "\u9879\u76EE\u89C6\u56FE", icon: "layers", onClick: () => { setNative(false); reload(); } }));
                    return React.createElement(React.Fragment, null,
                        React.createElement("span", { ref: anchor, hidden: true }),
                        React.createElement("style", null, css),
                        wide && native && data?.enabled && (header ? createPortal(toggle, header) : toggle),
                        error && wide && React.createElement("button", { type: "button", className: "pw pw-error", onClick: reload },
                            error,
                            " \u00B7 \u91CD\u8BD5"),
                        modal?.initial && React.createElement(Editor, { ...modal, api: api, workspaces: workspaces, sessions: sessions, archivedSessions: archivedSessions, close: close, save: (project, revision, hidden) => save({ project, revision, hidden }) }),
                        modal?.assign && React.createElement(AssignProject, { ...modal.assign, data: data, error: error, close: close, assign: api.assign, edit: api.edit }),
                        modal?.folder && React.createElement(RemoveWorkspace, { folder: modal.folder, close: close, remove: async (id) => {
                                if (data.projects.some(p => !p.archived && p.folders.includes(id)))
                                    throw Error('此工作区已加入项目');
                                await ctx.workspaces.delete(id);
                            } }));
                }
                function Settings({ useWorkspaces }) {
                    const { data, error } = useStore();
                    const workspaces = useWorkspaces(s => s.items);
                    const [id, select] = useState('');
                    const archived = data?.projects.filter(p => p.archived) ?? [];
                    const selected = workspaces.find(w => w.workspaceId === id);
                    const project = data?.enabled && data.projects.find(p => !p.archived && p.folders.includes(id));
                    return React.createElement("div", { className: "pw pw-settings" },
                        React.createElement("h2", null, "\u9879\u76EE\u4E0E\u4F1A\u8BDD"),
                        data && React.createElement(React.Fragment, null,
                            React.createElement("label", { className: "pw-share" },
                                React.createElement("span", null,
                                    React.createElement("b", null, "\u542F\u7528\u9879\u76EE"),
                                    React.createElement("small", null, "\u5173\u95ED\u540E\u5207\u56DE\u539F\u751F\u5DE5\u4F5C\u533A\uFF0C\u505C\u7528\u9879\u76EE\u6A21\u578B\u548C\u5171\u4EAB\u5199\u5165\u6743\u9650\u3002\u5DF2\u4FDD\u5B58\u7684\u914D\u7F6E\u4F1A\u4FDD\u7559\u3002")),
                                React.createElement("input", { type: "checkbox", role: "switch", checked: data.enabled, onChange: e => api.update({ action: 'enabled', enabled: e.target.checked }) })),
                            React.createElement("h3", null, "\u5DE5\u4F5C\u533A\u6A21\u578B"),
                            React.createElement("small", null, "\u65B0\u4F1A\u8BDD\u4F18\u5148\u4F7F\u7528\u5DE5\u4F5C\u533A\u6A21\u578B\uFF0C\u5176\u6B21\u662F\u9879\u76EE\u6A21\u578B\uFF0C\u6700\u540E\u662F\u5168\u5C40\u9ED8\u8BA4\u6A21\u578B\u3002"),
                            React.createElement(Picker, { label: "\u9009\u62E9\u5DE5\u4F5C\u533A", value: id, onChange: select, initialOpen: true, placeholder: "\u641C\u7D22\u5DE5\u4F5C\u533A\u540D\u79F0\u6216\u8DEF\u5F84", options: workspaces.map(w => ({
                                    id: w.workspaceId, title: w.title, path: w.path, note: data.workspaceModels[w.workspaceId]?.model,
                                })) }),
                            selected && React.createElement(Model, { key: id, api: api, value: data.workspaceModels[id], fallback: project?.model ? '跟随项目 · ' + project.model.provider + ' / ' + project.model.model : '跟随全局模型', change: model => api.update({ action: 'workspaceModel', id, model }) }),
                            React.createElement("h3", null,
                                "\u5DF2\u5F52\u6863\u9879\u76EE",
                                archived.length > 0 && ' · ' + archived.length),
                            !archived.length ? React.createElement("small", null, "\u6682\u65E0\u5DF2\u5F52\u6863\u9879\u76EE") : React.createElement("div", { className: "pw-archives" }, archived.map(p => React.createElement("div", { className: "pw-choice", key: p.id },
                                React.createElement(Mark, { project: p }),
                                React.createElement("span", { className: "pw-fill" },
                                    React.createElement("b", { title: p.name }, p.name),
                                    React.createElement("small", null, [p.folders.length && p.folders.length + ' 个文件夹',
                                        p.sessions.length && p.sessions.length + ' 条单独会话'].filter(Boolean).join(' · ') || '空项目')),
                                React.createElement("button", { type: "button", className: "pw-btn", "aria-label": '恢复项目 ' + p.name, onClick: () => api.edit({ ...p, shared: false }) }, "\u6062\u590D"))))),
                        error && React.createElement("p", { role: "alert" }, error));
                }
                ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
                    name: 'sidebar.footer.action', id: 'project-workspace', order: 10,
                }, Controls));
                ctx.slots.inject('settings.section', () => ctx.slots.register({
                    name: 'settings.section', id: 'project-workspace', label: () => '项目与会话', order: 55,
                }, Settings));
            },
        };
    },
});
