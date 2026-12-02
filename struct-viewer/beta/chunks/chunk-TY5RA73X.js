import{c as Z}from"./chunk-PXO3NYMB.js";import{b as Y}from"./chunk-5QQVQ5ZU.js";import{B as M,N as ie,T as ae,W as le,ga as ue,h as Q,ja as d,ka as B,p as U}from"./chunk-FDD2WAGF.js";import{a as L}from"./chunk-ULMHBMOK.js";import{d as J}from"./chunk-OSPMCVET.js";var v={check:"msui-context-menu-check",keys:"msui-context-menu-keys",label:"msui-context-menu-label",menu:"msui-context-menu-menu",row:"msui-context-menu-row",separator:"msui-context-menu-separator",slot:"msui-context-menu-slot",swatch:"msui-context-menu-swatch",title:"msui-context-menu-title"};ue("components/context-menu/context-menu.module.css",`@layer msui.components {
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
`);var fe=300,pe=100;function xe(o,n,a){if(o.x===n.x&&o.y===n.y)return!1;let i=a.left>=o.x,s=i?a.left:a.right;if(i?n.x<o.x:n.x>o.x)return!1;let t=8,l=o,c={x:s,y:a.top-t},F={x:s,y:a.bottom+t},z=(E,b,T)=>(b.x-E.x)*(T.y-E.y)-(b.y-E.y)*(T.x-E.x),O=z(l,c,n),K=z(c,F,n),y=z(F,l,n),k=O<0||K<0||y<0,C=O>0||K>0||y>0;return!(k&&C)}function Ce(o,n,a,i,s){return ne(o,n,a,i,s)}function Pe(o,n,a,i="left",s){let t=n.getBoundingClientRect(),l=4;return ne(o,i==="left"?{x:t.left-l,y:t.top,alignEnd:!0,bottom:t.bottom}:{x:t.right+l,y:t.top,bottom:t.bottom},a,s,{anchor:n})}function Ae(o,n,a,i,s){let t=n.getBoundingClientRect(),l=getComputedStyle(n).direction==="rtl",c=4;return ne(o,l?{x:t.right,y:t.bottom+c,alignEnd:!0,bottom:t.top-c}:{x:t.left,y:t.bottom+c,bottom:t.top-c},a,i,{...s,anchor:n})}var ce=0,_=o=>o.querySelector('[role^="menuitem"]:not([aria-disabled="true"])')??o.querySelector('[role^="menuitem"]');function ne(o,n,a,i,s={}){let t=ee;t&&!s.anchor&&(s={...s,anchor:t.anchor});let l=!1,c=()=>{},F=s.restMs??fe,z=ae(),{mount:O,unmount:K}=be(o),y=[],k,C,E=[],b=()=>{k!==void 0&&L.clearTimeout(k),k=C=void 0},T=(x,r=!0)=>{let h=y.length;for(;y.length>x;){let m=y.pop();m.row.setAttribute("aria-expanded","false"),m.dispose(),m.el.remove()}r&&h>y.length&&s.onSubmenuClose?.()};s.anchor?.setAttribute("aria-expanded","true");let H=()=>{if(l)return;l=!0,s.anchor&&q.get(s.anchor)===H&&q.delete(s.anchor),s.anchor?.setAttribute("aria-expanded","false"),b();let x=p.ownerDocument.activeElement,r=!!x&&(p.contains(x)||y.some(h=>h.el.contains(x)));T(0,!1),c(),z(r?p.ownerDocument.body:p),p.remove(),K(),i?.()},oe=(x,r)=>{let h=x.some(e=>e.icon||e.picture),m=r===0?s.title:void 0,S=x.some(e=>e.checked!==void 0),V=x.some(e=>e.checked!==void 0&&!e.toggle),$=new Map,f=(e,g,u)=>{if(!e.disabled){if(e.items?.length)return j(e,g,r,u);H(),e.run()}};return B("div",{class:v.menu,role:"menu","data-icons":h?"":void 0,onKeyDown:e=>{if(e.defaultPrevented)return;let g=e.target.closest?.('[role^="menuitem"]')??null,u=g&&$.get(g);if(e.key==="ArrowRight"&&u?.items?.length&&!u.disabled)e.preventDefault(),j(u,g,r,!0);else if(e.key==="ArrowLeft"&&r>0){e.preventDefault();let P=y[r-1]?.row;T(r-1),P?.focus({preventScroll:!0})}else le(e)},onContextMenu:e=>e.preventDefault(),onPointerEnter:b,onPointerLeave:b,"aria-label":m,children:[m?B(U,{children:[d("div",{class:v.title,role:"presentation",title:m,children:m}),d("div",{class:v.separator,role:"separator"})]}):null,x.map((e,g)=>{let u,P=w=>{if(F<=0)return;let R=y[r];if(R?.row===u)return b();let A=!e.disabled&&e.items?.length?e:void 0;if(!A&&!R)return;let W=()=>{k=C=void 0,A?j(A,u,r,!1):T(r)};if(R){b();let I=w?{x:w.clientX,y:w.clientY}:void 0,D=I&&E.find(re=>re.x!==I.x||re.y!==I.y);D&&I&&xe(D,I,R.el.getBoundingClientRect())?(C=u,k=L.setTimeout(W,pe)):W();return}C!==u&&(b(),C=u,k=L.setTimeout(W,F))};return u=B("button",{type:"button",role:e.checked===void 0?"menuitem":e.toggle?"menuitemcheckbox":"menuitemradio","aria-checked":e.checked===void 0?void 0:String(e.checked),"aria-haspopup":e.items?.length?"menu":void 0,"aria-expanded":e.items?.length?"false":void 0,tabIndex:-1,class:v.row,"aria-disabled":e.disabled?"true":void 0,"aria-description":e.disabled||void 0,"data-tip":e.disabled,onClick:w=>f(e,u,w.detail===0),onFocus:()=>e.onActive?.(),onPointerOver:w=>{e.disabled||e.onActive?.(),P(w)},onPointerMove:P,children:[h?d("span",{class:v.slot,children:ge(e)}):null,d("span",{class:v.label,children:e.label}),e.shortcut&&e.items?.length?B("span",{style:"display: inline-flex; align-items: center",children:[d("kbd",{class:v.keys,children:J(e.shortcut)}),d("span",{class:v.check,"data-submenu-arrow":"",children:d(Y,{name:"chevron-right"})})]}):e.shortcut?d("kbd",{class:v.keys,children:J(e.shortcut)}):e.items?.length?d("span",{class:v.check,"data-submenu-arrow":"",children:d(Y,{name:"chevron-right"})}):S&&(V||e.checked!==void 0)?d("span",{class:v.check,children:e.checked?d(Y,{name:"check"}):null}):d("span",{})]}),$.set(u,e),e.separated&&g>0?B(U,{children:[d("div",{class:v.separator,role:"separator"}),u]}):u})]})},j=(x,r,h,m)=>{b();let S=y[h];if(S?.row===r){m&&_(S.el)?.focus({preventScroll:!0});return}T(h);let V=r.closest('[role="menu"]'),$=()=>{},f;Q(I=>{$=I,f=oe(x.items,h+1),Z({layer:()=>f,anchor:r,outside:!1,tab:!0,close:D=>D==="tab"?H():T(h),refocus:()=>r,ownsKey:D=>ie(D,V)})}),f.style.maxHeight=`${window.innerHeight-8}px`,f.style.overflowY="auto",O.append(f),r.id||=`msui-cm-row-${++ce}`,f.id=`msui-cm-sub-${ce}`,f.setAttribute("aria-labelledby",r.id),r.setAttribute("aria-controls",f.id),r.setAttribute("aria-expanded","true"),y[h]={el:f,row:r,dispose:$};let G=r.getBoundingClientRect(),e=V.getBoundingClientRect(),g=f.offsetWidth,u=f.offsetHeight,P=2,w=e.right+P,R=w+g>window.innerWidth-4?Math.max(4,e.left-P-g):w,A=G.top-6,W=A+u>window.innerHeight-4?Math.max(4,Math.min(A,G.bottom+6-u)):Math.max(4,A);f.style.transform=`translate(${Math.round(R)}px, ${Math.round(W)}px)`,m&&_(f)?.focus({preventScroll:!0})},p;Q(x=>{c=x,p=oe(a,0),Z({layer:()=>p,root:o,...s.anchor?{anchor:s.anchor}:{},tab:!0,close:H}),M(window,"resize",H),M(window,"scroll",H,{capture:!0}),t&&M(window,"pointerup",r=>{let h=Math.hypot(r.clientX-t.x,r.clientY-t.y)>he,m=r.target?.closest?.('[role^="menuitem"]');if(!l&&h&&m&&(p.contains(m)||y.some(S=>S.el.contains(m)))){te=!0;try{m.click()}finally{te=!1}}},{once:!0}),M(window,"pointermove",r=>{E.unshift({x:r.clientX,y:r.clientY}),E.length>3&&(E.length=3)})}),O.append(p);let X=p.offsetWidth,se=p.offsetHeight,N=n.alignEnd?n.x-X:n.x,de=n.alignEnd?N<4?Math.min(window.innerWidth-X-4,n.x):N:N+X>window.innerWidth-4?Math.max(4,n.x-X):N,me=n.y+se>window.innerHeight-4?Math.max(4,(n.bottom??n.y)-se):n.y;return p.style.transform=`translate(${Math.round(de)}px, ${Math.round(me)}px)`,(p.querySelector('[role="menuitemradio"][aria-checked="true"]:not([aria-disabled="true"])')??_(p))?.focus({preventScroll:!0}),s.anchor&&q.set(s.anchor,H),H}var he=4,ee,te=!1,q=new WeakMap,ve='button[aria-haspopup="menu"]:not(:disabled, [aria-disabled="true"], [data-own-press])';function Ie(o){let n,a,i=()=>{L.clearTimeout(a),n=void 0,ee=void 0},s=[M(o,"pointerdown",t=>{if(t.button!==0||t.pointerType==="touch")return;let l=t.target?.closest?.(ve);if(!l||!o.contains(l))return;t.preventDefault(),L.clearTimeout(a);let c=q.get(l);c?c():(ee={x:t.clientX,y:t.clientY,anchor:l},l.click()),n=l},{capture:!0}),M(o,"click",t=>{!n||te||t.detail===0||(t.stopImmediatePropagation(),t.preventDefault(),n=void 0)},{capture:!0}),M(window,"pointerup",()=>{L.clearTimeout(a),a=L.setTimeout(i,0)}),M(window,"pointercancel",i),M(window,"blur",i)];return()=>{for(let t of s)t()}}function ye(o){let n=o.ownerDocument.defaultView?.getComputedStyle(o),a=o.style,i=t=>n?.getPropertyValue(t)||a?.getPropertyValue(t)||"",s=t=>t!==""&&t!=="none";return s(i("transform"))||s(i("filter"))||s(i("perspective"))||s(i("backdrop-filter"))||/paint|layout|strict|content/.test(i("contain"))||/transform|filter|perspective|contain/.test(i("will-change"))}function be(o){let n=!1;for(let c=o;c&&!n;c=c.parentElement)n=ye(c);if(!n)return{mount:o,unmount(){}};let a=o.ownerDocument,i=a.createElement("div");i.style.display="contents";let s=o.closest(".msui-root"),t=o.closest("[data-msui-theme]");s?(i.className=s.className,s.getAttribute("style")&&(i.style.cssText+=s.getAttribute("style"))):i.classList.add("msui-root"),t&&i.setAttribute("data-msui-theme",t.getAttribute("data-msui-theme")??"");let l=o.getRootNode();return(typeof ShadowRoot<"u"&&l instanceof ShadowRoot?l:a.body).append(i),{mount:i,unmount:()=>i.remove()}}function ge(o){let n=o.picture;return n===void 0?o.icon?d(Y,{name:o.icon}):null:typeof n=="function"?n():d("span",{class:v.swatch,style:{background:n.color}})}export{pe as a,xe as b,Ce as c,Pe as d,Ae as e,Ie as f};
