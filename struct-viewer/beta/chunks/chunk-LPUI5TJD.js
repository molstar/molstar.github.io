import{a as C}from"./chunk-BTGZXB74.js";import{a as k}from"./chunk-ULCMDF2G.js";import{a as g}from"./chunk-UIOKEQEI.js";import{c as R}from"./chunk-TY5RA73X.js";import{b as c}from"./chunk-5QQVQ5ZU.js";import{e as S,g as x,ga as V,ja as a,ka as m,p as E,s as y}from"./chunk-FDD2WAGF.js";import{l as w}from"./chunk-NL5DRFJJ.js";var i={actions:"msui-shell-view-actions",body:"msui-shell-view-body",bodyContent:"msui-shell-view-bodyContent",bodyHost:"msui-shell-view-bodyHost",bodyWrap:"msui-shell-view-bodyWrap",empty:"msui-shell-view-empty",emptyAction:"msui-shell-view-emptyAction",emptyText:"msui-shell-view-emptyText",error:"msui-shell-view-error",fill:"msui-shell-view-fill",fillHost:"msui-shell-view-fillHost",footer:"msui-shell-view-footer",footerSlot:"msui-shell-view-footerSlot",frame:"msui-shell-view-frame",header:"msui-shell-view-header",headerButton:"msui-shell-view-headerButton",heading:"msui-shell-view-heading",host:"msui-shell-view-host",kind:"msui-shell-view-kind",more:"msui-shell-view-more",part:"msui-shell-view-part",pinned:"msui-shell-view-pinned",pinnedBody:"msui-shell-view-pinnedBody",pinnedHeader:"msui-shell-view-pinnedHeader",row:"msui-shell-view-row",rowContent:"msui-shell-view-rowContent",rowDescription:"msui-shell-view-rowDescription",rowLabel:"msui-shell-view-rowLabel",rowOptions:"msui-shell-view-rowOptions",rowText:"msui-shell-view-rowText",rowTrailing:"msui-shell-view-rowTrailing",stack:"msui-shell-view-stack",title:"msui-shell-view-title",toolbar:"msui-shell-view-toolbar"};V("shell/view.module.css",`@layer msui.components {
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
`);function L(e,n,l){let s=n.indexOf("#");return{shell:e,ref:n,key:s<0?void 0:n.slice(s+1),subject:e.subject(n),focus:e.focus(n),get placement(){return typeof l=="function"?l():l},close:()=>e.close(n),pane:e.panePort(n)}}function $(e,n){return m("div",{class:i.bodyWrap,"data-view-body":"",children:[e.fill?a("div",{class:i.fill,children:a(M,{renderer:e.render,ctx:n,class:i.fillHost})}):a(k,{class:i.body,contentClass:i.bodyContent,children:a(M,{renderer:e.render,ctx:n,class:i.bodyHost})}),a("div",{class:i.footerSlot,"data-view-footer":""})]})}function M(e){let l=S("ViewHost").child(),s=a("div",{class:e.class?`${i.host} ${e.class}`:i.host}),d=e.renderer.mount(s,e.ctx,l);return x(()=>{d(),l.dispose()}),s}function _(e){let{shell:n,ref:l,def:s}=e,d=L(n,l,e.placement),u=`${e.id??`${n.uid}-view-${z(l)}`}-title`,r=n.paneTitle(l),o=s.heading??r,h=e.placement==="docked"||e.placement==="sheet"||e.placement==="stage",p,f=(t,v)=>{let b=e.menu?.();if(!b?.length)return;let T=v??p,H=T.getBoundingClientRect();R(T.closest(".msui-root")??document.body,t??{x:H.left,y:H.bottom},b)};return m("section",{class:e.class?`${i.frame} ${e.class}`:i.frame,role:h?void 0:"none","aria-labelledby":h&&!e.tabs&&e.head!=="none"?u:void 0,"aria-label":h&&(e.tabs||e.head==="none")?r:void 0,"data-placement":e.placement,"data-msui-view":l,children:[m("header",{class:i.header,"data-head":e.head??"header",hidden:e.head==="none",ref:t=>e.headerRef?.(t),onContextMenu:t=>{!e.menu||t.target.closest('[role="tab"]')||(t.preventDefault(),f({x:t.clientX,y:t.clientY},t.currentTarget))},onKeyDown:t=>{!e.menu||!(t.key==="F10"&&t.shiftKey||t.key==="ContextMenu")||t.target.closest('[role="tab"]')||(t.preventDefault(),f(void 0,t.target))},children:[e.back?a(y,{when:e.back.target,children:t=>a(g,{variant:"ghost",size:"sm",icon:a(c,{name:"chevron-left"}),title:w(n.paneTitle(t),v=>n.labels.back(v)),class:i.headerButton,onClick:()=>e.back?.go()})}):null,e.tabs??a("h2",{class:i.title,id:u,title:r,"data-view":typeof o=="function"?"":void 0,"aria-label":typeof o=="function"?r:void 0,children:typeof o=="function"?o():o}),s.kind!==void 0&&!e.tabs?a("span",{class:i.kind,children:s.kind}):null,s.actions?a(M,{renderer:s.actions,ctx:d,class:i.actions}):null,e.menu&&e.menuButton?a("span",{class:i.headerButton,ref:t=>{p=t,t.firstElementChild?.setAttribute("aria-haspopup","menu")},children:a(g,{variant:"ghost",size:"sm",icon:a(c,{name:"ellipsis"}),title:w(r,t=>n.labels.layoutMenu(t)),onClick:f})}):null,e.onClose?a(g,{variant:"ghost",size:"sm",icon:a(c,{name:"x"}),title:w(r,t=>n.labels.close(t)),class:i.headerButton,onClick:()=>e.onClose?.()}):null]}),e.body??$(s,d)]})}function z(e){return e.replace(/[^A-Za-z0-9-]/g,n=>`_${n.codePointAt(0).toString(16)}_`)}function N(e){return m("div",{class:e.class?`${i.pinned} ${e.class}`:i.pinned,role:e.label?"group":void 0,"aria-label":e.label,"data-msui-pinned":"",children:[a("div",{class:i.pinnedHeader,"data-msui-pinned-header":"",children:e.header}),a(k,{class:i.pinnedBody,children:e.children})]})}function X(e){let n=()=>{let l=a(g,{variant:"ghost",size:"xs",title:e.label,icon:a(c,{name:"ellipsis"}),onClick:s=>{s.stopPropagation(),e.open(s.currentTarget)}});return l.setAttribute("aria-haspopup","menu"),l};return a("span",{class:i.more,"data-row-more":"",children:e.when?a(y,{when:e.when,children:n}):n()})}function Y(e){return a("div",{class:e.class?`${i.stack} ${e.class}`:i.stack,"data-gap":e.gap??"blocks",children:e.children})}function Z(e){return a("div",{class:e.class?`${i.toolbar} ${e.class}`:i.toolbar,role:"toolbar","aria-label":e.label,children:e.children})}function G(e){return m("div",{class:i.empty,children:[a("p",{class:i.emptyText,children:e.children}),e.action?a("div",{class:i.emptyAction,children:e.action}):null]})}function J(e){return{class:i.part,"data-view-part":e?"fill":"fit"}}function Q(e){return m("div",{class:i.error,role:"alert",children:[a(c,{name:"circle-alert"}),a("span",{children:e.children}),e.action??null]})}function U(e){let n=a("div",{class:i.footer,children:e.children});return queueMicrotask(()=>{let l=n.closest("[data-view-body]")?.querySelector(":scope > [data-view-footer]");l&&n.parentElement!==l&&l.append(n)}),x(()=>n.remove()),n}function P(e){let{icon:n,label:l,description:s,trailing:d,content:u,plain:r,size:o,level:h,class:p,...f}=e,t=r===!0,v=t?`msui-row msui-row-plain ${i.row}`:`msui-row ${i.row}`;return m("div",{...f,class:p?`${v} ${p}`:v,"data-tip-row":"","data-size":o==="md"?void 0:o,"data-plain":typeof r=="object"?w(r,b=>b?"":void 0):void 0,style:h?`--msui-level: ${h}`:void 0,children:[t?null:a("span",{class:"msui-slot",children:typeof n=="string"?a(c,{name:n}):n??null}),u!==void 0?a("span",{class:i.rowContent,"aria-label":l,children:u}):m("span",{class:i.rowText,children:[a("span",{class:i.rowLabel,"data-tip-part":"",children:l}),s!==void 0?a("span",{class:i.rowDescription,"data-tip-part":"",children:s}):null]}),d!==void 0?a("span",{class:i.rowTrailing,children:d}):null]})}function ee(e){let{label:n,description:l,on:s,onChange:d,trailing:u,...r}=e;return a(P,{...r,plain:!0,label:n,description:l,trailing:m(E,{children:[u??null,a("button",{type:"button",role:"switch",class:C.switch,"aria-label":n,"aria-checked":w(s,o=>String(o)),"data-row-state":"",onClick:()=>d(!s.value),children:a("span",{class:C.knob})})]})})}function ie(e){return a("div",{class:i.rowOptions,role:"group","aria-label":e.label,id:e.id,"data-row-options":"",children:e.children})}function ae(e){return a("h3",{class:i.heading,children:e.children})}export{L as a,$ as b,M as c,_ as d,N as e,X as f,Y as g,Z as h,G as i,J as j,Q as k,U as l,P as m,ee as n,ie as o,ae as p};
