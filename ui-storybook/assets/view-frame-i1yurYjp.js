import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{H as r,J as i,lt as a,n as o,r as s,s as c,ut as l}from"./registry-CwTs2_wf.js";import{n as u,t as d}from"./icon-BU2fdh5s.js";import{i as f,n as p}from"./button-DQVqugRL.js";import{n as m,r as h,t as g}from"./jsx-runtime-DeFC4CPr.js";import{n as _,t as v}from"./params-form.module.css-BnfMPFkj.js";import{n as y,t as b}from"./scroll-area-KdMmLTEB.js";import{i as x,n as S}from"./context-menu-WbOtJ6D6.js";var C;function w(){return(w=e((()=>{s(),C={actions:`msui-shell-view-actions`,body:`msui-shell-view-body`,bodyContent:`msui-shell-view-bodyContent`,bodyHost:`msui-shell-view-bodyHost`,bodyWrap:`msui-shell-view-bodyWrap`,empty:`msui-shell-view-empty`,emptyAction:`msui-shell-view-emptyAction`,emptyText:`msui-shell-view-emptyText`,error:`msui-shell-view-error`,fill:`msui-shell-view-fill`,fillHost:`msui-shell-view-fillHost`,footer:`msui-shell-view-footer`,footerSlot:`msui-shell-view-footerSlot`,frame:`msui-shell-view-frame`,header:`msui-shell-view-header`,headerButton:`msui-shell-view-headerButton`,heading:`msui-shell-view-heading`,host:`msui-shell-view-host`,kind:`msui-shell-view-kind`,more:`msui-shell-view-more`,part:`msui-shell-view-part`,pinned:`msui-shell-view-pinned`,pinnedBody:`msui-shell-view-pinnedBody`,pinnedHeader:`msui-shell-view-pinnedHeader`,row:`msui-shell-view-row`,rowContent:`msui-shell-view-rowContent`,rowDescription:`msui-shell-view-rowDescription`,rowLabel:`msui-shell-view-rowLabel`,rowOptions:`msui-shell-view-rowOptions`,rowText:`msui-shell-view-rowText`,rowTrailing:`msui-shell-view-rowTrailing`,stack:`msui-shell-view-stack`,title:`msui-shell-view-title`,toolbar:`msui-shell-view-toolbar`},o(`shell/view.module.css`,`@layer msui.components {
.msui-shell-view-frame {
  --msui-view-pad: 6px;
  --msui-scroll-edge: var(--msui-view-pad);
  width: 100%;
  min-width: 0;
  height: 100%;
  min-height: 0;
  color: var(--msui-text);
  font: var(--msui-text-sm) / var(--msui-leading-sm) var(--msui-font-sans);
  flex-direction: column;
  flex: auto;
  display: flex;
}

.msui-shell-view-header {
  align-items: center;
  gap: var(--msui-space-1);
  height: var(--msui-header);
  padding-inline: calc(var(--msui-view-pad) + var(--msui-inner));
  flex: none;
  min-width: 0;
  display: flex;
  container: msui-view-header / inline-size;

  &[data-head="rail"] {
    box-sizing: border-box;
    height: var(--msui-shell-head, var(--msui-header));
    padding-top: var(--msui-shell-head-inset, 0px);
  }
}

.msui-shell-view-pinned {
  flex-direction: column;
  flex: auto;
  min-width: 0;
  min-height: 0;
  display: flex;
}

.msui-shell-view-pinnedHeader {
  flex: none;
  min-width: 0;
}

.msui-shell-view-pinnedBody {
  flex: auto;
  min-height: 0;
}

.msui-shell-view-title {
  white-space: nowrap;
  min-width: 0;
  font-size: var(--msui-text-md);
  font-weight: var(--msui-weight-strong);
  line-height: var(--msui-leading-md);
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  flex: 1;
  margin: 0;
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;
}

.msui-shell-view-title[data-view] {
  align-items: center;
  animation: none;
  display: flex;
  overflow: visible;
  mask-image: none;
}

.msui-shell-view-kind {
  padding-inline: var(--msui-space-1);
  color: var(--msui-text-muted);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  white-space: nowrap;
  flex: none;
}

.msui-shell-view-actions {
  align-items: center;
  gap: var(--msui-space-1);
  flex: none;
  display: flex;
}

.msui-shell-view-headerButton {
  flex: none;
  display: inline-flex;
}

.msui-shell-view-bodyWrap {
  flex-direction: column;
  flex: auto;
  min-width: 0;
  min-height: 0;
  display: flex;
}

.msui-shell-view-body {
  flex: auto;
  min-height: 0;
}

.msui-shell-view-footerSlot {
  padding: var(--msui-space-1) var(--msui-view-pad);
  box-shadow: 0 -1px 0 var(--msui-shell-line, var(--msui-line));
  flex: none;

  &:empty {
    display: none;
  }
}

.msui-shell-view-part {
  flex-direction: column;
  flex: 0 auto;
  min-height: 0;
  display: flex;

  &[data-view-part="fill"] {
    flex: 1 1 0;
  }
}

.msui-shell-view-bodyContent {
  min-height: 100%;
  padding: var(--msui-space-1) var(--msui-view-pad) var(--msui-view-pad);
  flex-direction: column;
  display: flex;
}

.msui-shell-view-frame:has( > .msui-shell-view-header [role="tablist"]) .msui-shell-view-bodyContent {
  padding-top: var(--msui-space-2);
}

.msui-shell-view-bodyHost {
  gap: var(--msui-space-2);
  flex-direction: column;
  flex: 1 0 auto;
  min-width: 0;
  display: flex;
}

.msui-shell-view-fill {
  min-height: 0;
  padding: var(--msui-space-1) var(--msui-view-pad) var(--msui-view-pad);
  flex-direction: column;
  flex: auto;
  display: flex;

  &:has(.msui-shell-view-frame) {
    padding: 0;
  }
}

.msui-shell-view-fillHost {
  gap: var(--msui-space-2);
  flex-direction: column;
  flex: auto;
  min-height: 0;
  display: flex;
}

.msui-shell-view-host {
  min-width: 0;
}

.msui-shell-view-stack {
  gap: var(--msui-space-2);
  flex-direction: column;
  flex: 1 0 auto;
  min-width: 0;
  display: flex;

  &[data-gap="sections"] {
    gap: var(--msui-space-1);
  }

  & .msui-shell-view-stack {
    flex-grow: 0;
  }

  & > [data-strip] {
    padding-inline: var(--msui-inner);
  }

  & > :is(input, textarea) {
    margin-inline: var(--msui-inner);
  }
}

.msui-shell-view-toolbar {
  align-items: center;
  gap: var(--msui-space-1);
  min-height: var(--msui-row);
  padding-inline: var(--msui-inner);
  display: flex;

  &:has( > :is(input, textarea):first-child), &:has( > button:first-child:not([data-icon-only])) {
    padding-inline-start: 0;
  }

  & > button:not([data-icon-only]) > .msui-button-icon {
    inline-size: var(--msui-icon-slot);
    justify-content: center;
  }

  &:has( > :is(input, textarea):last-child) {
    padding-inline-end: 0;
  }

  & > :is(input, textarea) {
    flex: 1;
    min-width: 0;
  }

  &:has( > textarea) {
    align-items: end;
  }
}

.msui-shell-view-empty {
  gap: var(--msui-space-2);
  padding: var(--msui-space-2) var(--msui-inner);
  justify-items: start;
  display: grid;
}

.msui-shell-view-emptyText {
  color: var(--msui-text-muted);
  margin: 0;
}

.msui-shell-view-emptyAction {
  gap: var(--msui-space-1);
  display: flex;
}

.msui-shell-view-error {
  --msui-icon-size: var(--msui-icon-sm);
  align-items: center;
  gap: var(--msui-space-1);
  min-height: var(--msui-row);
  padding-inline: var(--msui-inner);
  color: var(--msui-danger);
  display: flex;

  & > span {
    overflow-wrap: anywhere;
    flex: 1;
    min-width: 0;
  }

  & > :not(span, svg) {
    flex: none;
  }
}

.msui-shell-view-footer, .msui-shell-view-row {
  min-width: 0;
}

.msui-shell-view-rowText {
  align-items: baseline;
  gap: var(--msui-space-1);
  white-space: nowrap;
  min-width: 0;
  display: flex;
  overflow: hidden;
}

.msui-shell-view-rowLabel, .msui-shell-view-rowDescription {
  min-width: 0;
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;
}

.msui-shell-view-rowLabel {
  flex: 0 auto;
}

.msui-shell-view-rowDescription {
  color: var(--msui-text-muted);
  flex: 1 1 0;
}

.msui-shell-view-row[data-plain] {
  grid-template-columns: minmax(0, 1fr) auto;

  & > .msui-slot {
    display: none;
  }
}

.msui-shell-view-row[data-size="lg"] {
  --msui-row-media-width: calc(16 * var(--msui-unit));
  --msui-row-media-height: calc(11 * var(--msui-unit));
  grid-template-columns: var(--msui-row-media-width) minmax(0, 1fr) auto;
  height: calc(2 * var(--msui-row));

  &.msui-row-plain {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  & > .msui-slot {
    width: var(--msui-row-media-width);
    height: var(--msui-row-media-height);
    border-radius: var(--msui-radius-sm);
    overflow: hidden;

    & > :is(img, canvas, video) {
      object-fit: cover;
      width: 100%;
      height: 100%;
      display: block;
    }

    & > [data-media-placeholder] {
      background: var(--msui-surface-sunken);
      width: 100%;
      height: 100%;
      color: var(--msui-text-muted);
      font-variant-numeric: tabular-nums;
      justify-content: center;
      align-items: center;
      display: flex;
    }
  }

  & .msui-shell-view-rowText {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }

  & .msui-shell-view-rowLabel, & .msui-shell-view-rowDescription {
    flex: none;
  }
}

.msui-shell-view-rowContent {
  align-items: center;
  min-width: 0;
  height: 100%;
  display: flex;
  overflow: hidden;
  container: msui-row-content / inline-size;

  & > * {
    flex: auto;
    min-width: 0;
    height: 100%;
    padding-inline: 0;
  }
}

.msui-shell-view-rowTrailing {
  align-items: center;
  gap: var(--msui-space-1);
  display: flex;
}

.msui-shell-view-row[role="treeitem"] .msui-shell-view-rowTrailing :is(button, [role="button"]):not([data-row-state], .msui-shell-view-rowTrailing :is([role="dialog"], [role="menu"]) *) {
  opacity: 0;
  transition: opacity var(--msui-motion-fast) var(--msui-ease);

  .msui-shell-view-row:is(:hover, :focus-within, [aria-selected="true"]) &, &[aria-expanded="true"], &:focus-visible {
    opacity: 1;
  }

  @media (hover: none), (pointer: coarse) {
    opacity: 1;
  }
}

.msui-shell-view-row:is([role="option"], [role="checkbox"], [role="menuitemcheckbox"], [role="button"], [tabindex]) {
  cursor: default;

  &:hover:not([aria-disabled="true"]) {
    background: var(--msui-control-hover);
  }
}

.msui-shell-view-row[aria-disabled="true"] {
  color: var(--msui-text-subtle);

  & .msui-shell-view-rowDescription {
    color: var(--msui-text-subtle);
  }
}

.msui-shell-view-row[aria-selected="true"], .msui-shell-view-row[aria-selected="true"]:hover {
  background: var(--msui-control-active);
}

.msui-shell-view-heading {
  padding: var(--msui-space-2) var(--msui-inner) 0;
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  font-weight: var(--msui-weight-strong);
  line-height: var(--msui-leading-xs);
  margin: 0;
}

@container msui-view-header (width < 240px) {
  .msui-shell-view-kind {
    display: none;
  }
}

.msui-shell-view-rowOptions {
  gap: var(--msui-space-1);
  min-width: 0;
  margin-block: var(--msui-space-1) var(--msui-space-2);
  margin-inline: var(--msui-form-indent) var(--msui-inner);
  padding-block: var(--msui-space-1);
  border-radius: var(--msui-radius-md);
  background: var(--msui-surface-sunken);
  display: grid;

  :where([data-variant="well"][data-open]) & {
    background: var(--msui-surface);
  }

  & > :where(.msui-params-params-form-form, .msui-params-params-form-group), & > :where(div:not([class])) > .msui-params-params-form-form {
    --msui-params-level: 1;
    --msui-params-label-cap: max(min(var(--msui-label), 40cqi), calc(3 * var(--msui-form-indent)));
    margin-inline: calc(-1 * var(--msui-form-indent)) calc(-1 * var(--msui-inner));
  }

  & > :where(.msui-params-params-form-group) > * {
    --msui-params-level: 1;
  }

  & [data-variant="concise"][data-open] > [role="region"] > :where(.msui-params-params-form-form, .msui-params-params-form-group), & [data-variant="concise"][data-open] > [role="region"] > :where(div:not([class])) > .msui-params-params-form-form {
    --msui-params-level: 2;
    --msui-params-label-cap: max(min(var(--msui-label), 40cqi), calc(4 * var(--msui-form-indent)));
    margin-inline: calc(-2 * var(--msui-form-indent)) calc(-1 * var(--msui-inner));
  }
}

@container (width < 220px) {
  .msui-shell-view-rowOptions :where(.msui-params-params-form-control) {
    margin-inline-end: var(--msui-inner);
  }
}

.msui-shell-view-more {
  min-width: max(var(--msui-control-height), var(--msui-touch-target, 0px));
  flex: none;
  justify-content: center;
  display: inline-flex;
}

.msui-shell-view-bodyContent .msui-shell-view-toolbar:first-child:has( > input) {
  z-index: 1;
  background: var(--msui-surface);
  position: sticky;
  top: 0;
}

.msui-shell-view-body:has(.msui-shell-view-bodyContent .msui-shell-view-toolbar:first-child > input:first-child) > * {
  animation-name: msui-fade-scroll-bottom;
  animation-range: calc(100% - 24px) 100%;
}
}
`)})))()}function T(e,t,n){let r=t.indexOf(`#`);return{shell:e,ref:t,key:r<0?void 0:t.slice(r+1),subject:e.subject(t),focus:e.focus(t),get placement(){return typeof n==`function`?n():n},close:()=>e.close(t),pane:e.panePort(t)}}function E(e,t){return h(`div`,{class:C.bodyWrap,"data-view-body":``,children:[e.fill?m(`div`,{class:C.fill,children:m(D,{renderer:e.render,ctx:t,class:C.fillHost})}):m(b,{class:C.body,contentClass:C.bodyContent,children:m(D,{renderer:e.render,ctx:t,class:C.bodyHost})}),m(`div`,{class:C.footerSlot,"data-view-footer":``})]})}function D(e){let t=l(`ViewHost`).child(),n=m(`div`,{class:e.class?`${C.host} ${e.class}`:C.host}),r=e.renderer.mount(n,e.ctx,t);return a(()=>{r(),t.dispose()}),n}function O(e){let{shell:n,ref:i,def:a}=e,o=T(n,i,e.placement),s=`${e.id??`${n.uid}-view-${k(i)}`}-title`,c=n.paneTitle(i),l=a.heading??c,u=e.placement===`docked`||e.placement===`sheet`||e.placement===`stage`,f,g=(t,n)=>{let r=e.menu?.();if(!r?.length)return;let i=n??f,a=i.getBoundingClientRect();x(i.closest(`.msui-root`)??document.body,t??{x:a.left,y:a.bottom},r)};return h(`section`,{class:e.class?`${C.frame} ${e.class}`:C.frame,role:u?void 0:`none`,"aria-labelledby":u&&!e.tabs&&e.head!==`none`?s:void 0,"aria-label":u&&(e.tabs||e.head===`none`)?c:void 0,"data-placement":e.placement,"data-msui-view":i,children:[h(`header`,{class:C.header,"data-head":e.head??`header`,hidden:e.head===`none`,ref:t=>e.headerRef?.(t),onContextMenu:t=>{e.menu&&!t.target.closest(`[role="tab"]`)&&(t.preventDefault(),g({x:t.clientX,y:t.clientY},t.currentTarget))},onKeyDown:t=>{e.menu&&(t.key===`F10`&&t.shiftKey||t.key===`ContextMenu`)&&(t.target.closest(`[role="tab"]`)||(t.preventDefault(),g(void 0,t.target)))},children:[e.back?m(r,{when:e.back.target,children:r=>m(p,{variant:`ghost`,size:`sm`,icon:m(d,{name:`chevron-left`}),title:t(n.paneTitle(r),e=>n.labels.back(e)),class:C.headerButton,onClick:()=>e.back?.go()})}):null,e.tabs??m(`h2`,{class:C.title,id:s,title:c,"data-view":typeof l==`function`?``:void 0,"aria-label":typeof l==`function`?c:void 0,children:typeof l==`function`?l():l}),a.kind!==void 0&&!e.tabs?m(`span`,{class:C.kind,children:a.kind}):null,a.actions?m(D,{renderer:a.actions,ctx:o,class:C.actions}):null,e.menu&&e.menuButton?m(`span`,{class:C.headerButton,ref:e=>{f=e,e.firstElementChild?.setAttribute(`aria-haspopup`,`menu`)},children:m(p,{variant:`ghost`,size:`sm`,icon:m(d,{name:`ellipsis`}),title:t(c,e=>n.labels.layoutMenu(e)),onClick:g})}):null,e.onClose?m(p,{variant:`ghost`,size:`sm`,icon:m(d,{name:`x`}),title:t(c,e=>n.labels.close(e)),class:C.headerButton,onClick:()=>e.onClose?.()}):null]}),e.body??E(a,o)]})}function k(e){return e.replace(/[^A-Za-z0-9-]/g,e=>`_${e.codePointAt(0).toString(16)}_`)}function A(e){return h(`div`,{class:e.class?`${C.pinned} ${e.class}`:C.pinned,role:e.label?`group`:void 0,"aria-label":e.label,"data-msui-pinned":``,children:[m(`div`,{class:C.pinnedHeader,"data-msui-pinned-header":``,children:e.header}),m(b,{class:C.pinnedBody,children:e.children})]})}function j(e){let t=()=>{let t=m(p,{variant:`ghost`,size:`xs`,title:e.label,icon:m(d,{name:`ellipsis`}),onClick:t=>{t.stopPropagation(),e.open(t.currentTarget)}});return t.setAttribute(`aria-haspopup`,`menu`),t};return m(`span`,{class:C.more,"data-row-more":``,children:e.when?m(r,{when:e.when,children:t}):t()})}function M(e){return m(`div`,{class:e.class?`${C.stack} ${e.class}`:C.stack,"data-gap":e.gap??`blocks`,children:e.children})}function N(e){return m(`div`,{class:e.class?`${C.toolbar} ${e.class}`:C.toolbar,role:`toolbar`,"aria-label":e.label,children:e.children})}function P(e){return h(`div`,{class:C.empty,children:[m(`p`,{class:C.emptyText,children:e.children}),e.action?m(`div`,{class:C.emptyAction,children:e.action}):null]})}function F(e){return{class:C.part,"data-view-part":e?`fill`:`fit`}}function I(e){return h(`div`,{class:C.error,role:`alert`,children:[m(d,{name:`circle-alert`}),m(`span`,{children:e.children}),e.action??null]})}function L(e){let t=m(`div`,{class:C.footer,children:e.children});return queueMicrotask(()=>{let e=t.closest(`[data-view-body]`)?.querySelector(`:scope > [data-view-footer]`);e&&t.parentElement!==e&&e.append(t)}),a(()=>t.remove()),t}function R(e){let{icon:n,label:r,description:i,trailing:a,content:o,plain:s,size:c,level:l,class:u,...f}=e,p=s===!0,g=p?`msui-row msui-row-plain ${C.row}`:`msui-row ${C.row}`;return h(`div`,{...f,class:u?`${g} ${u}`:g,"data-tip-row":``,"data-size":c===`md`?void 0:c,"data-plain":typeof s==`object`?t(s,e=>e?``:void 0):void 0,style:l?`--msui-level: ${l}`:void 0,children:[p?null:m(`span`,{class:`msui-slot`,children:typeof n==`string`?m(d,{name:n}):n??null}),o===void 0?h(`span`,{class:C.rowText,children:[m(`span`,{class:C.rowLabel,"data-tip-part":``,children:r}),i===void 0?null:m(`span`,{class:C.rowDescription,"data-tip-part":``,children:i})]}):m(`span`,{class:C.rowContent,"aria-label":r,children:o}),a===void 0?null:m(`span`,{class:C.rowTrailing,children:a})]})}function z(e){let{label:n,description:r,on:a,onChange:o,trailing:s,...c}=e;return m(R,{...c,plain:!0,label:n,description:r,trailing:h(i,{children:[s??null,m(`button`,{type:`button`,role:`switch`,class:v.switch,"aria-label":n,"aria-checked":t(a,e=>String(e)),"data-row-state":``,onClick:()=>o(!a.value),children:m(`span`,{class:v.knob})})]})})}function B(e){return m(`div`,{class:C.rowOptions,role:`group`,"aria-label":e.label,id:e.id,"data-row-options":``,children:e.children})}function V(e){return m(`h3`,{class:C.heading,children:e.children})}function H(){return(H=e((()=>{n(),f(),S(),u(),y(),c(),_(),w(),g()})))()}export{F as _,P as a,O as c,R as d,M as f,T as g,E as h,z as i,V as l,H as m,j as n,I as o,N as p,B as r,L as s,A as t,D as u};