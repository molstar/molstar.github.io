import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,m as n,s as r}from"./model-BxDlfbum.js";import{t as i}from"./reactive-CC9dIcdU.js";import{$ as a,B as o,H as s,J as c,N as l,O as u,P as d,T as f,W as p,ct as m,dt as h,et as g,f as _,h as v,ht as y,it as b,lt as x,m as S,n as C,nt as w,pt as T,r as ee,s as E,ut as D,v as O,x as te,y as ne}from"./registry-CwTs2_wf.js";import{a as re,n as k}from"./writes-DYas6y14.js";import{n as ie,t as A}from"./icon-BU2fdh5s.js";import{i as ae,n as oe}from"./button-DQVqugRL.js";import{n as j,r as M,t as se}from"./jsx-runtime-DeFC4CPr.js";import{n as N,r as ce}from"./dismiss-cUDMGVX5.js";import{i as P,n as le,o as ue,r as de}from"./context-menu-WbOtJ6D6.js";import{c as fe,g as pe,h as me,m as he}from"./view-frame-i1yurYjp.js";import{n as ge,t as _e}from"./tooltip-BbqNqSrv.js";import{C as F,I as ve,O as ye,_ as I,d as be,f as xe,g as L,l as R,m as Se,t as Ce,u as z,x as we}from"./layout-nWfw6grk.js";import{i as Te,n as Ee,r as De}from"./shell-model-hbyRJo3m.js";import{i as B,n as V,r as Oe,t as ke}from"./view-menu-BQ_NK8b8.js";function Ae(e,t,n,r){let i=e.getBoundingClientRect();if(t===`width`?i.width:i.height){r(n);try{let r=0;for(let n of e.querySelectorAll(`*`)){let e=t===`width`?n.scrollWidth-n.clientWidth:n.scrollHeight-n.clientHeight;e>r&&(t===`width`?n.clientWidth:n.clientHeight)>0&&(r=e)}return Math.ceil(n+r)}finally{r(void 0)}}}function je(e){return t(e.layout,e=>{let t=ye(e);return t&&e.rail&&(t.kind===`group`||t.kind===`split`)?t.size??340:340})}function Me(e,t,n){let r=n>0?Math.floor(n/2):e;return Math.max(t,Math.min(e,r))}function Ne(e,n,r,i){let o=r.cardWidth;o&&a(t([i,n.width],(e,t)=>Me(o,e,t)),t=>re(e,`width`,`${t}px`))}function Pe(){return(Pe=e((()=>{i(),E(),Se()})))()}var H;function Fe(){return(Fe=e((()=>{ee(),H={busy:`msui-shell-busy`,busyCard:`msui-shell-busyCard`,busyPlace:`msui-shell-busyPlace`,busyRow:`msui-shell-busyRow`,card:`msui-shell-card`,cardSlot:`msui-shell-cardSlot`,compact:`msui-shell-compact`,dock:`msui-shell-dock`,drop:`msui-shell-drop`,dropFormats:`msui-shell-dropFormats`,dropText:`msui-shell-dropText`,grip:`msui-shell-grip`,group:`msui-shell-group`,layout:`msui-shell-layout`,main:`msui-shell-main`,mainContent:`msui-shell-mainContent`,maximizedPane:`msui-shell-maximizedPane`,modal:`msui-shell-modal`,node:`msui-shell-node`,over:`msui-shell-over`,overCorner:`msui-shell-overCorner`,overStatus:`msui-shell-overStatus`,page:`msui-shell-page`,progress:`msui-shell-progress`,rail:`msui-shell-rail`,railButton:`msui-shell-railButton`,railCaption:`msui-shell-railCaption`,railFoot:`msui-shell-railFoot`,railSection:`msui-shell-railSection`,railToggle:`msui-shell-railToggle`,region:`msui-shell-region`,scrim:`msui-shell-scrim`,sheet:`msui-shell-sheet`,sheetBar:`msui-shell-sheetBar`,sheetButton:`msui-shell-sheetButton`,sheetContent:`msui-shell-sheetContent`,sheetTabs:`msui-shell-sheetTabs`,shell:`msui-shell-shell`,split:`msui-shell-split`,splitter:`msui-shell-splitter`,tab:`msui-shell-tab`,tabs:`msui-shell-tabs`,topOverlay:`msui-shell-topOverlay`,tree:`msui-shell-tree`,window:`msui-shell-window`,windowTabs:`msui-shell-windowTabs`,windows:`msui-shell-windows`},C(`shell/shell.module.css`,`@layer msui.components {
.msui-shell-shell {
  --msui-shell-rail: calc(10 * var(--msui-unit));
  --msui-shell-button: calc(8 * var(--msui-unit));
  --msui-shell-caption: calc(3 * var(--msui-unit));
  --msui-shell-head-inset: var(--msui-surface-pad);
  --msui-shell-head-row: var(--msui-shell-button);
  --msui-shell-head: calc(var(--msui-shell-head-inset) + var(--msui-shell-head-row));
  --msui-shell-splitter: calc(2 * var(--msui-unit));
  --msui-shell-line: color-mix(in oklab, var(--msui-line) 60%, transparent);
  background: var(--msui-bg);
  width: 100%;
  min-width: 0;
  height: 100%;
  min-height: 0;
  color: var(--msui-text);
  font: var(--msui-text-sm) / var(--msui-leading-sm) var(--msui-font-sans);
  display: flex;
  position: relative;
  overflow: hidden;
  container: shell / size;
}

.msui-shell-layout {
  flex: auto;
  min-width: 0;
  min-height: 0;
  display: flex;
}

@container shell (height <= 619px) {
  .msui-shell-rail, .msui-shell-dock {
    --msui-shell-button: calc(7 * var(--msui-unit));
  }
}

@container shell (height <= 519px) {
  .msui-shell-rail, .msui-shell-dock {
    --msui-shell-button: calc(6 * var(--msui-unit));
  }
}

.msui-shell-dock {
  --msui-shell-head-inset: var(--msui-surface-pad);
  --msui-shell-head-row: var(--msui-shell-button);
  --msui-shell-head: calc(var(--msui-shell-head-inset) + var(--msui-shell-head-row));
  flex: auto;
  min-width: 0;
  min-height: 0;
  display: flex;
}

.msui-shell-split {
  flex: auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  position: relative;

  &[data-dir="row"] {
    flex-direction: row;
  }

  &[data-dir="column"] {
    flex-direction: column;
  }
}

.msui-shell-node {
  min-width: 0;
  min-height: 0;
  display: flex;
  position: relative;

  &[data-flex] {
    flex: 1 1 0;
  }

  &:not([data-flex]) {
    flex: 0 0 var(--msui-shell-size);
  }

  &[data-shown="false"] {
    display: none;
  }

  &[data-folded] {
    flex: none;

    & [data-msui-view] > :not(header) {
      display: none;
    }
  }
}

.msui-shell-main {
  background: var(--msui-stage-color, transparent);
  flex: auto;
  min-width: 0;
  min-height: 0;
  position: relative;
  overflow: hidden;
  container: shell-main / size;
}

.msui-shell-tree {
  flex: auto;
  min-width: 0;
  min-height: 0;
  display: flex;
}

.msui-shell-region {
  position: absolute;
  inset: 0;
}

.msui-shell-mainContent {
  flex: auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  position: relative;
}

.msui-shell-region [data-dir] > .msui-shell-node + .msui-shell-node:before {
  content: "";
  z-index: 2;
  background: var(--msui-shell-line);
  pointer-events: none;
  position: absolute;
}

.msui-shell-region [data-dir="row"] > .msui-shell-node + .msui-shell-node:before {
  width: 1px;
  inset: 0 auto 0 0;
}

.msui-shell-region [data-dir="column"] > .msui-shell-node + .msui-shell-node:before {
  height: 1px;
  inset: 0 0 auto;
}

.msui-shell-region[data-panes] [data-pane]:after {
  content: "";
  z-index: 3;
  background: var(--msui-accent);
  opacity: 0;
  pointer-events: none;
  height: 2px;
  transition: opacity var(--msui-motion-fast) var(--msui-ease);
  position: absolute;
  inset: 0 0 auto;
}

.msui-shell-region[data-panes] [data-pane][data-active]:after {
  opacity: 1;
}

.msui-shell-over {
  z-index: 1;
  justify-content: space-between;
  align-items: flex-end;
  gap: var(--msui-space-2);
  padding: var(--msui-space-2);
  pointer-events: none;
  display: flex;
  position: absolute;
  inset: auto 0 0;

  & > * > * {
    pointer-events: auto;
  }
}

.msui-shell-overStatus {
  min-width: 0;
}

.msui-shell-overCorner {
  flex: none;
}

.msui-shell-topOverlay {
  flex-direction: column;
  min-width: 0;
  display: flex;
}

.msui-shell-railToggle {
  top: var(--msui-surface-pad);
  right: var(--msui-surface-pad);
  z-index: 1;
  position: absolute;
}

.msui-shell-group {
  background: var(--msui-surface);
  min-width: 0;
  min-height: 0;
  box-shadow: inset 1px 0 0 var(--msui-shell-line);
  flex-direction: column;
  flex: auto;
  display: flex;

  [data-dir="column"] > .msui-shell-node + .msui-shell-node > & {
    box-shadow: inset 1px 0 0 var(--msui-shell-line),
      inset 0 1px 0 var(--msui-shell-line);
  }
}

.msui-shell-node:not([data-at]) > .msui-shell-splitter {
  display: none;
}

.msui-shell-node[data-at="start"] > .msui-shell-splitter[data-dir="row"] {
  left: calc(-.5 * var(--msui-shell-splitter));
}

.msui-shell-node[data-at="end"] > .msui-shell-splitter[data-dir="row"] {
  right: calc(-.5 * var(--msui-shell-splitter));
}

.msui-shell-node[data-at="start"] > .msui-shell-splitter[data-dir="column"] {
  top: calc(-.5 * var(--msui-shell-splitter));
}

.msui-shell-node[data-at="end"] > .msui-shell-splitter[data-dir="column"] {
  bottom: calc(-.5 * var(--msui-shell-splitter));
}

.msui-shell-splitter {
  z-index: 2;
  touch-action: none;
  background: none;
  position: absolute;

  &[data-dir="row"] {
    width: var(--msui-shell-splitter);
    cursor: col-resize;
    top: 0;
    bottom: 0;
  }

  &[data-dir="column"] {
    height: var(--msui-shell-splitter);
    cursor: row-resize;
    left: 0;
    right: 0;
  }

  &:hover, &:focus-visible, &[data-dragging], &[data-linked] {
    background: color-mix(in oklab, var(--msui-accent) 40%, transparent);
    outline: none;
  }
}

.msui-shell-rail {
  width: var(--msui-shell-rail);
  min-height: 0;
  padding: var(--msui-surface-pad);
  background: var(--msui-surface);
  box-shadow: inset 1px 0 0 var(--msui-shell-line);
  flex-direction: column;
  flex: none;
  align-items: stretch;
  display: flex;
}

.msui-shell-railSection {
  flex-direction: column;
  gap: 0;
  display: flex;
  position: relative;

  & + & {
    margin-top: var(--msui-space-1);
    padding-top: var(--msui-space-1);

    &:before {
      content: "";
      top: 0;
      left: var(--msui-space-1);
      right: var(--msui-space-1);
      background: var(--msui-shell-line);
      height: 1px;
      position: absolute;
    }
  }
}

.msui-shell-railFoot > .msui-shell-railSection + .msui-shell-railSection {
  margin-top: 0;
  padding-top: 0;

  &:before {
    content: none;
  }
}

.msui-shell-railFoot {
  padding-top: var(--msui-space-1);
  flex-direction: column;
  margin-top: auto;
  display: flex;
}

.msui-shell-railButton {
  --msui-icon-size: var(--msui-icon);
  width: 100%;
  height: var(--msui-shell-button);
  border-radius: var(--msui-radius-md);
  color: var(--msui-text-muted);
  transition: background-color var(--msui-motion-fast) var(--msui-ease),
    color var(--msui-motion-fast) var(--msui-ease);
  flex-direction: column;
  justify-content: center;
  align-items: center;
  display: flex;

  &:hover {
    background: var(--msui-control-hover);
    color: var(--msui-text);
  }

  &[aria-selected="true"], &[aria-pressed="true"] {
    background: var(--msui-control-active);
    color: var(--msui-text);
  }

  &[data-captioned] {
    height: calc(var(--msui-shell-button) + var(--msui-shell-caption));
  }

  &[hidden] {
    display: none;
  }
}

.msui-shell-railCaption {
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-shell-caption);
}

.msui-shell-windows {
  z-index: 3;
  pointer-events: none;
  position: absolute;
  inset: 0;
}

.msui-shell-shell[data-expanded] .msui-shell-windows {
  display: none;
}

.msui-shell-maximizedPane {
  z-index: 3;
  background: var(--msui-surface);
  display: flex;
  position: absolute;
  inset: 0;
}

.msui-shell-window {
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface);
  min-width: 0;
  min-height: 0;
  box-shadow: var(--msui-edge), var(--msui-shadow-float);
  pointer-events: auto;
  flex-direction: column;
  display: flex;
  position: absolute;
  overflow: hidden;

  & header {
    cursor: grab;
    touch-action: none;
  }

  &[data-enter] {
    --msui-rise-y: var(--msui-rise);
    animation: msui-float-in var(--msui-enter);
  }

  &[hidden] {
    display: none;
  }

  &[data-adjusting] {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }
}

.msui-shell-windowTabs, .msui-shell-tabs {
  align-items: stretch;
  gap: var(--msui-space-1);
  min-width: 0;
  height: 100%;
  scrollbar-width: none;
  flex: 1;
  margin-inline-start: calc(-1 * var(--msui-inner));
  display: flex;
  overflow-x: auto;
}

.msui-shell-tab {
  align-items: center;
  gap: var(--msui-space-1);
  padding-inline: var(--msui-space-2);
  color: var(--msui-text-muted);
  font-weight: var(--msui-weight-strong);
  white-space: nowrap;
  cursor: pointer;
  --msui-icon-size: var(--msui-icon-sm);
  flex: none;
  display: flex;

  &:hover {
    color: var(--msui-text);
  }

  &[aria-selected="true"] {
    color: var(--msui-text);
    box-shadow: inset 0 -2px 0 var(--msui-accent);
  }
}

.msui-shell-grip {
  z-index: 1;
  touch-action: none;
  position: absolute;

  &[data-edge="right"] {
    top: 0;
    right: 0;
    bottom: var(--msui-space-3);
    width: var(--msui-space-1);
    cursor: ew-resize;
  }

  &[data-edge="bottom"] {
    left: 0;
    right: var(--msui-space-3);
    height: var(--msui-space-1);
    cursor: ns-resize;
    bottom: 0;
  }

  &[data-edge="corner"] {
    width: var(--msui-space-3);
    height: var(--msui-space-3);
    cursor: nwse-resize;
    bottom: 0;
    right: 0;
  }
}

.msui-shell-cardSlot {
  display: contents;
}

.msui-shell-card {
  z-index: 4;
  width: var(--msui-shell-card, 340px);
  background: var(--msui-surface);
  max-width: 100%;
  box-shadow: inset 1px 0 0 var(--msui-shell-line);
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
}

.msui-shell-page {
  z-index: 4;
  background: var(--msui-surface);
  display: flex;
  position: absolute;
  inset: 0;
}

.msui-shell-scrim {
  z-index: var(--msui-z-dialog);
  padding: var(--msui-space-6);
  background: var(--msui-scrim);
  place-items: center;
  display: grid;
  position: absolute;
  inset: 0;
}

.msui-shell-modal {
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface);
  width: min(480px, 100%);
  max-height: 100%;
  box-shadow: var(--msui-edge), var(--msui-shadow-overlay);
  display: flex;
  overflow: hidden;
}

.msui-shell-busy {
  z-index: var(--msui-z-dialog);
  will-change: transform;
  background: var(--msui-scrim);
  place-items: center;
  display: grid;
  position: absolute;
  inset: 0;
}

.msui-shell-busyPlace {
  place-items: center;
  display: grid;
  position: absolute;
  inset: 0;
}

.msui-shell-busyCard {
  gap: var(--msui-space-2);
  width: min(320px, calc(100% - 2 * var(--msui-space-4)));
  padding: var(--msui-space-3) var(--msui-inset);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-raised);
  box-shadow: var(--msui-edge), var(--msui-shadow-overlay);
  display: grid;
}

.msui-shell-busyRow {
  align-items: center;
  gap: var(--msui-space-2);
  display: flex;
}

.msui-shell-progress {
  height: var(--msui-space-1);
  border-radius: var(--msui-radius-sm);
  background: var(--msui-control);
  overflow: hidden;

  & > span {
    background: var(--msui-accent);
    block-size: 100%;
    max-inline-size: 100%;
    transition: width var(--msui-motion-fast) var(--msui-ease);
    margin-inline-end: auto;
    display: block;
  }

  &[data-indeterminate] > span {
    background: linear-gradient(to right, transparent 35%, var(--msui-accent) 35% 65%, transparent 65%) 100% 0 / 300% 100%
      no-repeat;
    animation: msui-shell-indeterminate 1.2s var(--msui-ease-in-out) infinite;
    transition: none;
    inline-size: 100% !important;
  }

  &[data-indeterminate]:dir(rtl) > span {
    animation-direction: reverse;
  }
}

@keyframes msui-shell-indeterminate {
  from {
    background-position-x: 100%;
  }

  to {
    background-position-x: 0%;
  }
}

.msui-shell-drop {
  inset: var(--msui-space-2);
  z-index: var(--msui-z-overlay);
  border: 2px dashed var(--msui-accent);
  border-radius: var(--msui-radius-lg);
  background: color-mix(in oklab, var(--msui-bg) 80%, transparent);
  color: var(--msui-text);
  font-size: var(--msui-text-md);
  font-weight: var(--msui-weight-strong);
  pointer-events: none;
  place-items: center;
  display: grid;
  position: absolute;
}

.msui-shell-dropText {
  gap: var(--msui-space-1);
  text-align: center;
  justify-items: center;
  display: grid;
}

.msui-shell-dropFormats {
  color: var(--msui-text-muted);
  font-size: var(--msui-text-sm);
  font-weight: var(--msui-weight-regular);
}

.msui-shell-shell[data-fill="page"] {
  z-index: var(--msui-z-overlay);
  width: auto;
  height: auto;
  position: fixed;
  inset: 0;
}

.msui-shell-compact {
  flex-direction: column;
  flex: auto;
  min-width: 0;
  min-height: 0;
  display: flex;
}

.msui-shell-sheet {
  background: var(--msui-surface);
  min-height: 0;
  box-shadow: inset 0 1px 0 var(--msui-shell-line);
  flex-direction: column;
  flex: 0 0 min(45cqh, 420px);
  display: flex;

  &[data-open="false"] {
    flex-basis: auto;
  }
}

.msui-shell-sheetContent {
  flex: auto;
  min-height: 0;
  display: flex;

  &[hidden] {
    display: none;
  }
}

.msui-shell-sheetBar {
  --msui-icon-size: var(--msui-icon);
  height: calc(11 * var(--msui-unit));
  padding-inline: var(--msui-surface-pad);
  box-shadow: inset 0 1px 0 var(--msui-shell-line);
  flex: none;
  align-items: stretch;
  display: flex;
}

.msui-shell-sheetTabs {
  display: contents;
}

.msui-shell-sheetButton {
  min-width: 0;
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  flex-direction: column;
  flex: 1 1 0;
  justify-content: center;
  align-items: center;
  gap: 0;
  display: flex;

  &[aria-selected="true"] {
    color: var(--msui-accent);
  }
}
}
`)})))()}function Ie(e){return U.find(t=>e>=t.min)??U[U.length-1]}function Le(e,t){let n=[],r=(e,t)=>({id:`view:${e.ref}`,section:t,priority:e.def.priority??NaN,captioned:!1,view:e}),i=(e,t)=>({id:`item:${e.id}`,section:t,priority:e.priority??NaN,captioned:!!e.caption,item:e});for(let t of e)t.def.place===`head`&&n.push(r(t,`head`));for(let t of e)t.def.place&&t.def.place!==`strip`||n.push(r(t,`strip`));let a=[];for(let e of t)e.group!==void 0&&!e.corner&&!a.includes(e.group)&&a.push(e.group);let o=(e,t)=>(e.order??0)-(t.order??0);for(let e of a)for(let r of t.filter(t=>t.group===e&&!t.corner).sort(o))n.push(i(r,`group:${e}`));for(let t of e)t.def.place===`foot`&&n.push(r(t,`foot`));for(let e of t.filter(e=>e.group===void 0&&!e.corner).sort(o))n.push(i(e,`tools`));for(let e of t.filter(e=>e.corner).sort(o))n.push({...i(e,`corner`),priority:e.priority??-1});return n.map((e,t)=>Number.isNaN(e.priority)?{...e,priority:t}:e)}function Re(e,t,n=1){let r=Ie(t);if(t<=0)return{step:r,hidden:W};let i=(e,t)=>{let i=new Set(e.map(e=>e.section)),a=8+n*r.button;for(let t of e)a+=t.captioned?r.captioned:r.button;return t&&(a+=r.button),a+Math.max(0,i.size-1)*8};if(i(e,!1)<=t)return{step:r,hidden:W};let a=e.map((e,t)=>({e,i:t})).sort((e,t)=>t.e.priority-e.e.priority||t.i-e.i).map(e=>e.e),o=new Set,s=e;for(let e of a)if(o.add(e.id),s=s.filter(t=>t!==e),i(s,!0)<=t)break;return{step:r,hidden:o}}var U,W;function ze(){return(ze=e((()=>{U=[{name:`normal`,min:620,button:32,captioned:44},{name:`compact`,min:520,button:28,captioned:40},{name:`small`,min:0,button:24,captioned:36}],W=new Set})))()}function Be(e){let{shell:n}=e,i=n.labels,a=D(`ShellView`),o=j(`div`,{class:H.main,"data-msui-shell-main":``,"data-msui-region":``,tabIndex:-1,"aria-label":i.mainArea,role:`region`}),u=new $(n,a,{menuButton:!!e.viewMenu,railToggle:e.railToggle!==!1,main:o});x(()=>u.dispose());let f=j(`div`,{class:H.mainContent,children:e.main({top:()=>j(it,{shell:n,bodies:u}),pane:n.panePort(`content`)})});if(o.append(qe({shell:n,bodies:u,content:f,mark:e.paneMark!==!1})),e.over){let t=j(`div`,{class:H.overStatus,children:e.over.status?.()??null}),r=j(`div`,{class:H.overCorner,children:e.over.corner?.()??null});o.append(M(`div`,{class:H.over,children:[t,r]}));let i=e=>e.offsetWidth>0?e.offsetWidth+16:0,a=()=>n.setOverChrome({bottomLeft:i(t),bottomRight:i(r)});l(t,a),l(r,a)}l(o,()=>n.setArea(o.clientWidth,o.clientHeight)),b([n.page],()=>k(f,`inert`,!!n.page.value));let m=j(`div`,{class:e.class?`${H.shell} ${e.class}`:H.shell,role:`application`,"aria-roledescription":i.workspaceRole,"aria-label":i.workspace,"data-msui-shell":``});l(m,()=>n.setWidth(m.clientWidth)),e.tooltips!==!1&&x(ge(m)),de(m),b([n.mode],()=>k(m,`data-mode`,n.mode.value)),b([n.expanded],()=>{k(m,`data-expanded`,n.expanded.value),k(m,`data-fill`,n.expanded.value&&e.fill===`page`?`page`:!1)}),d(m,`keydown`,e=>{if(!(e.key!==`Escape`||e.defaultPrevented)){if(n.expanded.value)n.toggleExpanded(!1);else if(n.maximized.value)n.maximize(void 0);else return;e.preventDefault()}});let h=m.ownerDocument;n.setFullscreenAvailable(typeof m.requestFullscreen==`function`?h.fullscreenEnabled!==!1||i.fullscreenNotAllowed:i.fullscreenNoApi),g(n.fullscreenRequest,e=>{if(e===void 0)return;let t=()=>n.setFullscreen(h.fullscreenElement===m),r=e?m.requestFullscreen?.():h.fullscreenElement?h.exitFullscreen?.():void 0;r&&typeof r.then==`function`?r.then(t,t):t()}),d(h,`fullscreenchange`,()=>n.setFullscreen(h.fullscreenElement===m)),d(m,`keydown`,e=>{e.key===`F6`&&!e.defaultPrevented&&(e.preventDefault(),vt(m,e.shiftKey?-1:1))});let _=t(n.mode,e=>e===`compact`),v=j(`div`,{class:H.layout,children:j(s,{when:_,fallback:()=>j(Ke,{shell:n,bodies:u,main:o,props:e}),children:()=>j(_t,{shell:n,bodies:u,main:o})})}),y=t([n.modal,e.busy??new r(void 0)],(e,t)=>!!e||!!t);return b([y],()=>k(v,`inert`,y.value)),m.append(M(c,{children:[v,j(mt,{shell:n,bodies:u}),e.busy?j(ht,{busy:e.busy,cancel:i.cancel,over:o}):null,e.onDropFiles?j(gt,{onDrop:e.onDropFiles,label:i.dropFiles,formats:e.dropFormats}):null]})),o.append(M(c,{children:[j(s,{when:t(_,e=>!e),children:()=>p(t(n.page,e=>!e),()=>j(ct,{shell:n,bodies:u}))}),j(dt,{shell:n,bodies:u}),j(pt,{shell:n,bodies:u}),e.railToggle===!1?null:j(st,{shell:n,compact:_,icon:e.railToggleIcon??`molstar`})]})),m}function Ve(e,t){return e.length===t.length&&e.every((e,n)=>e.id===t[n].id&&e.view?.def===t[n].view?.def&&e.item===t[n].item)}function He(e,t){if(e===t)return!0;let n=L(e).views,r=L(t).views;if(n.size!==r.size)return!1;for(let e of n.keys())if(!r.has(e))return!1;return!0}function G(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function Ue(e,t){return e===t||!!e&&!!t&&e.id===t.id&&e.active===t.active&&!!e.collapsed==!!t.collapsed&&e.size===t.size&&G(e.views,t.views)}function We(e,t){let n=e.querySelector(`[data-msui-view] > :not(header)`),r=t&&n?S(n)[0]:void 0;r?r.focus({preventScroll:!0}):(e.hasAttribute(`tabindex`)||(e.tabIndex=-1),e.focus({preventScroll:!0}))}function K(e){let t=e.shell.view(e.ref);if(!t)return null;let n={},r=e.bodies.take(e.ref,n,e.placement),i=!0,a=()=>e.bodies.setActive(e.ref,n,i&&(e.open?.value??!0));return m(e=>{i=e,a()}),e.open&&b([e.open],a),x(()=>e.bodies.release(e.ref,n)),j(fe,{shell:e.shell,ref:e.ref,def:t,placement:e.placement,head:e.head,tabs:e.tabs,menu:e.menu,onClose:e.onClose,back:e.back,menuButton:e.bodies.ui.menuButton,headerRef:e.headerRef,body:r})}function q(e,t){return t?t.views.filter(t=>e.shows(t)):[]}function Ge(e,t){for(let n of t.views)if(e.shows(n))return!0;return!1}function J(e,t){let n=q(e,t);return t?.active&&n.includes(t.active)?t.active:n[0]}function Ke(e){let{shell:n,bodies:r}=e,i=j(`div`,{class:H.dock}),a=j(`div`,{class:H.cardSlot}),o=Ye({shell:n,bodies:r,leaf:`main`,leafEl:e.main,rootOf:e=>e.root,covered:(e,t)=>!!n.card.value&&t.kind===`group`&&e.rail&&L(e).rightGroups.has(t.id),away:(e,t)=>n.expanded.value&&t.kind===`group`,sources:[n.card,n.expanded]});i.append(o,a);let l=je(n);return b([l],()=>i.style.setProperty(`--msui-shell-card`,`${l.value}px`)),i.style.position=`relative`,M(c,{children:[i,j(ft,{shell:n,bodies:r,into:a,column:l}),j(s,{when:t([n.layout,n.absent,n.views,n.expanded],(e,t,n,r)=>!!F(e)&&e.rail&&!r),reveal:`side`,children:()=>j(ot,{shell:n,hideable:r.ui.railToggle})})]})}function qe(e){let{shell:n,bodies:r}=e,i=()=>{let e=n.maximized.value;return e&&n.paneNode(e)},a=t(n.paneStatus(`content`),e=>e.several),o=t([n.activePane,n.layout],e=>n.paneNode(e)),s=t=>{for(let n of t.querySelectorAll(`[data-pane]`))k(n,`data-active`,e.mark&&a.value&&n.getAttribute(`data-pane`)===o.value)},c=Ye({shell:n,bodies:r,leaf:`content`,leafEl:e.content,rootOf:e=>I(e).root??{kind:`content`,id:`content`},away:(e,t)=>{let n=i();return!!n&&!!I(e).root&&!Je(L(e),t,n)},sources:[n.maximized],motion:!1,onBuild:s});c.classList.add(H.region),b([a],()=>k(c,`data-panes`,a.value));let l=e=>{if(e?.closest?.(`[role="separator"]`))return;let t=e?.closest?.(`[data-pane]`);if(!t||!c.contains(t))return;let r=t.getAttribute(`data-pane`);return r===`content`?r:J(n,R(n.layout.value,r)?.group)},u=e=>{let t=l(e.target);t&&n.setActivePane(t)};return d(c,`pointerdown`,u,{capture:!0}),d(c,`focusin`,e=>{u(e),n.setPaneFocused(l(e.target))}),d(c,`focusout`,e=>{l(e.relatedTarget)||n.setPaneFocused(void 0)}),d(c,`pointerover`,e=>n.setPaneHovered(l(e.target))),d(c,`pointerleave`,()=>n.setPaneHovered(void 0)),b([o,a],()=>s(c)),c}function Je(e,t,n){for(let r=n;r!==void 0;r=e.parents.get(r)?.id)if(r===t.id)return!0;return!1}function Ye(e){let{shell:n,bodies:r}=e,i=D(`DockTree`),a=j(`div`,{class:H.tree}),o=new Map,s=new Map,c=!1,l=new WeakMap,u=(t,n,r)=>{let i=t.getAttribute(`data-shown`)!==`false`,a=l.get(t);if(a&&(l.delete(t),a.cancel()),r===i||!c||n.kind!==`group`||e.motion===!1)return k(t,`data-shown`,!r&&`false`);if(r){k(t,`data-shown`,!1),y(t,`side`);return}let o=T.close?.(t,`side`);if(!o)return k(t,`data-shown`,`false`);l.set(t,o),o.finished.then(()=>{l.get(t)===o&&(l.delete(t),k(t,`data-shown`,`false`),o.cancel())},()=>{})},d=new Map,f=new Map,p=t=>{let r=L(t);f.clear();let i=n=>e.away?.(t,n)??!1,a=e=>{let i=f.get(e);return i===void 0&&f.set(e,i=Xe(n,t,r,e,a)),i},c=(n,l,f)=>{let p=s.get(n.id),m=e.covered?.(t,n)??!1,h=a(n)&&!i(n);if(p){u(p,n,h),k(p,`data-folded`,n.kind===`group`&&!!n.collapsed&&r.rail?.id!==n.id),k(p,`data-flex`,l),k(p,`data-at`,f??!1);let e=p.lastElementChild;if(e?.getAttribute(`role`)===`separator`&&k(e,`hidden`,l),k(p,`inert`,m),!l&&(n.kind===`group`||n.kind===`split`)){let e=n.size??280;d.get(p)!==e&&(d.set(p,e),p.style.setProperty(`--msui-shell-size`,`${e}px`))}}if(n.kind===`group`&&o.get(n.id)?.scope.setActive(h&&!m),n.kind!==`split`)return;let g=$e(r,n,e.leaf,a,i);for(let e=0;e<n.children.length;e++)c(n.children[e],e===g,e===g?void 0:e>g?`start`:`end`)};c(e.rootOf(t),!0,void 0)},m=e.sources??[];g(t([n.layout,n.absent,n.views,n.hiddenViews,...m],(e,t,n,r,...i)=>({l:e,a:t,v:n,h:r,rest:i}),(t,n)=>t.a===n.a&&t.v===n.v&&t.h===n.h&&t.l.rail===n.l.rail&&t.rest.every((e,t)=>e===n.rest[t])&&Ze(e.rootOf(t.l),e.rootOf(n.l))),({l:e})=>{p(e),c=!0});let _,v=t(n.layout,e=>e,(t,n)=>F(t)?.id===F(n)?.id&&Qe(e.rootOf(t),e.rootOf(n)));return g(v,()=>{let t=n.layout.value;_?.dispose(),_=i.child();let l=new Set;s.clear(),d.clear();let u=h(_,()=>et(n,e.rootOf(t),void 0,{groups:o,used:l,owner:i,bodies:r,leaf:e.leaf,leafEl:e.leafEl,nodes:s,region:e.leaf===`content`}));a.replaceChildren(u);let f=c;c=!1,p(t),c=f,e.onBuild?.(a);for(let[e,t]of o)l.has(e)||(t.scope.dispose(),t.el.remove(),o.delete(e))}),x(()=>{for(let e of o.values())e.scope.dispose()}),a}function Xe(e,t,n,r,i){if(r.kind===`main`||r.kind===`content`)return!0;if(r.kind===`group`){if(!Ge(e,r)||r.collapsed&&n.rail?.id===r.id||!t.rail&&n.rightGroups.has(r.id))return!1;if(r.collapsed){let t=n.columns.get(r.id),i=t=>t.kind===`group`?t.id!==r.id&&!t.collapsed&&Ge(e,t):t.kind===`split`&&t.children.some(i);return!!t&&t.children.some(i)}return!0}for(let e of r.children)if(i(e))return!0;return!1}function Ze(e,t){if(e===t)return!0;if(e.kind!==t.kind||e.id!==t.id)return!1;if(e.kind===`group`){let n=t;return e.size===n.size&&!!e.collapsed==!!n.collapsed&&G(e.views,n.views)}if(e.kind===`split`){let n=t;if(e.dir!==n.dir||e.size!==n.size||e.children.length!==n.children.length)return!1;for(let t=0;t<e.children.length;t++)if(!Ze(e.children[t],n.children[t]))return!1}return!0}function Qe(e,t){if(e===t)return!0;if(e.kind!==t.kind||e.id!==t.id)return!1;if(e.kind!==`split`)return!0;let n=t;if(e.dir!==n.dir||e.children.length!==n.children.length)return!1;for(let t=0;t<e.children.length;t++)if(!Qe(e.children[t],n.children[t]))return!1;return!0}function $e(e,t,n,r,i){let a=e=>r(e)&&!(e.kind===`group`&&e.collapsed)&&!i(e),o=t.children.findIndex(t=>Je(e,t,n)&&!i(t));return o<0&&(o=t.children.findIndex(e=>e.size===void 0&&a(e))),o<0&&(o=t.children.findIndex(a)),Math.max(0,o)}function et(e,t,n,r){let{groups:i,used:a,owner:o,bodies:s}=r,c=j(`div`,{class:H.node,"data-node":t.id});if(r.nodes.set(t.id,c),r.region&&(t.kind===`group`||t.kind===`content`)&&c.setAttribute(`data-pane`,t.id),t.kind===`main`||t.kind===`content`)return t.kind===r.leaf&&c.append(r.leafEl),c;if(t.kind===`group`){a.add(t.id);let n=i.get(t.id);if(!n){let a=o.child();n={el:h(a,()=>r.region?j(rt,{shell:e,id:t.id,bodies:s}):j(nt,{shell:e,id:t.id,bodies:s})),scope:a},i.set(t.id,n)}c.append(n.el)}else{let n=j(`div`,{class:H.split,"data-dir":t.dir});for(let i of t.children)n.append(et(e,i,t.dir,r));c.append(n)}return n&&c.append(j(tt,{shell:e,id:t.id,dir:n,wrap:c,min:r.region?64:180})),c}function tt(e){let{shell:n,id:r,dir:i}=e,a=()=>e.wrap.dataset.at===`start`?-1:1,o=()=>{let t=e.wrap.getBoundingClientRect();return i===`row`?t.width:t.height},s=j(`div`,{class:H.splitter,"data-dir":i,role:`separator`,tabIndex:0,"aria-orientation":i===`row`?`vertical`:`horizontal`,"aria-label":n.labels.resize,"aria-valuemin":String(e.min),onKeyDown:e=>{let t=e.shiftKey?64:16,s=(i===`row`?[`ArrowLeft`,`ArrowRight`]:[`ArrowUp`,`ArrowDown`]).indexOf(e.key);s<0||(e.preventDefault(),n.resize(r,o()+(s===0?-1:1)*t*a()))}}),c=w(0);b([c],()=>{c.value>0&&n.resize(r,c.value)}),d(s,`dblclick`,()=>{let t=e.wrap.style.getPropertyValue(`--msui-shell-size`),a=Ae(e.wrap,i===`row`?`width`:`height`,e.min,n=>e.wrap.style.setProperty(`--msui-shell-size`,n===void 0?t:`${n}px`));n.fit(r,a===void 0||i!==`row`?a:Math.max(a,340))});let l=t(n.layout,e=>{let t=we(e,r);return t?.kind===`group`||t?.kind===`split`?t.size:void 0});b([l],()=>k(s,`aria-valuenow`,l.value!==void 0&&String(l.value)));let f=[],p=t=>{for(let e of f)e.removeAttribute(`data-linked`);if(f=[],!t)return;let i=e.wrap.closest(`.${H.tree}`);for(let e of be(n.layout.value,r)){let t=i?.querySelector(`[data-node="${e}"] > [role="separator"]`);t&&(t.setAttribute(`data-linked`,``),f.push(t))}},m=!1,h=!1,g=!1,_=()=>p(m||h||g);return d(s,`pointerenter`,()=>{m=!0,_()}),d(s,`pointerleave`,()=>{m=!1,_()}),d(s,`focus`,()=>{h=!0,_()}),d(s,`blur`,()=>{h=!1,_()}),x(()=>p(!1)),u(s,{start:e=>(e.preventDefault(),g=!0,_(),s.setAttribute(`data-dragging`,``),{from:i===`row`?e.clientX:e.clientY,size:o(),sign:a()}),move:(e,t)=>c.offer(t.size+((i===`row`?e.clientX:e.clientY)-t.from)*t.sign),end:()=>{s.removeAttribute(`data-dragging`),g=!1,_()}}),s}function nt(e){let{shell:n,id:r,bodies:i}=e,a=Y(n,e=>R(e,r)?.group),o=t(n.layout,e=>F(e)?.id===r),c=t([a,o,n.absent,n.views,n.hiddenViews],(e,t)=>({active:J(n,e),rail:t,views:q(n,e)}),(e,t)=>e.active===t.active&&e.rail===t.rail&&G(e.views,t.views)),l=t(c,e=>`${e.active}|${e.rail}|${e.views.join(`,`)}`),u=t(a,e=>!e?.collapsed);return j(`div`,{class:H.group,"data-group":r,"data-tip-edge":``,"data-msui-region":``,children:j(s,{when:l,children:()=>{let e=c.value;if(!e.active)return null;let t=e.active,a=!e.rail&&e.views.length>1?j(Z,{shell:n,views:e.views,active:t,menu:e=>B(n,e)}):void 0,o;return j(K,{shell:n,bodies:i,ref:t,placement:`docked`,head:e.rail?`rail`:`header`,tabs:a,open:u,headerRef:e=>o=e,onClose:()=>{if(n.view(t)?.onDemand)return n.close(t);let e=F(n.layout.value);!e||e.id===r?n.collapse(r):n.closeGroup(r)},menu:()=>B(n,t,{anchorRect:()=>at(o,n,i.ui.main)})})}})})}function rt(e){let{shell:n,id:r,bodies:i}=e,a=X(n,Y(n,e=>R(e,r)?.group)),o=t(a,e=>`${e.active}|${e.views.join(`,`)}`);return j(`div`,{class:H.group,"data-group":r,"data-tip-edge":``,"data-msui-region":``,children:j(s,{when:o,children:()=>{let e=a.value;if(!e.active)return null;let t=e.active,o=n.view(t),s=e.views.length>1?j(Z,{shell:n,views:e.views,active:t,menu:e=>V(n,e)}):void 0,c;return j(K,{shell:n,bodies:i,ref:t,placement:`stage`,head:o?.canvas&&!s?`none`:`header`,tabs:s,headerRef:e=>c=e,onClose:()=>{for(let e of R(n.layout.value,r)?.group.views??[])n.close(e)},menu:()=>V(n,t,{anchorRect:()=>at(c,n,i.ui.main)})})}})})}function it(e){let{shell:n,bodies:r}=e,i=X(n,Y(n,e=>I(e).top)),a=t(i,e=>`${e.active}|${e.views.join(`,`)}`);return j(`div`,{class:H.topOverlay,"data-group":`top`,"data-msui-region":``,children:j(s,{when:a,children:()=>{let e=i.value;if(!e.active)return null;let t=e.views.length>1?j(Z,{shell:n,views:e.views,active:e.active,menu:e=>V(n,e)}):void 0;return j(K,{shell:n,bodies:r,ref:e.active,placement:`top`,head:t?`header`:`none`,tabs:t,onClose:()=>n.close(e.active),menu:()=>V(n,e.active)})}})})}function at(e,t,n){if(!e)return;let r=n.getBoundingClientRect(),i=e.getBoundingClientRect(),a=t.area.value;return{x:Math.min(i.left-r.left,a.width),y:Math.max(0,i.top-r.top),width:i.width,height:i.height}}function Y(e,n){return t(e.layout,n,Ue)}function X(e,n){return t([n,e.absent,e.views,e.hiddenViews],t=>({active:J(e,t),views:q(e,t)}),(e,t)=>e.active===t.active&&G(e.views,t.views))}function Z(e){let{shell:t}=e,n=j(`div`,{class:H.tabs,role:`tablist`,children:e.views.map(n=>{let r=t.view(n);return M(`button`,{type:`button`,role:`tab`,class:H.tab,"aria-selected":String(n===e.active),tabIndex:n===e.active?0:-1,onClick:()=>t.select(n),onContextMenu:t=>{t.preventDefault(),P(Q(t.currentTarget),{x:t.clientX,y:t.clientY},e.menu(n))},onKeyDown:t=>{if(t.key===`F10`&&t.shiftKey||t.key===`ContextMenu`){t.preventDefault();let r=t.currentTarget.getBoundingClientRect();P(Q(t.currentTarget),{x:r.left,y:r.bottom},e.menu(n))}},children:[j(A,{name:r.icon}),r.heading&&typeof r.heading==`string`?r.heading:t.paneTitle(n)]})})});return ne(n,{items:`[role="tab"]`,axis:`horizontal`,preferred:e=>e.find(e=>e.ariaSelected===`true`)}),n}function Q(e){return e.closest(`.msui-root`)??e.ownerDocument.body}function ot(e){let{shell:n}=e,i=n.labels,a=new r(0),u=Y(n,F),d=t([u,n.absent,n.views,n.railItems,n.hiddenViews],(e,t,r,i)=>Le(q(n,e).map(e=>({ref:e,def:n.view(e)})),i.filter(e=>!t.has(`item:${e.id}`))),Ve),f=new WeakMap,p=0,m=e=>{let t=e.view?.def??e.item,n=f.get(t);return n===void 0&&f.set(t,n=++p),`${e.id}|${n}`},h=t([d,a],(e,t)=>Re(e,t),(e,t)=>e.step===t.step&&e.hidden.size===t.hidden.size&&[...e.hidden].every(e=>t.hidden.has(e))),g=t([u,n.absent,n.views,n.hiddenViews],e=>e&&!e.collapsed?J(n,e):void 0),_=j(`nav`,{class:H.rail,"aria-label":i.rail,"data-msui-region":``});l(_,()=>{let e=Math.round(_.clientHeight);e!==a.value&&a.set(e)}),ne(_,{items:`[data-rail-button]`,axis:`vertical`,attributes:[`aria-selected`]});let v=e=>t=>t.filter(t=>t.section===e),y=(e,t)=>{if(e.run)return e.run(t);e.menu&&(t.setAttribute(`aria-expanded`,`true`),ue(Q(_),t,e.menu(),`left`,()=>t.setAttribute(`aria-expanded`,`false`)))},x=e=>{if(e.view){let{ref:t,def:r}=e.view,i=j(`button`,{type:`button`,role:`tab`,class:H.railButton,"data-rail-button":``,"data-tip-side":`left`,"aria-label":r.title,"data-tip":r.title,onClick:()=>n.select(t),onContextMenu:e=>{e.preventDefault(),P(Q(_),{x:e.clientX,y:e.clientY},Oe(n,t))},onKeyDown:e=>{if(e.key===`F10`&&e.shiftKey||e.key===`ContextMenu`){e.preventDefault();let r=e.currentTarget.getBoundingClientRect();P(Q(_),{x:r.left,y:r.bottom},Oe(n,t))}},children:j(A,{name:r.icon})});return b([g,h],()=>{k(i,`aria-selected`,String(g.value===t)),k(i,`hidden`,h.value.hidden.has(e.id))}),i}let t=e.item,r=M(`button`,{type:`button`,class:H.railButton,"data-rail-button":``,"data-tip-side":`left`,"data-captioned":t.caption?``:void 0,"aria-label":t.title,"data-tip":t.title,"aria-haspopup":t.menu&&!t.run?`menu`:void 0,onClick:e=>y(t,e.currentTarget),children:[j(A,{name:t.icon}),t.caption?j(`span`,{class:H.railCaption,children:t.caption}):null]});return b([h],()=>k(r,`hidden`,h.value.hidden.has(e.id))),t.pressed&&b([t.pressed],()=>k(r,`aria-pressed`,String(!!t.pressed.value))),r},S=(e,r=!1)=>{let i=t(d,v(e),Ve),a=t([i,h],(e,t)=>e.some(e=>!t.hidden.has(e.id)));return j(s,{when:a,children:()=>j(`div`,{class:H.railSection,role:r?`tablist`:`group`,"data-rail-section":e,"aria-orientation":r?`vertical`:void 0,"aria-label":r?n.labels.railViews:n.labels.railTools,children:j(o,{each:i,by:m,children:e=>x(e)})})})},C=t(d,e=>[...new Set(e.filter(e=>e.section.startsWith(`group:`)).map(e=>e.section))]),w,T=t([d,h],(e,t)=>e.filter(e=>t.hidden.has(e.id)));return _.append(M(c,{children:[S(`head`,!0),S(`strip`,!0),j(o,{each:C,by:e=>e,children:e=>S(e)}),M(`div`,{class:H.railFoot,children:[j(s,{when:t(T,e=>e.length>0),children:()=>j(`div`,{class:H.railSection,children:j(`button`,{type:`button`,class:H.railButton,"data-rail-button":``,"data-tip-side":`left`,"aria-label":i.more,"data-tip":i.more,"aria-haspopup":`menu`,ref:e=>w=e,onClick:()=>{ue(Q(_),w,T.value.map(e=>({id:e.id,label:e.view?e.view.def.title:e.item.title,icon:e.view?e.view.def.icon:e.item.icon,run:()=>e.view?n.select(e.view.ref):y(e.item,w)})))},children:j(A,{name:`ellipsis`})})})}),S(`foot`,!0),S(`tools`),e.hideable?j(`div`,{class:H.railSection,children:j(`button`,{type:`button`,class:H.railButton,"data-rail-button":``,"data-tip-side":`left`,"aria-label":i.hideViews,"data-tip":i.hideViews,onClick:()=>n.toggleRail(!1),children:j(A,{name:`chevrons-right`})})}):null,S(`corner`)]})]})),_}function st(e){let{shell:n}=e,r=t([n.railShown,n.expanded],(e,t)=>!e&&!t);return j(s,{when:r,children:()=>j(`div`,{class:H.railToggle,children:j(oe,{variant:`ghost`,icon:j(A,{name:e.icon}),title:n.labels.showViews,onClick:()=>n.toggleRail(!0)})})})}function ct(e){let{shell:n}=e,r=t(n.layout,e=>e.windows.map(e=>e.group.id).sort(),(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n])),i=!1;queueMicrotask(()=>i=!0);let a=t([n.expanded,n.maximized,n.layout],(e,t,n)=>e||!!t&&!!z(n,t)?.window);return j(`div`,{class:H.windows,ref:e=>b([a],()=>k(e,`inert`,a.value)),children:j(o,{each:r,by:e=>e,children:t=>j(lt,{shell:n,bodies:e.bodies,id:t,enter:i})})})}function lt(e){let{shell:i,id:a}=e,o=t(i.layout,e=>e.windows.find(e=>e.group.id===a),(e,t)=>e===t||!!e&&!!t&&e.z===t.z&&e.rect.x===t.rect.x&&e.rect.y===t.rect.y&&e.rect.width===t.rect.width&&e.rect.height===t.rect.height),l=t([X(i,Y(i,e=>R(e,a)?.group)),i.maximized],(e,t)=>{let n=!!e.active&&e.active===t;return{active:n?void 0:e.active,views:e.views,key:`${e.active}|${e.views.join(`,`)}|${n}`}}),f=t(l,e=>e.key),m=t([i.expanded,i.maximized,i.layout],(e,t,n)=>!e&&!(t&&z(n,t)?.window)),h=new r(void 0),g=w(void 0);b([g],()=>{g.value&&i.setWindowRect(a,g.value)});let _=j(`div`,{class:H.window,role:`dialog`,"aria-modal":`false`,"data-window":a,"data-tip-edge":``,"data-msui-region":``,"data-enter":e.enter?``:void 0});b([o,h],()=>{let e=o.value;e&&(_.style.left=`${e.rect.x}px`,_.style.top=`${e.rect.y}px`,_.style.width=`${e.rect.width}px`,_.style.height=`${e.rect.height}px`,_.style.zIndex=String(e.z),k(_,`data-adjusting`,h.value??!1))});let v;b([f],()=>{let e=l.value.active;if(k(_,`hidden`,!e),v?.(),v=void 0,!e)return k(_,`aria-label`,i.labels.window);let t=i.paneTitle(e);k(_,`aria-label`,t.value),v=n(t,()=>k(_,`aria-label`,t.value))}),x(()=>v?.()),d(_,`pointerdown`,()=>i.raise(a),{capture:!0});let y=()=>{let e=l.value.active;e&&i.setActivePane(e)};d(_,`pointerdown`,y,{capture:!0}),d(_,`focusin`,y),d(_,`focusin`,()=>i.raise(a)),ut(i,_,()=>l.value.active);let S=()=>{for(let e of R(i.layout.value,a)?.group.views??[])i.close(e)};N({layer:()=>_,close:e=>{e===`escape`&&(h.value?h.set(void 0):S())},outside:!1,ownsKey:()=>!1,refocus:()=>e.bodies.ui.main}),d(_,`keydown`,e=>{let t=h.value,n=o.value;if(!t||!n)return;if(e.key===`Enter`){e.preventDefault(),h.set(void 0);return}let r=e.shiftKey?16:4,s={ArrowLeft:[-r,0],ArrowRight:[r,0],ArrowUp:[0,-r],ArrowDown:[0,r]}[e.key];if(!s)return;e.preventDefault();let c=n.rect;i.setWindowRect(a,t===`move`?{...c,x:c.x+s[0],y:c.y+s[1]}:{...c,width:c.width+s[0],height:c.height+s[1]})});let C=(e,t,n)=>({...e.r,width:n===`bottom`?e.r.width:e.r.width+t.clientX-e.x,height:n===`right`?e.r.height:e.r.height+t.clientY-e.y}),T=e=>{let t=j(`div`,{class:H.grip,"data-edge":e,"aria-hidden":`true`});return u(t,{start:e=>{let t=o.value;if(t)return e.preventDefault(),{x:e.clientX,y:e.clientY,r:t.rect}},move:(t,n)=>g.offer(C(n,t,e)),end:(t,n,r)=>{n===`up`&&r&&g.offer(C(t,r,e))}}),t};return _.append(M(c,{children:[j(s,{when:f,children:()=>{let t=l.value;if(!t.active)return null;let n=t.active,r,s=j(K,{shell:i,bodies:e.bodies,ref:n,placement:`window`,tabs:t.views.length>1?j(Z,{shell:i,views:t.views,active:n,menu:e=>B(i,e)}):void 0,headerRef:e=>r=e,onClose:S,menu:()=>B(i,n,{adjust:e=>{h.set(e),_.focus()},resetPosition:()=>{let e=i.view(n),t=i.area.value,r=e?.size??Ce;i.setWindowRect(a,{x:Math.max(0,(t.width-r.width)/2),y:Math.max(0,(t.height-r.height)/2),...r})}})});return u(r,{start:e=>{if(e.target.closest(`button, [role="tab"], input`))return;let t=o.value;if(t)return e.preventDefault(),{x:e.clientX,y:e.clientY,r:t.rect}},move:(e,t)=>g.offer({...t.r,x:t.r.x+e.clientX-t.x,y:t.r.y+e.clientY-t.y}),end:(e,t,n)=>{t===`up`&&n&&g.offer({...e.r,x:e.r.x+n.clientX-e.x,y:e.r.y+n.clientY-e.y})}}),p(m,()=>s)}}),T(`right`),T(`bottom`),T(`corner`)]})),_.tabIndex=-1,_}function ut(e,t,n){d(t,`pointerover`,()=>e.setPaneHovered(n())),d(t,`pointerleave`,()=>e.setPaneHovered(void 0)),d(t,`focusin`,()=>e.setPaneFocused(n())),d(t,`focusout`,n=>{t.contains(n.relatedTarget)||e.setPaneFocused(void 0)})}function dt(e){let{shell:n,bodies:r}=e,i=t([n.maximized,n.layout],(e,t)=>e&&z(t,e)?.window?e:void 0);return j(s,{when:i,children:e=>j(`div`,{class:H.maximizedPane,"data-maximized-pane":e,ref:t=>ut(n,t,()=>e),children:j(K,{shell:n,bodies:r,ref:e,placement:`stage`,head:n.view(e)?.canvas?`none`:`header`,onClose:()=>n.maximize(void 0)})})})}function ft(e){let{shell:n}=e,r=n.card;return e.into.append(j(s,{when:r,reveal:`side`,children:r=>{let i,a=O(()=>r.anchor);x(()=>a(i)),N({layer:()=>i,anchor:r.anchor,close:()=>n.close(r.ref),outside:!r.def.persistent});let o=t(n.views,()=>n.backTarget(r)?.ref),s=r.back&&{target:o,go:()=>n.back()};i=j(`div`,{class:H.card,"data-card":r.ref,"data-tip-edge":``,"data-msui-region":``,children:j(K,{shell:n,bodies:e.bodies,ref:r.ref,placement:`card`,onClose:()=>n.close(r.ref),back:s})}),Ne(i,n,r.def,e.column);let c=v(r.anchor);return queueMicrotask(()=>{i.isConnected&&!i.contains(_()??null)&&We(i,c)}),i}})),null}function pt(e){let{shell:n}=e;return j(s,{when:t(n.page,e=>e),reveal:`fade`,children:t=>{let r,i=O(()=>t.anchor);return x(()=>i(r)),N({layer:()=>r,close:()=>n.close(t.ref),outside:!1,ownsKey:()=>!0}),r=j(`div`,{class:H.page,role:`region`,"aria-label":t.def.title,tabIndex:-1,children:j(K,{shell:n,bodies:e.bodies,ref:t.ref,placement:`page`,onClose:()=>n.close(t.ref)})}),queueMicrotask(()=>r.isConnected&&r.focus({preventScroll:!0})),r}})}function mt(e){let{shell:t}=e;return j(s,{when:t.modal,reveal:`fade`,children:n=>{let r,i=O(()=>n.anchor);x(()=>i(r)),N({layer:()=>r,close:()=>t.close(n.ref),outside:!1,ownsKey:()=>!0});let a=j(`div`,{class:H.scrim,children:j(`div`,{class:H.modal,role:`dialog`,"aria-modal":`true`,"aria-label":n.def.title,ref:e=>r=e,onKeyDown:e=>te(e,r),children:j(K,{shell:t,bodies:e.bodies,ref:n.ref,placement:`modal`,onClose:()=>t.close(n.ref)})})});return queueMicrotask(()=>r.isConnected&&We(r,!0)),a}})}function ht(e){let n=t(e.busy,e=>!!e),r=t(e.busy,e=>!!e?.cancel);return j(s,{when:n,reveal:`fade`,children:()=>{let n,i=O();x(()=>i(n)),queueMicrotask(()=>n?.isConnected&&(S(n)[0]??n).focus({preventScroll:!0}));let a=j(`span`,{}),o=j(`div`,{class:H.progress,role:`progressbar`,"aria-label":t(e.busy,e=>e?.label??``),"data-indeterminate":t(e.busy,e=>e?.progress===void 0),children:a});b([e.busy],()=>{let t=e.busy.value?.progress;a.style.width=t===void 0?``:`${Math.round(Math.max(0,Math.min(1,t))*100)}%`,k(o,`aria-valuenow`,t!==void 0&&String(Math.round(Math.max(0,Math.min(1,t))*100)))});let c=j(`div`,{class:H.busyPlace,"data-busy-place":``,children:M(`div`,{class:H.busyCard,tabIndex:-1,ref:e=>n=e,children:[M(`div`,{class:H.busyRow,children:[j(`span`,{style:`flex: 1`,children:t(e.busy,e=>e?.label??``)}),j(s,{when:r,children:()=>j(oe,{size:`sm`,onClick:()=>e.busy.value?.cancel?.(),children:e.cancel})})]}),o]})}),u=()=>{let t=c.parentElement?.getBoundingClientRect(),n=e.over.getBoundingClientRect();if(!t||n.width<=0||n.height<=0){c.style.inset=``;return}let r=n.top-t.top,i=n.left-t.left;c.style.inset=`${r}px ${t.width-i-n.width}px ${t.height-r-n.height}px ${i}px`},d=j(`div`,{class:H.busy,role:`alertdialog`,"aria-modal":`true`,"aria-label":t(e.busy,e=>e?.label??``),onKeyDown:e=>te(e,n),children:c});return queueMicrotask(()=>c.isConnected&&u()),l(e.over,u)?.observe(d),d}})}function gt(e){let t=new r(!1),n=0,i=f,a=()=>o.parentElement??o,o=j(`span`,{hidden:!0});queueMicrotask(()=>{let e=a();e.addEventListener(`dragenter`,l),e.addEventListener(`dragover`,u),e.addEventListener(`dragleave`,d),e.addEventListener(`drop`,p)});let l=e=>{i(e)&&(n++,t.set(!0))},u=e=>{i(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`))},d=()=>{n=Math.max(0,n-1),n===0&&t.set(!1)},p=r=>{if(!i(r)||(n=0,t.set(!1),r.defaultPrevented))return;r.preventDefault();let a=[...r.dataTransfer?.files??[]];a.length&&e.onDrop(a)};return x(()=>{let e=a();e.removeEventListener(`dragenter`,l),e.removeEventListener(`dragover`,u),e.removeEventListener(`dragleave`,d),e.removeEventListener(`drop`,p)}),M(c,{children:[o,j(s,{when:t,children:()=>j(`div`,{class:H.drop,children:M(`div`,{class:H.dropText,children:[j(`span`,{children:e.label}),e.formats?j(`span`,{class:H.dropFormats,children:e.formats}):null]})})})]})}function _t(e){let{shell:n}=e,i=e=>{let t=L(e);return t.docked.filter(e=>!t.regionGroups.has(e.id))},a=t([n.layout,n.absent,n.views],e=>i(e).flatMap(e=>q(n,e))),c=t(n.layout,e=>{let t=ve(e).at(-1);return t?J(n,t.group):void 0}),l=t(n.layout,e=>i(e).map(e=>e.collapsed?``:J(n,e)??``).join(`|`)),u=new r(c.value??l.value.split(`|`).find(e=>e));g(c,e=>{e&&u.set(e)});let d=l.value.split(`|`);g(l,e=>{let t=e.split(`|`),n=t.find((e,t)=>e&&e!==d[t]);d=t,n&&u.set(n)});let f=t([n.layout,n.card,n.absent,n.views,u],(e,t,r,i,a)=>{if(t)return{ref:t.ref,kind:`card`};if(!a||!n.shows(a))return;let o=z(e,a);if(!(!o||!o.window&&xe(e,o.group.id)))return{ref:a,kind:o.window?`window`:`docked`}}),p=t(f,e=>e?`${e.kind}:${e.ref}`:``),m,h=t(a,e=>({buttons:e.filter(e=>n.view(e)?.compactBar),more:e.filter(e=>!n.view(e)?.compactBar)}));return M(`div`,{class:H.compact,children:[e.main,M(`div`,{class:H.sheet,"data-open":t(p,e=>String(!!e)),"data-tip-edge":``,hidden:t(n.railShown,e=>!e),children:[j(`div`,{class:H.sheetContent,hidden:t(p,e=>!e),children:j(s,{when:p,children:()=>{let t=f.value;return j(K,{shell:n,bodies:e.bodies,ref:t.ref,placement:`sheet`,onClose:t.kind===`card`?()=>n.close(t.ref):t.kind===`window`?()=>{u.set(void 0),n.close(t.ref)}:()=>u.set(void 0)})}})}),M(`div`,{class:H.sheetBar,children:[j(`div`,{class:H.sheetTabs,role:`tablist`,"aria-label":n.labels.compactBar,"data-msui-region":``,children:j(o,{each:t(h,e=>e.buttons),by:e=>e,children:e=>{let r=n.view(e);return M(`button`,{type:`button`,role:`tab`,class:H.sheetButton,"aria-selected":t(f,t=>String(t?.kind!==`card`&&t?.ref===e)),onClick:()=>{if(u.value===e&&f.value?.kind!==`card`)return u.set(void 0);n.show(Te(e),{key:De(e)}),u.set(e)},children:[j(A,{name:r.icon}),j(`span`,{children:r.title})]})}})}),j(s,{when:t(h,e=>e.more.length>0),children:()=>M(`button`,{type:`button`,class:H.sheetButton,"aria-haspopup":`menu`,ref:e=>m=e,onClick:()=>{let e=m.getBoundingClientRect();P(Q(m),{x:e.left,y:e.top},h.value.more.map(e=>{let t=n.view(e);return{id:e,label:t.title,icon:t.icon,run:()=>{n.show(Te(e),{key:De(e)}),u.set(e)}}}))},children:[j(A,{name:`ellipsis`}),j(`span`,{children:n.labels.more})]})})]})]})]})}function vt(e,t){let n=[...e.querySelectorAll(`[data-msui-region]`)].filter(t=>t.closest(`[data-msui-shell]`)===e&&!t.closest(`[hidden], [inert], [data-shown="false"]`)&&t.getClientRects().length>0);if(!n.length)return;let r=_(),i=-1;for(let e=0;e<n.length;e++)r&&n[e].contains(r)&&(i=e);let a=n[(i+t+n.length)%n.length],o=a.matches(`[data-msui-shell-main]`)?a:S(a)[0]??a;o===a&&a.tabIndex<0&&!a.hasAttribute(`tabindex`)&&(a.tabIndex=-1),o.focus({preventScroll:!0})}var $;function yt(){return(yt=e((()=>{i(),ae(),le(),ie(),_e(),ce(),Pe(),E(),Fe(),Se(),ze(),Ee(),he(),ke(),se(),$=class{#e=new Map;#t=new Map;constructor(e,n,r){this.shell=e,this.owner=n,this.ui=r,g(t([e.layout,e.views,e.card,e.page,e.modal],(e,t,n,r,i)=>({l:e,v:t,c:n?.ref,p:r?.ref,m:i?.ref}),(e,t)=>e.v===t.v&&e.c===t.c&&e.p===t.p&&e.m===t.m&&He(e.l,t.l)),()=>this.#i())}take(e,t,n){let r=this.shell.view(e);if(!r)return;this.#t.set(e,n);let i=this.#e.get(e);if(i&&i.def!==r&&(this.#r(e),i=void 0),!i){let t=this.owner.child(),a=pe(this.shell,e,()=>this.#t.get(e)??n);i={el:h(t,()=>me(r,a)),scope:t,owner:void 0,def:r},this.#e.set(e,i)}return i.owner=t,i.scope.setActive(!0),i.el}setActive(e,t,n){let r=this.#e.get(e);r&&r.owner===t&&r.scope.setActive(n)}release(e,t){let n=this.#e.get(e);n&&n.owner===t&&(n.owner=void 0,n.scope.setActive(!1),n.el.remove(),this.#n(e)&&this.#r(e))}#n(e){let t=this.#e.get(e);return t&&this.shell.view(e)!==t.def?!0:![this.shell.card.value,this.shell.page.value,this.shell.modal.value].some(t=>t?.ref===e)&&!z(this.shell.layout.value,e)}#r(e){let t=this.#e.get(e);t&&(t.scope.dispose(),t.el.remove(),this.#e.delete(e),this.#t.delete(e))}#i(){for(let[e,t]of[...this.#e])!t.owner&&this.#n(e)&&this.#r(e)}dispose(){for(let e of this.#e.values())e.scope.dispose();this.#e.clear()}}})))()}export{yt as n,Be as t};