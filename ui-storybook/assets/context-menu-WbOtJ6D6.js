import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{c as n,d as r}from"./keys-CtsZbzPh.js";import{t as i}from"./host-C7ZQkkER.js";import{J as a,P as o,_ as s,at as c,n as l,r as u,s as d,v as f}from"./registry-CwTs2_wf.js";import{a as p}from"./events-DzptR0HR.js";import{n as m,t as h}from"./icon-BU2fdh5s.js";import{n as g,r as _,t as v}from"./jsx-runtime-DeFC4CPr.js";import{n as y,r as b}from"./dismiss-cUDMGVX5.js";var x;function S(){return(S=e((()=>{u(),x={check:`msui-context-menu-check`,keys:`msui-context-menu-keys`,label:`msui-context-menu-label`,menu:`msui-context-menu-menu`,row:`msui-context-menu-row`,separator:`msui-context-menu-separator`,slot:`msui-context-menu-slot`,swatch:`msui-context-menu-swatch`,title:`msui-context-menu-title`},l(`components/context-menu/context-menu.module.css`,`@layer msui.components {
.msui-context-menu-menu {
  --msui-icon-size: var(--msui-icon-sm);
  z-index: var(--msui-z-overlay);
  min-width: 180px;
  padding: var(--msui-space-1) var(--msui-surface-pad);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-raised);
  box-shadow: inset 0 0 0 1px var(--msui-line),
    var(--msui-shadow-overlay);
  color: var(--msui-text);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  --msui-rise-x: 0px;
  --msui-rise-y: calc(-1 * var(--msui-rise));
  animation: msui-float-in var(--msui-motion-fast) var(--msui-ease);
  display: grid;
  position: fixed;
  top: 0;
  left: 0;
}

.msui-context-menu-row {
  align-items: center;
  column-gap: var(--msui-icon-gap);
  height: var(--msui-row);
  padding-inline: var(--msui-inner);
  border-radius: var(--msui-radius-md);
  color: var(--msui-text-muted);
  text-align: left;
  grid-template-columns: 1fr auto;
  display: grid;

  [data-icons] > & {
    grid-template-columns: var(--msui-icon-slot) 1fr auto;
  }

  &:hover:not([aria-disabled="true"]), &[aria-expanded="true"], &:focus-visible {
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

.msui-context-menu-separator {
  height: 1px;
  margin: var(--msui-space-1) calc(-1 * var(--msui-surface-pad));
  background: var(--msui-line);
}

.msui-context-menu-slot {
  width: var(--msui-icon-slot);
  height: var(--msui-icon);
  justify-content: center;
  align-items: center;
  display: inline-flex;
}

.msui-context-menu-swatch {
  width: var(--msui-icon-sm);
  height: var(--msui-icon-sm);
  border-radius: var(--msui-radius-sm);
  box-shadow: inset 0 0 0 1px var(--msui-line);
}

.msui-context-menu-title {
  max-width: 280px;
  padding: var(--msui-space-1) var(--msui-inner);
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.msui-context-menu-label {
  white-space: nowrap;
}

.msui-context-menu-keys {
  color: var(--msui-text-subtle);
  font-family: inherit;
  font-size: var(--msui-text-xs);
  padding-inline-start: var(--msui-space-2);
}

.msui-context-menu-check {
  --msui-icon-size: var(--msui-icon-sm);
  width: var(--msui-icon-slot);
  justify-content: center;
  align-items: center;
  padding-inline-start: var(--msui-space-2);
  display: inline-flex;
}
}
`)})))()}var C=t({openContextMenu:()=>T});function w(e,t,n){if(e.x===t.x&&e.y===t.y)return!1;let r=n.left>=e.x,i=r?n.left:n.right;if(r?t.x<e.x:t.x>e.x)return!1;let a=e,o={x:i,y:n.top-8},s={x:i,y:n.bottom+8},c=(e,t,n)=>(t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x),l=c(a,o,t),u=c(o,s,t),d=c(s,a,t);return!((l<0||u<0||d<0)&&(l>0||u>0||d>0))}function T(e,t,n,r,i){return O(e,t,n,r,i)}function E(e,t,n,r=`left`,i){let a=t.getBoundingClientRect();return O(e,r===`left`?{x:a.left-4,y:a.top,alignEnd:!0,bottom:a.bottom}:{x:a.right+4,y:a.top,bottom:a.bottom},n,i,{anchor:t})}function D(e,t,n,r,i){let a=t.getBoundingClientRect();return O(e,getComputedStyle(t).direction===`rtl`?{x:a.right,y:a.bottom+4,alignEnd:!0,bottom:a.top-4}:{x:a.left,y:a.bottom+4,bottom:a.top-4},n,r,{...i,anchor:t})}function O(e,t,n,l,u={}){let d=L;d&&!u.anchor&&(u={...u,anchor:d.anchor});let m=!1,v=()=>{},b=u.restMs??N,S=f(),{mount:C,unmount:T}=j(e),E=[],D,O,k=[],A=()=>{D!==void 0&&i.clearTimeout(D),D=O=void 0},B=(e,t=!0)=>{let n=E.length;for(;E.length>e;){let e=E.pop();e.row.setAttribute(`aria-expanded`,`false`),e.dispose(),e.el.remove()}t&&n>E.length&&u.onSubmenuClose?.()};u.anchor?.setAttribute(`aria-expanded`,`true`);let V=()=>{if(m)return;m=!0,u.anchor&&z.get(u.anchor)===V&&z.delete(u.anchor),u.anchor?.setAttribute(`aria-expanded`,`false`),A();let e=W.ownerDocument.activeElement,t=!!e&&(W.contains(e)||E.some(t=>t.el.contains(e)));B(0,!1),v(),S(t?W.ownerDocument.body:W),W.remove(),T(),l?.()},H=(e,t)=>{let n=e.some(e=>e.icon||e.picture),o=t===0?u.title:void 0,c=e.some(e=>e.checked!==void 0),l=e.some(e=>e.checked!==void 0&&!e.toggle),d=new Map,f=(e,n,r)=>{if(!e.disabled){if(e.items?.length)return U(e,n,t,r);V(),e.run()}};return _(`div`,{class:x.menu,role:`menu`,"data-icons":n?``:void 0,onKeyDown:e=>{if(e.defaultPrevented)return;let n=e.target.closest?.(`[role^="menuitem"]`)??null,r=n&&d.get(n);if(e.key===`ArrowRight`&&r?.items?.length&&!r.disabled)e.preventDefault(),U(r,n,t,!0);else if(e.key===`ArrowLeft`&&t>0){e.preventDefault();let n=E[t-1]?.row;B(t-1),n?.focus({preventScroll:!0})}else s(e)},onContextMenu:e=>e.preventDefault(),onPointerEnter:A,onPointerLeave:A,"aria-label":o,children:[o?_(a,{children:[g(`div`,{class:x.title,role:`presentation`,title:o,children:o}),g(`div`,{class:x.separator,role:`separator`})]}):null,e.map((e,o)=>{let s,u=n=>{if(b<=0)return;let r=E[t];if(r?.row===s)return A();let a=!e.disabled&&e.items?.length?e:void 0;if(!a&&!r)return;let o=()=>{D=O=void 0,a?U(a,s,t,!1):B(t)};if(r){A();let e=n?{x:n.clientX,y:n.clientY}:void 0,t=e&&k.find(t=>t.x!==e.x||t.y!==e.y);t&&e&&w(t,e,r.el.getBoundingClientRect())?(O=s,D=i.setTimeout(o,100)):o()}else O!==s&&(A(),O=s,D=i.setTimeout(o,b))};return s=_(`button`,{type:`button`,role:e.checked===void 0?`menuitem`:e.toggle?`menuitemcheckbox`:`menuitemradio`,"aria-checked":e.checked===void 0?void 0:String(e.checked),"aria-haspopup":e.items?.length?`menu`:void 0,"aria-expanded":e.items?.length?`false`:void 0,tabIndex:-1,class:x.row,"aria-disabled":e.disabled?`true`:void 0,"aria-description":e.disabled||void 0,"data-tip":e.disabled,onClick:t=>f(e,s,t.detail===0),onFocus:()=>e.onActive?.(),onPointerOver:t=>{e.disabled||e.onActive?.(),u(t)},onPointerMove:u,children:[n?g(`span`,{class:x.slot,children:M(e)}):null,g(`span`,{class:x.label,children:e.label}),e.shortcut&&e.items?.length?_(`span`,{style:`display: inline-flex; align-items: center`,children:[g(`kbd`,{class:x.keys,children:r(e.shortcut)}),g(`span`,{class:x.check,"data-submenu-arrow":``,children:g(h,{name:`chevron-right`})})]}):e.shortcut?g(`kbd`,{class:x.keys,children:r(e.shortcut)}):e.items?.length?g(`span`,{class:x.check,"data-submenu-arrow":``,children:g(h,{name:`chevron-right`})}):c&&(l||e.checked!==void 0)?g(`span`,{class:x.check,children:e.checked?g(h,{name:`check`}):null}):g(`span`,{})]}),d.set(s,e),e.separated&&o>0?_(a,{children:[g(`div`,{class:x.separator,role:`separator`}),s]}):s})]})},U=(e,t,n,r)=>{A();let i=E[n];if(i?.row===t){r&&F(i.el)?.focus({preventScroll:!0});return}B(n);let a=t.closest(`[role="menu"]`),o=()=>{},s;c(r=>{o=r,s=H(e.items,n+1),y({layer:()=>s,anchor:t,outside:!1,tab:!0,close:e=>e===`tab`?V():B(n),refocus:()=>t,ownsKey:e=>p(e,a)})}),s.style.maxHeight=`${window.innerHeight-8}px`,s.style.overflowY=`auto`,C.append(s),t.id||=`msui-cm-row-${++P}`,s.id=`msui-cm-sub-${P}`,s.setAttribute(`aria-labelledby`,t.id),t.setAttribute(`aria-controls`,s.id),t.setAttribute(`aria-expanded`,`true`),E[n]={el:s,row:t,dispose:o};let l=t.getBoundingClientRect(),u=a.getBoundingClientRect(),d=s.offsetWidth,f=s.offsetHeight,m=u.right+2,h=m+d>window.innerWidth-4?Math.max(4,u.left-2-d):m,g=l.top-6,_=g+f>window.innerHeight-4?Math.max(4,Math.min(g,l.bottom+6-f)):Math.max(4,g);s.style.transform=`translate(${Math.round(h)}px, ${Math.round(_)}px)`,r&&F(s)?.focus({preventScroll:!0})},W;c(t=>{v=t,W=H(n,0),y({layer:()=>W,root:e,...u.anchor?{anchor:u.anchor}:{},tab:!0,close:V}),o(window,`resize`,V),o(window,`scroll`,V,{capture:!0}),d&&o(window,`pointerup`,e=>{let t=Math.hypot(e.clientX-d.x,e.clientY-d.y)>I,n=e.target?.closest?.(`[role^="menuitem"]`);if(!m&&t&&n&&(W.contains(n)||E.some(e=>e.el.contains(n)))){R=!0;try{n.click()}finally{R=!1}}},{once:!0}),o(window,`pointermove`,e=>{k.unshift({x:e.clientX,y:e.clientY}),k.length>3&&(k.length=3)})}),C.append(W);let G=W.offsetWidth,K=W.offsetHeight,q=t.alignEnd?t.x-G:t.x,J=t.alignEnd?q<4?Math.min(window.innerWidth-G-4,t.x):q:q+G>window.innerWidth-4?Math.max(4,t.x-G):q,Y=t.y+K>window.innerHeight-4?Math.max(4,(t.bottom??t.y)-K):t.y;return W.style.transform=`translate(${Math.round(J)}px, ${Math.round(Y)}px)`,(W.querySelector(`[role="menuitemradio"][aria-checked="true"]:not([aria-disabled="true"])`)??F(W))?.focus({preventScroll:!0}),u.anchor&&z.set(u.anchor,V),V}function k(e){let t,n,r=()=>{i.clearTimeout(n),t=void 0,L=void 0},a=[o(e,`pointerdown`,r=>{if(r.button!==0||r.pointerType===`touch`)return;let a=r.target?.closest?.(B);if(!a||!e.contains(a))return;r.preventDefault(),i.clearTimeout(n);let o=z.get(a);o?o():(L={x:r.clientX,y:r.clientY,anchor:a},a.click()),t=a},{capture:!0}),o(e,`click`,e=>{t&&!R&&e.detail!==0&&(e.stopImmediatePropagation(),e.preventDefault(),t=void 0)},{capture:!0}),o(window,`pointerup`,()=>{i.clearTimeout(n),n=i.setTimeout(r,0)}),o(window,`pointercancel`,r),o(window,`blur`,r)];return()=>{for(let e of a)e()}}function A(e){let t=e.ownerDocument.defaultView?.getComputedStyle(e),n=e.style,r=e=>t?.getPropertyValue(e)||n?.getPropertyValue(e)||``,i=e=>e!==``&&e!==`none`;return i(r(`transform`))||i(r(`filter`))||i(r(`perspective`))||i(r(`backdrop-filter`))||/paint|layout|strict|content/.test(r(`contain`))||/transform|filter|perspective|contain/.test(r(`will-change`))}function j(e){let t=!1;for(let n=e;n&&!t;n=n.parentElement)t=A(n);if(!t)return{mount:e,unmount(){}};let n=e.ownerDocument,r=n.createElement(`div`);r.style.display=`contents`;let i=e.closest(`.msui-root`),a=e.closest(`[data-msui-theme]`);i?(r.className=i.className,i.getAttribute(`style`)&&(r.style.cssText+=i.getAttribute(`style`))):r.classList.add(`msui-root`),a&&r.setAttribute(`data-msui-theme`,a.getAttribute(`data-msui-theme`)??``);let o=e.getRootNode();return(typeof ShadowRoot<`u`&&o instanceof ShadowRoot?o:n.body).append(r),{mount:r,unmount:()=>r.remove()}}function M(e){let t=e.picture;return t===void 0?e.icon?g(h,{name:e.icon}):null:typeof t==`function`?t():g(`span`,{class:x.swatch,style:{background:t.color}})}var N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{d(),n(),m(),b(),S(),v(),N=300,P=0,F=e=>e.querySelector(`[role^="menuitem"]:not([aria-disabled="true"])`)??e.querySelector(`[role^="menuitem"]`),I=4,R=!1,z=new WeakMap,B=`button[aria-haspopup="menu"]:not(:disabled, [aria-disabled="true"], [data-own-press])`})))()}export{D as a,T as i,V as n,E as o,k as r,C as t};