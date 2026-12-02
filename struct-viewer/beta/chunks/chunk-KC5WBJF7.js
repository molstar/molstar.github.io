import{a as ie}from"./chunk-2OPB23GX.js";import{a as te}from"./chunk-ULCMDF2G.js";import{a as P,b as N}from"./chunk-GDGXUTAL.js";import{b as Z,c as _,d as ee}from"./chunk-PXO3NYMB.js";import{b as I}from"./chunk-5QQVQ5ZU.js";import{B as q,C as Q,N as K,O as F,Z as V,aa as X,ba as R,c as G,ga as Y,ja as d,k as A,ka as L,s as J}from"./chunk-FDD2WAGF.js";import{b as U}from"./chunk-MSIBVCNX.js";import{l as D,s as j}from"./chunk-NL5DRFJJ.js";var r={button:"msui-select-button",check:"msui-select-check",chevron:"msui-select-chevron",floating:"msui-select-floating",group:"msui-select-group",groupBody:"msui-select-groupBody",groupChevron:"msui-select-groupChevron",groupHead:"msui-select-groupHead",label:"msui-select-label",list:"msui-select-list",listContent:"msui-select-listContent",listScroll:"msui-select-listScroll",menuPopover:"msui-select-menuPopover",option:"msui-select-option",optionLabel:"msui-select-optionLabel",optionReason:"msui-select-optionReason",optionText:"msui-select-optionText",search:"msui-select-search",select:"msui-select-select",withSearch:"msui-select-withSearch"};Y("components/select/select.module.css",`@layer msui.components {
.msui-select-select {
  gap: var(--msui-space-1);
  min-width: 0;
  display: grid;
}

.msui-select-button {
  --msui-icon-size: var(--msui-icon-sm);
  align-items: center;
  gap: var(--msui-icon-gap);
  width: 100%;
  min-width: 0;
  height: var(--msui-row);
  padding: 0 var(--msui-space-1) 0 var(--msui-control-inset);
  border-radius: var(--msui-radius-md);
  background: var(--msui-control);
  box-shadow: inset 0 0 0 1px var(--msui-field-edge);
  color: var(--msui-text);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  text-align: left;
  display: flex;

  &[data-size="sm"] {
    height: var(--msui-control-height);
  }

  &:hover, &[aria-expanded="true"] {
    background: var(--msui-control-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }
}

.msui-select-label {
  min-width: 0;
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  white-space: nowrap;
  flex: 1;
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;
}

.msui-select-chevron {
  color: var(--msui-text-muted);
  transition: transform var(--msui-motion-fast) var(--msui-ease);
  flex: none;

  [aria-expanded="true"] > & {
    transform: rotate(180deg);
  }
}

.msui-select-list {
  --msui-icon-size: var(--msui-icon-sm);
  border-radius: var(--msui-radius-lg);
  background: color-mix(in oklab, var(--msui-control), transparent 40%);
  max-height: 240px;
  box-shadow: inset 0 0 0 1px var(--msui-line);
}

.msui-select-withSearch {
  grid-template-rows: auto minmax(0, 1fr);
  max-height: 276px;
  display: grid;
}

.msui-select-search {
  padding: var(--msui-surface-pad) var(--msui-surface-pad) var(--msui-space-1);
  box-shadow: 0 1px 0 var(--msui-line);
  display: grid;
}

.msui-select-listScroll {
  min-height: 0;
  max-height: 240px;
}

.msui-select-listContent {
  padding: var(--msui-space-1) var(--msui-surface-pad);
  grid-template-columns: minmax(0, 1fr);
  display: grid;
}

.msui-select-option {
  justify-content: space-between;
  align-items: center;
  gap: var(--msui-space-2);
  min-height: var(--msui-row);
  padding-inline: calc(var(--msui-control-inset) - var(--msui-surface-pad))
    calc(var(--msui-space-1) - var(--msui-surface-pad));
  border-radius: var(--msui-radius-md);
  color: var(--msui-text-muted);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  text-align: left;
  display: flex;

  &:hover, &:focus-visible {
    background: var(--msui-control-hover);
    color: var(--msui-text);
    outline: none;
  }

  &[aria-selected="true"] {
    color: var(--msui-accent-strong);
  }

  &[aria-disabled="true"] {
    color: var(--msui-text-subtle);
    cursor: default;

    &:hover {
      color: var(--msui-text-subtle);
      background: none;
    }
  }
}

.msui-select-optionLabel {
  min-width: 0;
}

.msui-select-optionText {
  min-width: 0;
  display: grid;

  [aria-disabled="true"] > & {
    padding-block: var(--msui-space-1);
  }
}

.msui-select-optionReason {
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
}

.msui-select-group {
  display: grid;

  & + &, :not(.msui-select-group) + & {
    margin-top: var(--msui-space-1);
    padding-top: var(--msui-space-1);
    box-shadow: 0 -1px 0 var(--msui-line);
  }
}

.msui-select-groupHead {
  justify-content: space-between;
  align-items: center;
  gap: var(--msui-space-2);
  min-height: calc(5 * var(--msui-unit));
  padding-inline: calc(var(--msui-control-inset) - var(--msui-surface-pad))
    calc(var(--msui-space-1) - var(--msui-surface-pad));
  border-radius: var(--msui-radius-md);
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  font-weight: var(--msui-weight-strong);
  letter-spacing: .04em;
  text-transform: uppercase;
  text-align: left;
  display: flex;

  &:hover, &:focus-visible {
    background: var(--msui-control-hover);
    color: var(--msui-text);
    outline: none;
  }
}

.msui-select-groupChevron {
  transition: transform var(--msui-motion-fast) var(--msui-ease);
  flex: none;

  [aria-expanded="true"] > & {
    transform: rotate(180deg);
  }
}

.msui-select-groupBody {
  display: grid;

  & > .msui-select-option {
    padding-inline-start: calc(var(--msui-control-inset) - var(--msui-surface-pad) + var(--msui-space-2));
  }
}

.msui-select-check {
  visibility: hidden;
  flex: none;

  [aria-selected="true"] > & {
    visibility: visible;
  }
}

.msui-select-floating {
  color: inherit;
  --msui-rise-x: 0px;
  --msui-rise-y: 0px;
  width: max-content;
  max-width: calc(100vw - 16px);
  animation: msui-float-in var(--msui-motion-fast) var(--msui-ease);
  background: none;
  border: 0;
  margin: 0;
  padding: 0;
  position: fixed;
  inset: auto;
  overflow: visible;

  &:has( > [role="dialog"]) {
    animation: msui-float-in var(--msui-enter);
  }

  &[data-side="below"] {
    --msui-rise-y: calc(-1 * var(--msui-rise));
  }

  &[data-side="above"] {
    --msui-rise-y: var(--msui-rise);
  }

  &[data-side="right"] {
    --msui-rise-x: calc(-1 * var(--msui-rise));
  }

  &[data-side="left"] {
    --msui-rise-x: var(--msui-rise);
  }

  & .msui-select-option {
    white-space: nowrap;
  }

  & .msui-select-optionLabel {
    white-space: normal;
  }

  & > .msui-select-list {
    background: var(--msui-surface-raised);
    box-shadow: inset 0 0 0 1px var(--msui-line),
      var(--msui-shadow-overlay);
  }
}

.msui-select-menuPopover {
  --msui-icon-size: var(--msui-icon-sm);
  min-width: 180px;
  max-height: calc(100vh - 16px);
  padding: var(--msui-space-1) var(--msui-surface-pad);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-raised);
  box-shadow: inset 0 0 0 1px var(--msui-line),
    var(--msui-shadow-overlay);
  font-size: var(--msui-text-sm);
  display: grid;
  overflow-y: auto;
}
}
`);function He(e){let a=P(!1),v=e.over??!0,m=j(e.value)||G(e.value)?void 0:P(e.value),g=m??N(e.value,void 0),n=D(g,l=>e.options.find(u=>u[0]===l)?.[1]??""),w,o=d(le,{label:n,open:a,size:e.size,title:e.title,"aria-label":e["aria-label"]??e.title});return L("span",{class:e.class?`${r.select} ${e.class}`:r.select,ref:l=>{w=l},children:[o,d(J,{when:a,children:()=>{let l=d(re,{options:e.options,disabled:e.disabled,value:g,onPick:u=>{a.set(!1),m?.set(u),e.onChange?.(u)},onClose:()=>a.set(!1),anchor:o,...e.refocus?{refocus:e.refocus}:{},...e.search?{search:e.search}:{},floating:v,"aria-label":e["aria-label"]??e.title});return v?d(ue,{anchor:w,placement:"over",children:l}):l}})]})}function le(e){let a=L("button",{type:"button",class:r.button,"data-size":e.size??"md","aria-haspopup":"listbox","aria-label":e["aria-label"],"data-tip":e.title,onClick:()=>e.open.set(!e.open.value),children:[d("span",{class:r.label,children:e.label}),d(I,{name:"chevron-down",class:r.chevron})]});return A([e.open],()=>R(a,"aria-expanded",String(e.open.value))),a}function re(e){let a=e.value.value,v=new U(e.value),m=new Map,g=()=>e.anchor??de(f),n=()=>e.refocus?.()??g(),w=t=>{let s=n();e.onPick(t),ee(f,s)},o=()=>[...f.querySelectorAll(se)].filter(t=>!t.closest("[hidden]")&&!(b.value.trim()&&t.hasAttribute("data-group-head"))),l=t=>{let s=o(),c=s[Math.max(0,Math.min(s.length-1,t))];if(c)return c.focus();let h=f.querySelector('[role="listbox"]')??f;h.tabIndex=-1,h.focus()},u=e.disabled===void 0?void 0:N(e.disabled,void 0),$=!1,O=([t,s,c])=>{let h=u&&i(t,s),p=L("button",{type:"button",role:"option",tabIndex:-1,class:r.option,onMouseDown:k=>{p.getAttribute("aria-disabled")==="true"&&k.preventDefault()},onClick:()=>{p.getAttribute("aria-disabled")!=="true"&&w(t)},children:[h?h.content:d("span",{class:r.optionLabel,children:s}),d(I,{name:"check",class:r.check})]});h?.bind(p);let T=v.key(t);return A([T],()=>R(p,"aria-selected",String(T.value))),M&&A([b],()=>p.hidden=!S(s,c,b.value.trim().toLowerCase())),m.set(t,p),p},i=(t,s)=>{let c=V("msui-option"),h=D(u,y=>y?.[t]),p=document.createTextNode(""),T=d("span",{class:r.optionReason,id:`${c}-reason`,children:p});return{content:L("span",{class:r.optionText,children:[d("span",{class:r.optionLabel,id:`${c}-label`,children:s}),T]}),bind:y=>{R(y,"aria-labelledby",`${c}-label`),A([h],()=>{let C=h.value,oe=y.getAttribute("aria-disabled")==="true";R(y,"aria-disabled",C!==void 0?"true":!1),R(y,"aria-describedby",C!==void 0?`${c}-reason`:!1),R(y,"data-tip",C??!1),T.hidden=C===void 0,X(p,C??""),!oe&&C!==void 0&&$&&F(f)===y&&l(0)})}}},M=e.options.length>=ce,b=P(""),S=(t,s,c)=>!c||t.toLowerCase().includes(c)||!!s&&s.toLowerCase().includes(c),H=new Map,z=[];for(let t of e.options)t[2]?H.has(t[2])?H.get(t[2]).push(t):H.set(t[2],[t]):z.push(t);let B=(t,s)=>{let c=P(s.some(k=>k[0]===a)),h=L("button",{type:"button",tabIndex:-1,class:r.groupHead,"data-group-head":"",onClick:()=>c.set(!c.value),children:[d("span",{children:t}),d(I,{name:"chevron-down",class:r.groupChevron})]}),p=d("div",{class:r.groupBody,children:s.map(O)}),T=L("div",{class:r.group,role:"group","aria-label":t,children:[h,p]});return A([c,b],()=>{let k=b.value.trim().toLowerCase(),W=!k||s.some(C=>S(C[1],t,k));T.hidden=!W;let y=k?W:c.value;R(h,"aria-expanded",String(y)),p.hidden=!y}),T},x=M?d(ie,{search:!0,value:b,onInput:t=>b.set(t),onSubmit:()=>o().find(t=>t.getAttribute("role")==="option")?.click(),placeholder:e.search??ne.search,"aria-label":[e.search??ne.search,e["aria-label"]].filter(Boolean).join(" ")}):void 0,E=L(te,{class:x?r.listScroll:r.list,contentClass:r.listContent,chain:!e.floating,role:"listbox","aria-label":e["aria-label"],children:[z.map(O),[...H].map(([t,s])=>B(t,s))]}),f=x?L("div",{class:`${r.list} ${r.withSearch}`,children:[d("div",{class:r.search,children:x}),E]}):E;return q(f,"keydown",t=>{let s=o(),c=F(f),h=s.indexOf(c);if(x&&c===x){if(t.key!=="ArrowDown")return}else if(x&&t.key.length===1&&t.key!==" "&&!t.ctrlKey&&!t.metaKey&&!t.altKey){x.focus();return}if(t.key==="ArrowDown")l(h+1);else if(t.key==="ArrowUp"&&h===0&&x)x.focus();else if(t.key==="ArrowUp")l(h-1);else if(t.key==="Home")l(0);else if(t.key==="End")l(s.length-1);else return;t.preventDefault(),t.stopPropagation()}),$=!0,queueMicrotask(()=>{let t=a===void 0?void 0:m.get(a);t&&!t.closest("[hidden]")&&!t.matches('[aria-disabled="true"]')?t.focus():l(0)}),_({layer:()=>f,anchor:()=>g(),tab:!0,close:()=>e.onClose(),refocus:()=>n(),...e.refocus?{ownsKey:t=>{let s=e.refocus?.();return!!s&&K(t,s)||Z(t,g())}}:{}}),f}var ne={search:"Search"},ce=12,se='[role="option"]:not([aria-disabled="true"]), [data-group-head]';function ue(e){let a=e.placement??"below",v=a==="left"||a==="right",m=e.gap??2,g=e.shift??0,n=d("div",{class:r.floating,"attr:popover":"manual","data-placement":a,"data-column":e.column?"":void 0,children:e.children});ae.set(n,e.anchor);let w=-1,o=-1,l,u=()=>{let i=e.anchor.getBoundingClientRect(),M=!v&&e.column?.isConnected?e.column.getBoundingClientRect():void 0;M&&M.width!==o?(o=M.width,n.style.width=`${M.width}px`):!M&&!v&&i.width!==w&&(w=i.width,n.style.minWidth=`${i.width}px`);let b=n.offsetHeight,S=n.offsetWidth,H,z,B="over";if(v){let E=window.innerWidth-i.right,f=a==="right"?E>=S+8||E>=i.left:!(i.left>=S+8||i.left>=E);z=f?i.right+m:i.left-m-S,B=f?"right":"left",H=e.align==="end"?i.bottom-b+g:i.top-g}else{if(a==="over")l===void 0&&(l=me(n,i)),H=i.top+l;else{let E=window.innerHeight-i.bottom,f=E>=b+8||E>=i.top,t=i.top>=b+8||i.top>=E,s=a==="above"?!t:f;H=s?i.bottom+m:i.top-b-m,B=s?"below":"above"}z=M?M.left:e.align==="end"?i.right-S+g:i.left-g}n.dataset.side!==B&&(n.dataset.side=B);let x=(i.width>0||i.height>0)&&(i.bottom<=0||i.top>=window.innerHeight||i.right<=0||i.left>=window.innerWidth);n.hidden!==x&&(n.hidden=x),n.style.left=`${Math.max(8,Math.min(z,window.innerWidth-8-S))}px`,n.style.top=`${Math.max(4,Math.min(H,window.innerHeight-8-b))}px`},$=i=>{K(i,n)||u()};queueMicrotask(()=>{n.isConnected&&(n.showPopover?.(),u(),(n.querySelector('[aria-selected="true"]:not([aria-disabled="true"])')??n.querySelector(se)??n.querySelector('[role="listbox"][tabindex]'))?.focus({preventScroll:!0}))}),q(window,"scroll",$,{capture:!0}),q(window,"resize",u);let O=Q(n,()=>{n.isConnected&&u()});return O?.observe(e.anchor),e.column&&O?.observe(e.column),n}var ae=new WeakMap;function de(e){let a=e.closest("[popover]");return a?ae.get(a):void 0}function me(e,a){let v=e.querySelector('[aria-selected="true"]')??e.querySelector("[role=option]");if(!v)return a.height+2;let m;for(let o=v.parentElement;o&&o!==e;o=o.parentElement)if(o.scrollHeight>o.clientHeight+1){m=o;let l=o.getBoundingClientRect(),u=v.getBoundingClientRect();o.scrollTop+=u.top-l.top-(l.height-u.height)/2;break}let g=v.getBoundingClientRect(),n=e.getBoundingClientRect(),w=a.height/2-(g.top-n.top+g.height/2);if(m){let o=a.top+w,l=o<4?o-4:Math.max(0,o+n.height-(window.innerHeight-8));if(l!==0){let u=m.scrollTop;m.scrollTop=u-l,w+=m.scrollTop-u}}return w}export{r as a,He as b,le as c,re as d,ue as e};
