import{e as $}from"./chunk-KC5WBJF7.js";import{a as B,b as Y}from"./chunk-GDGXUTAL.js";import{c as W}from"./chunk-PXO3NYMB.js";import{b as k}from"./chunk-5QQVQ5ZU.js";import{B as P,G as K,Q as A,V as I,W as V,X,ba as w,g as q,ga as Z,i as U,ja as s,k as F,ka as E,p as J,s as z,y as Q}from"./chunk-FDD2WAGF.js";import{d as N}from"./chunk-OSPMCVET.js";import{b as O}from"./chunk-MSIBVCNX.js";import{l as D,s as S}from"./chunk-NL5DRFJJ.js";var b={badge:"msui-toolbar-badge",button:"msui-toolbar-button",caption:"msui-toolbar-caption",check:"msui-toolbar-check",chevron:"msui-toolbar-chevron",divider:"msui-toolbar-divider",end:"msui-toolbar-end",face:"msui-toolbar-face",group:"msui-toolbar-group",heading:"msui-toolbar-heading",hint:"msui-toolbar-hint",label:"msui-toolbar-label",level:"msui-toolbar-level",mark:"msui-toolbar-mark",menu:"msui-toolbar-menu",menuRoot:"msui-toolbar-menuRoot",row:"msui-toolbar-row",slot:"msui-toolbar-slot",toolbar:"msui-toolbar-toolbar"};Z("components/toolbar/toolbar.module.css",`@layer msui.components {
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
`);function te(a,e,t){if(!a.run)return e;let r=`${a.id}:run`;for(let m of e)if(m.id===r||m.id===a.id)return e;let i=a.face?.value;return[{id:r,label:i?.title??a.title,icon:i?.icon??a.icon,group:"\0own",...a.pressed?{pressed:a.pressed}:{},run:()=>a.run?.(t())},...e]}var ne=450,ae=160,_=8,ee=4,j=class{constructor(){this.open=B(void 0,Object.is);this.shown=new O(D(this.open,e=>e?.item));this.timer=K(()=>this.hide())}show(e,t,r,i=!1){this.keep();let d=this.open.value;if(d?.item===e&&d.button===t){r&&this.menu&&I(this.menu);return}this.open.set({item:e,button:t,focus:r,touch:i})}keep(){this.timer.cancel()}hideSoon(){this.timer.start(ae)}hide(){this.keep(),this.open.value&&this.open.set(void 0)}hasFocus(){let e=A();return!!e&&!!this.el?.contains(e)}};function ge(a){let e=a.orientation??"horizontal",t=a.menuSide??(e==="horizontal"?"below":"right"),r=a.captions??(e==="horizontal"?"beside":"below"),i=new j,d={menus:i,orientation:e,tipSide:t==="above"?"top":t==="left"?"left":"bottom",items:new WeakMap,pointer:"mouse"},m=E("div",{class:a.class?`${b.toolbar} ${a.class}`:b.toolbar,role:"toolbar","aria-orientation":e,"aria-label":a["aria-label"],"data-orientation":e,"data-captions":r,"data-grouping":a.grouping??"blocks","data-elevated":a.elevated?"":void 0,onPointerDown:u=>{d.pointer=u.pointerType||"mouse"},children:[s(Q,{each:a.groups,by:u=>u.id,children:u=>s("div",{class:b.group,role:"group","aria-label":u.label,children:u.items.map(f=>s(ie,{item:f,ctx:d}))})}),s(z,{when:i.open,children:u=>s(se,{open:u,menus:i,side:t})})]});return X(m,{items:"[data-toolbar-button]",axis:e}),P(m,"pointerover",u=>{if(u.pointerType!=="mouse")return;let f=u.target;if(i.el?.contains(f))return i.keep();let c=f.closest?.("[data-toolbar-button]"),h=c&&d.items.get(c);!h?.menu||!c||C(h)||i.show(h,c,!1)}),P(m,"pointerout",u=>{let f=i.open.value;if(u.pointerType!=="mouse"||!f)return;let c=u.relatedTarget;c&&(i.el?.contains(c)||f.button.contains(c))||i.hasFocus()||i.hideSoon()}),U(u=>{u||i.hide()}),m}function C(a){let e=a.disabled;return!!(S(e)?e.value:e)}function ie(a){let{item:e,ctx:t}=a,{menus:r}=t,i=e.menu!==void 0,d=e.face,m=e.pressed,u=S(e.disabled)?e.disabled:void 0,f=S(e.visible)?e.visible:void 0,c=i?r.shown.key(e):void 0,h=s("span",{class:b.face,children:d?null:s(k,{name:e.icon})}),T,o=!1,n=i&&e.run?K(()=>{o=!0,r.show(e,v,!1,t.pointer!=="mouse")}):void 0,l=e.badge,g=l?s("span",{class:b.badge,"data-toolbar-mark":"","data-toolbar-badge":"","aria-hidden":"true"}):void 0,L,v=E("button",{type:"button",class:b.button,tabIndex:-1,"data-toolbar-button":"","data-own-press":"","data-captioned":e.caption?"":void 0,"data-tip-side":t.tipSide,"aria-haspopup":i?"menu":void 0,onPointerDown:n?p=>{o=!1,p.button===0&&!C(e)&&n.start(ne)}:void 0,onPointerUp:n?()=>n.cancel():void 0,onPointerLeave:n?()=>n.cancel():void 0,onPointerCancel:n?()=>n.cancel():void 0,onClick:p=>{let y=t.pointer!=="mouse";if(t.pointer="mouse",o){o=!1;return}if(C(e))return;let x=p.detail===0;if(i){let R=p.target.closest?.("[data-toolbar-mark]");if(R&&!(R.hasAttribute("data-toolbar-badge")&&!y&&!x&&e.run)){c.value&&!x?r.hide():r.show(e,v,x,y&&!!e.run);return}if(y&&!x){c.value?r.hide():r.show(e,v,!1,!!e.run);return}if(!e.run)return r.show(e,v,x)}r.hide(),e.run?.(v)},onKeyDown:i?p=>{!(t.orientation==="horizontal"?p.key==="ArrowDown"||p.key==="ArrowUp":p.key==="ArrowRight"||p.key==="ArrowLeft")||C(e)||(p.preventDefault(),r.show(e,v,!0))}:void 0,onFocusOut:i?p=>{let y=p.relatedTarget;c.value&&!(y&&r.el?.contains(y))&&r.hideSoon()}:void 0,children:[h,e.caption?s("span",{class:b.caption,"aria-hidden":"true",children:e.caption}):null,g??(i?s("span",{class:b.mark,"data-toolbar-mark":"","aria-hidden":"true"}):null)]});t.items.set(v,e);let G=()=>{let p=d?.value,y=p?p.title:e.title;p&&p.icon!==T&&(T=p.icon,h.replaceChildren(k({name:p.icon})));let x=u?u.value:e.disabled,R=typeof x=="string"&&x?x:void 0;if(w(v,"aria-label",y),w(v,"data-tip",R?`${y}: ${R}`:i&&!x?void 0:y),w(v,"aria-disabled",x?"true":void 0),w(v,"aria-description",R),m&&w(v,"aria-pressed",String(m.value)),c&&w(v,"aria-expanded",String(c.value)),f?w(v,"hidden",!f.value):e.visible===!1&&w(v,"hidden",!0),g){let H=S(l)?l.value:l;H!==L&&(L=H,g.replaceChildren(...H?[k({name:H})]:[])),w(v,"data-badged",!!H)}},M=[];return d&&M.push(d),m&&M.push(m),c&&M.push(c),u&&M.push(u),f&&M.push(f),S(l)&&M.push(l),M.length?F(M,G):G(),v}function se(a){let{open:e,menus:t}=a,{item:r,button:i}=e,d=Y(r.menu,[]),m=()=>i,u=!1,f=a.side==="left"||a.side==="right",c,h=s("div",{class:b.menuRoot,onFocusIn:()=>{u=!0,t.keep()},onFocusOut:o=>{let n=o.relatedTarget;(!n||!(h.contains(n)||i.contains(n)))&&t.hideSoon()},children:s(z,{when:d,children:o=>s(oe,{rows:e.touch?te(r,o,m):o,label:r.face?.value.title??r.title,menus:t,back:f?()=>t.hide():void 0,ref:n=>{c=n,t.menu=n}})})});t.el=h;let T=s($,{anchor:i,placement:a.side,gap:_,shift:f?0:ee,children:h});return e.focus&&queueMicrotask(()=>c&&I(c)),W({layer:()=>h,anchor:i,tab:!0,close:()=>t.hide(),refocus:()=>i}),q(()=>{if(t.el===h&&(t.el=void 0),t.menu===c&&(t.menu=void 0),!u)return;let o=A();(!o||h.contains(o))&&i.focus({preventScroll:!0})}),T}function oe(a){let{menus:e}=a,t=B(void 0,Object.is),r=new O(D(t,o=>o?.row)),i=new WeakMap,d,m=(o,n,l)=>{if(t.value?.row===o){l&&d&&I(d);return}t.set({row:o,el:n,focus:l})},u=()=>{t.value&&t.set(void 0)},f=(o,n,l)=>{if(!o.disabled){if(o.items)return m(o,n,l);e.hide(),o.run?.()}},c=()=>{let o=T.closest("[popover]")?.dataset.side;return o==="right"?"ArrowLeft":o==="left"?"ArrowRight":void 0},h=a.rows.some(o=>o.items||o.pressed),T=s("div",{class:b.menu,role:"menu","aria-label":a.label,"data-ends":h?"":void 0,onKeyDown:o=>{if(o.defaultPrevented)return;let n=A(),l=n&&i.get(n);o.key==="ArrowRight"&&l?.items&&!l.disabled?(o.preventDefault(),m(l,n,!0)):a.back&&o.key===c()?(o.preventDefault(),a.back()):V(o)},onClick:o=>{let n=o.target.closest?.("[data-menu-row]"),l=n&&i.get(n);l&&n&&f(l,n,o.detail===0)},children:a.rows.map((o,n,l)=>{let g=n>0&&o.group!==l[n-1].group,L=re({row:o,open:o.items?r.key(o):void 0});return i.set(L,o),E(J,{children:[g&&!o.heading?s("div",{class:b.divider,role:"separator"}):null,o.heading&&(n===0||g)?s("div",{class:b.heading,role:"presentation","data-first":n===0?"":void 0,children:o.heading}):null,L]})})});return a.ref?.(T),P(T,"pointerover",o=>{if(o.pointerType!=="mouse")return;let n=o.target.closest?.("[data-menu-row]"),l=n&&i.get(n);!l||!n||(l.items&&!l.disabled?m(l,n,!1):u())}),E("div",{class:b.level,children:[T,s(z,{when:t,children:o=>{let n=()=>{u(),o.el.focus({preventScroll:!0})},l=s($,{anchor:o.el,placement:"right",gap:_,shift:ee,children:s(oe,{rows:o.row.items??[],label:o.row.label,menus:e,back:n,ref:g=>{d=g}})});return W({layer:()=>l,anchor:o.el,outside:!1,tab:!0,close:g=>g==="tab"?e.hide():n(),refocus:g=>g==="tab"?e.open.value?.button:void 0}),o.focus&&queueMicrotask(()=>d&&I(d)),l}})]})}function re(a){let{row:e}=a,t=e.pressed,r=t?e.choice?"menuitemradio":"menuitemcheckbox":"menuitem",i=typeof e.disabled=="string"&&e.disabled?e.disabled:void 0,d=E("button",{type:"button",role:r,tabIndex:-1,class:b.row,"data-menu-row":"","aria-haspopup":e.items?"menu":void 0,"aria-disabled":e.disabled?"true":void 0,"aria-description":i,"data-tip":i,children:[s("span",{class:b.slot,children:e.icon?s(k,{name:e.icon}):null}),s("span",{class:b.label,children:e.label}),s("span",{class:b.hint,children:e.keys?N(e.keys):e.hint??""}),e.items?s("span",{class:b.end,children:s(k,{name:"chevron-right",class:b.chevron})}):t?s("span",{class:b.end,children:s(k,{name:"check",class:b.check})}):null]}),{open:m}=a;return t&&F([t],()=>w(d,"aria-checked",String(t.value))),m&&F([m],()=>w(d,"aria-expanded",String(m.value))),d}export{te as a,ge as b};
