import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,p as n}from"./model-BxDlfbum.js";import{n as r,t as i}from"./reactive-CC9dIcdU.js";import{c as a,d as o}from"./keys-CtsZbzPh.js";import{B as s,F as c,H as l,J as u,P as d,_ as f,ct as p,f as m,it as h,lt as g,n as _,p as v,r as y,s as b,y as x}from"./registry-CwTs2_wf.js";import{n as S}from"./writes-DYas6y14.js";import{n as C,r as w,t as T}from"./state-C4ROSwJx.js";import{n as E,t as D}from"./icon-BU2fdh5s.js";import{n as O,r as k,t as A}from"./jsx-runtime-DeFC4CPr.js";import{n as j,r as M}from"./dismiss-cUDMGVX5.js";import{a as N,t as P}from"./select-4A6YXplx.js";var F;function I(){return(I=e((()=>{y(),F={badge:`msui-toolbar-badge`,button:`msui-toolbar-button`,caption:`msui-toolbar-caption`,check:`msui-toolbar-check`,chevron:`msui-toolbar-chevron`,divider:`msui-toolbar-divider`,end:`msui-toolbar-end`,face:`msui-toolbar-face`,group:`msui-toolbar-group`,heading:`msui-toolbar-heading`,hint:`msui-toolbar-hint`,label:`msui-toolbar-label`,level:`msui-toolbar-level`,mark:`msui-toolbar-mark`,menu:`msui-toolbar-menu`,menuRoot:`msui-toolbar-menuRoot`,row:`msui-toolbar-row`,slot:`msui-toolbar-slot`,toolbar:`msui-toolbar-toolbar`},_(`components/toolbar/toolbar.module.css`,`@layer msui.components {
.msui-toolbar-toolbar {
  align-items: flex-start;
  gap: var(--msui-space-2);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  flex-direction: row;
  display: flex;

  &[data-orientation="vertical"] {
    flex-direction: column;
    align-items: stretch;
    width: max-content;
  }
}

.msui-toolbar-group {
  --msui-icon-size: var(--msui-icon);
  padding: var(--msui-surface-pad);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface);
  box-shadow: var(--msui-surface-edge);
  flex-direction: row;
  align-items: center;
  display: flex;

  [data-orientation="vertical"] > & {
    flex-direction: column;
    align-items: stretch;
  }

  [data-elevated] > & {
    background: var(--msui-surface-raised);
    box-shadow: inset 0 0 0 1px var(--msui-line),
      var(--msui-shadow-float);
  }

  &:not(:has( > .msui-toolbar-button:not([hidden]))) {
    display: none;
  }
}

.msui-toolbar-toolbar[data-grouping="separators"] {
  padding: var(--msui-surface-pad);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface);
  box-shadow: var(--msui-surface-edge);
  gap: 0;

  &[data-elevated] {
    background: var(--msui-surface-raised);
    box-shadow: inset 0 0 0 1px var(--msui-line),
      var(--msui-shadow-float);
  }

  & > .msui-toolbar-group {
    box-shadow: none;
    background: none;
    border-radius: 0;
    padding: 0;
  }

  & > .msui-toolbar-group:has( > .msui-toolbar-button:not([hidden])) ~ .msui-toolbar-group:before {
    content: "";
    width: 1px;
    height: var(--msui-icon);
    margin-inline: var(--msui-space-1);
    background: var(--msui-line-strong);
    flex: none;
    align-self: center;
  }

  &[data-orientation="vertical"] > .msui-toolbar-group:has( > .msui-toolbar-button:not([hidden])) ~ .msui-toolbar-group:before {
    width: var(--msui-icon);
    height: 1px;
    margin: var(--msui-space-1) 0;
  }
}

.msui-toolbar-button {
  justify-content: center;
  align-items: center;
  gap: var(--msui-space-1);
  min-width: var(--msui-header);
  height: var(--msui-header);
  border-radius: var(--msui-radius-md);
  color: var(--msui-text-muted);
  white-space: nowrap;
  transition: background var(--msui-motion-fast) var(--msui-ease),
    color var(--msui-motion-fast) var(--msui-ease);
  flex: none;
  padding: 0;
  display: inline-flex;
  position: relative;

  &:hover:not([aria-disabled="true"]), &[aria-expanded="true"] {
    background: var(--msui-control-hover);
    color: var(--msui-text);
  }

  &:active:not([aria-disabled="true"]) {
    background: var(--msui-control-active);
  }

  &[aria-pressed="true"] {
    background: var(--msui-control-active);
    box-shadow: inset 0 0 0 1px var(--msui-selected-edge);
    color: var(--msui-accent-strong);
  }

  &[aria-disabled="true"] {
    color: var(--msui-text-subtle);
    cursor: default;
    opacity: .4;
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }

  &[hidden] {
    display: none;
  }
}

[data-captions="beside"] .msui-toolbar-button[data-captioned] {
  padding-inline: var(--msui-space-2);
}

[data-captions="below"] .msui-toolbar-button[data-captioned] {
  height: calc(var(--msui-header) + var(--msui-space-2));
  padding: var(--msui-space-1);
  flex-direction: column;
  gap: 0;
}

.msui-toolbar-face {
  display: inline-flex;
}

.msui-toolbar-caption {
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  font-variant-numeric: tabular-nums;
}

.msui-toolbar-mark {
  right: var(--msui-space-1);
  bottom: var(--msui-space-1);
  border-top: var(--msui-space-1) solid transparent;
  border-right: var(--msui-space-1) solid currentColor;
  opacity: .5;
  position: absolute;

  &:before {
    content: "";
    right: calc(-1 * var(--msui-space-1));
    bottom: calc(-1 * var(--msui-space-1));
    width: var(--msui-space-3);
    height: var(--msui-space-3);
    position: absolute;
  }
}

.msui-toolbar-badge {
  --msui-icon-size: var(--msui-icon-sm);
  display: inline-flex;
  position: absolute;
  bottom: 2px;
  right: 2px;

  &:empty {
    display: none;
  }
}

.msui-toolbar-menuRoot, .msui-toolbar-level {
  display: grid;
}

.msui-toolbar-menu {
  --msui-icon-size: var(--msui-icon-sm);
  min-width: calc(40 * var(--msui-unit));
  max-height: calc(100vh - var(--msui-space-4));
  padding: var(--msui-space-1) var(--msui-surface-pad);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-raised);
  box-shadow: inset 0 0 0 1px var(--msui-line),
    var(--msui-shadow-overlay);
  color: var(--msui-text);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  display: grid;
  overflow-y: auto;
}

.msui-toolbar-row {
  grid-template-columns: var(--msui-icon-slot) 1fr auto;
  align-items: center;
  column-gap: var(--msui-icon-gap);
  height: var(--msui-row);
  padding-inline: var(--msui-inner);
  border-radius: var(--msui-radius-md);
  color: var(--msui-text-muted);
  text-align: left;
  white-space: nowrap;
  display: grid;

  [data-ends] > & {
    grid-template-columns: var(--msui-icon-slot) 1fr auto var(--msui-icon-sm);
  }

  &:hover:not([aria-disabled="true"]), &:focus-visible, &[aria-expanded="true"] {
    background: var(--msui-control-hover);
    color: var(--msui-text);
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }

  &[role="menuitemradio"][aria-checked="true"] {
    color: var(--msui-accent-strong);
  }

  &[aria-disabled="true"] {
    color: var(--msui-text-subtle);
    cursor: default;
  }
}

.msui-toolbar-slot {
  width: var(--msui-icon-slot);
  justify-content: center;
  align-items: center;
  display: inline-flex;
}

.msui-toolbar-label {
  white-space: nowrap;
}

.msui-toolbar-hint {
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
  padding-inline-start: var(--msui-space-2);

  &:empty {
    padding: 0;
  }
}

.msui-toolbar-end {
  justify-content: center;
  align-items: center;
  display: inline-flex;
}

.msui-toolbar-check {
  visibility: hidden;

  [aria-checked="true"] > .msui-toolbar-end > & {
    visibility: visible;
  }
}

.msui-toolbar-chevron {
  color: var(--msui-text-subtle);
}

.msui-toolbar-divider {
  height: 1px;
  margin: var(--msui-space-1) var(--msui-inner);
  background: var(--msui-line);
}

.msui-toolbar-heading {
  padding: var(--msui-space-2) var(--msui-inner) var(--msui-space-1) calc(var(--msui-inner) + var(--msui-indent));
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);

  &[data-first] {
    padding-top: var(--msui-space-1);
  }
}
}
`)})))()}function L(e,t,n){if(!e.run)return t;let r=`${e.id}:run`;for(let n of t)if(n.id===r||n.id===e.id)return t;let i=e.face?.value;return[{id:r,label:i?.title??e.title,icon:i?.icon??e.icon,group:`\0own`,...e.pressed?{pressed:e.pressed}:{},run:()=>e.run?.(n())},...t]}function R(e){let t=e.orientation??`horizontal`,n=e.menuSide??(t===`horizontal`?`below`:`right`),r=e.captions??(t===`horizontal`?`beside`:`below`),i=new K,a={menus:i,orientation:t,tipSide:n===`above`?`top`:n===`left`?`left`:`bottom`,items:new WeakMap,pointer:`mouse`},o=k(`div`,{class:e.class?`${F.toolbar} ${e.class}`:F.toolbar,role:`toolbar`,"aria-orientation":t,"aria-label":e[`aria-label`],"data-orientation":t,"data-captions":r,"data-grouping":e.grouping??`blocks`,"data-elevated":e.elevated?``:void 0,onPointerDown:e=>{a.pointer=e.pointerType||`mouse`},children:[O(s,{each:e.groups,by:e=>e.id,children:e=>O(`div`,{class:F.group,role:`group`,"aria-label":e.label,children:e.items.map(e=>O(B,{item:e,ctx:a}))})}),O(l,{when:i.open,children:e=>O(V,{open:e,menus:i,side:n})})]});return x(o,{items:`[data-toolbar-button]`,axis:t}),d(o,`pointerover`,e=>{if(e.pointerType!==`mouse`)return;let t=e.target;if(i.el?.contains(t))return i.keep();let n=t.closest?.(`[data-toolbar-button]`),r=n&&a.items.get(n);r?.menu&&n&&!z(r)&&i.show(r,n,!1)}),d(o,`pointerout`,e=>{let t=i.open.value;if(e.pointerType!==`mouse`||!t)return;let n=e.relatedTarget;n&&(i.el?.contains(n)||t.button.contains(n))||i.hasFocus()||i.hideSoon()}),p(e=>{e||i.hide()}),o}function z(e){let t=e.disabled;return!!(n(t)?t.value:t)}function B(e){let{item:t,ctx:r}=e,{menus:i}=r,a=t.menu!==void 0,o=t.face,s=t.pressed,l=n(t.disabled)?t.disabled:void 0,u=n(t.visible)?t.visible:void 0,d=a?i.shown.key(t):void 0,f=O(`span`,{class:F.face,children:o?null:O(D,{name:t.icon})}),p,m=!1,g=a&&t.run?c(()=>{m=!0,i.show(t,b,!1,r.pointer!==`mouse`)}):void 0,_=t.badge,v=_?O(`span`,{class:F.badge,"data-toolbar-mark":``,"data-toolbar-badge":``,"aria-hidden":`true`}):void 0,y,b=k(`button`,{type:`button`,class:F.button,tabIndex:-1,"data-toolbar-button":``,"data-own-press":``,"data-captioned":t.caption?``:void 0,"data-tip-side":r.tipSide,"aria-haspopup":a?`menu`:void 0,onPointerDown:g?e=>{m=!1,e.button===0&&!z(t)&&g.start(450)}:void 0,onPointerUp:g?()=>g.cancel():void 0,onPointerLeave:g?()=>g.cancel():void 0,onPointerCancel:g?()=>g.cancel():void 0,onClick:e=>{let n=r.pointer!==`mouse`;if(r.pointer=`mouse`,m){m=!1;return}if(z(t))return;let o=e.detail===0;if(a){let r=e.target.closest?.(`[data-toolbar-mark]`);if(r&&(!r.hasAttribute(`data-toolbar-badge`)||n||o||!t.run)){d.value&&!o?i.hide():i.show(t,b,o,n&&!!t.run);return}if(n&&!o){d.value?i.hide():i.show(t,b,!1,!!t.run);return}if(!t.run)return i.show(t,b,o)}i.hide(),t.run?.(b)},onKeyDown:a?e=>{(r.orientation===`horizontal`?e.key===`ArrowDown`||e.key===`ArrowUp`:e.key===`ArrowRight`||e.key===`ArrowLeft`)&&!z(t)&&(e.preventDefault(),i.show(t,b,!0))}:void 0,onFocusOut:a?e=>{let t=e.relatedTarget;d.value&&!(t&&i.el?.contains(t))&&i.hideSoon()}:void 0,children:[f,t.caption?O(`span`,{class:F.caption,"aria-hidden":`true`,children:t.caption}):null,v??(a?O(`span`,{class:F.mark,"data-toolbar-mark":``,"aria-hidden":`true`}):null)]});r.items.set(b,t);let x=()=>{let e=o?.value,r=e?e.title:t.title;e&&e.icon!==p&&(p=e.icon,f.replaceChildren(D({name:e.icon})));let i=l?l.value:t.disabled,c=typeof i==`string`&&i?i:void 0;if(S(b,`aria-label`,r),S(b,`data-tip`,c?`${r}: ${c}`:a&&!i?void 0:r),S(b,`aria-disabled`,i?`true`:void 0),S(b,`aria-description`,c),s&&S(b,`aria-pressed`,String(s.value)),d&&S(b,`aria-expanded`,String(d.value)),u?S(b,`hidden`,!u.value):t.visible===!1&&S(b,`hidden`,!0),v){let e=n(_)?_.value:_;e!==y&&(y=e,v.replaceChildren(...e?[D({name:e})]:[])),S(b,`data-badged`,!!e)}},C=[];return o&&C.push(o),s&&C.push(s),d&&C.push(d),l&&C.push(l),u&&C.push(u),n(_)&&C.push(_),C.length?h(C,x):x(),b}function V(e){let{open:t,menus:n}=e,{item:r,button:i}=t,a=T(r.menu,[]),o=()=>i,s=!1,c=e.side===`left`||e.side===`right`,u,d=O(`div`,{class:F.menuRoot,onFocusIn:()=>{s=!0,n.keep()},onFocusOut:e=>{let t=e.relatedTarget;t&&(d.contains(t)||i.contains(t))||n.hideSoon()},children:O(l,{when:a,children:e=>O(H,{rows:t.touch?L(r,e,o):e,label:r.face?.value.title??r.title,menus:n,back:c?()=>n.hide():void 0,ref:e=>{u=e,n.menu=e}})})});n.el=d;let f=O(P,{anchor:i,placement:e.side,gap:W,shift:c?0:G,children:d});return t.focus&&queueMicrotask(()=>u&&v(u)),j({layer:()=>d,anchor:i,tab:!0,close:()=>n.hide(),refocus:()=>i}),g(()=>{if(n.el===d&&(n.el=void 0),n.menu===u&&(n.menu=void 0),!s)return;let e=m();(!e||d.contains(e))&&i.focus({preventScroll:!0})}),f}function H(e){let{menus:n}=e,i=w(void 0,Object.is),a=new r(t(i,e=>e?.row)),o=new WeakMap,s,c=(e,t,n)=>{i.value?.row===e?n&&s&&v(s):i.set({row:e,el:t,focus:n})},p=()=>{i.value&&i.set(void 0)},h=(e,t,r)=>{if(!e.disabled){if(e.items)return c(e,t,r);n.hide(),e.run?.()}},g=()=>{let e=y.closest(`[popover]`)?.dataset.side;return e===`right`?`ArrowLeft`:e===`left`?`ArrowRight`:void 0},_=e.rows.some(e=>e.items||e.pressed),y=O(`div`,{class:F.menu,role:`menu`,"aria-label":e.label,"data-ends":_?``:void 0,onKeyDown:t=>{if(t.defaultPrevented)return;let n=m(),r=n&&o.get(n);t.key===`ArrowRight`&&r?.items&&!r.disabled?(t.preventDefault(),c(r,n,!0)):e.back&&t.key===g()?(t.preventDefault(),e.back()):f(t)},onClick:e=>{let t=e.target.closest?.(`[data-menu-row]`),n=t&&o.get(t);n&&t&&h(n,t,e.detail===0)},children:e.rows.map((e,t,n)=>{let r=t>0&&e.group!==n[t-1].group,i=U({row:e,open:e.items?a.key(e):void 0});return o.set(i,e),k(u,{children:[r&&!e.heading?O(`div`,{class:F.divider,role:`separator`}):null,e.heading&&(t===0||r)?O(`div`,{class:F.heading,role:`presentation`,"data-first":t===0?``:void 0,children:e.heading}):null,i]})})});return e.ref?.(y),d(y,`pointerover`,e=>{if(e.pointerType!==`mouse`)return;let t=e.target.closest?.(`[data-menu-row]`),n=t&&o.get(t);n&&t&&(n.items&&!n.disabled?c(n,t,!1):p())}),k(`div`,{class:F.level,children:[y,O(l,{when:i,children:e=>{let t=()=>{p(),e.el.focus({preventScroll:!0})},r=O(P,{anchor:e.el,placement:`right`,gap:W,shift:G,children:O(H,{rows:e.row.items??[],label:e.row.label,menus:n,back:t,ref:e=>{s=e}})});return j({layer:()=>r,anchor:e.el,outside:!1,tab:!0,close:e=>e===`tab`?n.hide():t(),refocus:e=>e===`tab`?n.open.value?.button:void 0}),e.focus&&queueMicrotask(()=>s&&v(s)),r}})]})}function U(e){let{row:t}=e,n=t.pressed,r=n?t.choice?`menuitemradio`:`menuitemcheckbox`:`menuitem`,i=typeof t.disabled==`string`&&t.disabled?t.disabled:void 0,a=k(`button`,{type:`button`,role:r,tabIndex:-1,class:F.row,"data-menu-row":``,"aria-haspopup":t.items?`menu`:void 0,"aria-disabled":t.disabled?`true`:void 0,"aria-description":i,"data-tip":i,children:[O(`span`,{class:F.slot,children:t.icon?O(D,{name:t.icon}):null}),O(`span`,{class:F.label,children:t.label}),O(`span`,{class:F.hint,children:t.keys?o(t.keys):t.hint??``}),t.items?O(`span`,{class:F.end,children:O(D,{name:`chevron-right`,class:F.chevron})}):n?O(`span`,{class:F.end,children:O(D,{name:`check`,class:F.check})}):null]}),{open:s}=e;return n&&h([n],()=>S(a,`aria-checked`,String(n.value))),s&&h([s],()=>S(a,`aria-expanded`,String(s.value))),a}var W,G,K;function q(){return(q=e((()=>{i(),b(),a(),C(),E(),M(),N(),I(),A(),W=8,G=4,K=class{constructor(){this.open=w(void 0,Object.is),this.shown=new r(t(this.open,e=>e?.item)),this.timer=c(()=>this.hide())}show(e,t,n,r=!1){this.keep();let i=this.open.value;i?.item===e&&i.button===t?n&&this.menu&&v(this.menu):this.open.set({item:e,button:t,focus:n,touch:r})}keep(){this.timer.cancel()}hideSoon(){this.timer.start(160)}hide(){this.keep(),this.open.value&&this.open.set(void 0)}hasFocus(){let e=m();return!!e&&!!this.el?.contains(e)}}})))()}export{q as n,L as r,R as t};