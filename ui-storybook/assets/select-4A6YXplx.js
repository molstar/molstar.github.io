import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,p as n}from"./model-BxDlfbum.js";import{n as r,t as i}from"./reactive-CC9dIcdU.js";import{H as a,N as o,P as s,S as c,ft as l,it as u,n as d,r as f,s as p}from"./registry-CwTs2_wf.js";import{a as m,t as h}from"./events-DzptR0HR.js";import{n as g,o as _}from"./writes-DYas6y14.js";import{n as v,r as y,t as b}from"./state-C4ROSwJx.js";import{n as x,t as S}from"./icon-BU2fdh5s.js";import{n as C,r as w,t as T}from"./jsx-runtime-DeFC4CPr.js";import{a as E,i as D,n as O,r as k}from"./dismiss-cUDMGVX5.js";import{n as A,t as j}from"./scroll-area-KdMmLTEB.js";import{n as M,t as N}from"./text-input-Bi_7FU7a.js";var P;function F(){return(F=e((()=>{f(),P={button:`msui-select-button`,check:`msui-select-check`,chevron:`msui-select-chevron`,floating:`msui-select-floating`,group:`msui-select-group`,groupBody:`msui-select-groupBody`,groupChevron:`msui-select-groupChevron`,groupHead:`msui-select-groupHead`,label:`msui-select-label`,list:`msui-select-list`,listContent:`msui-select-listContent`,listScroll:`msui-select-listScroll`,menuPopover:`msui-select-menuPopover`,option:`msui-select-option`,optionLabel:`msui-select-optionLabel`,optionReason:`msui-select-optionReason`,optionText:`msui-select-optionText`,search:`msui-select-search`,select:`msui-select-select`,withSearch:`msui-select-withSearch`},d(`components/select/select.module.css`,`@layer msui.components {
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
`)})))()}function I(e){let r=y(!1),i=e.over??!0,o=n(e.value)||l(e.value)?void 0:y(e.value),s=o??b(e.value,void 0),c=t(s,t=>e.options.find(e=>e[0]===t)?.[1]??``),u,d=C(L,{label:c,open:r,size:e.size,title:e.title,"aria-label":e[`aria-label`]??e.title});return w(`span`,{class:e.class?`${P.select} ${e.class}`:P.select,ref:e=>{u=e},children:[d,C(a,{when:r,children:()=>{let t=C(R,{options:e.options,disabled:e.disabled,value:s,onPick:t=>{r.set(!1),o?.set(t),e.onChange?.(t)},onClose:()=>r.set(!1),anchor:d,...e.refocus?{refocus:e.refocus}:{},...e.search?{search:e.search}:{},floating:i,"aria-label":e[`aria-label`]??e.title});return i?C(z,{anchor:u,placement:`over`,children:t}):t}})]})}function L(e){let t=w(`button`,{type:`button`,class:P.button,"data-size":e.size??`md`,"aria-haspopup":`listbox`,"aria-label":e[`aria-label`],"data-tip":e.title,onClick:()=>e.open.set(!e.open.value),children:[C(`span`,{class:P.label,children:e.label}),C(S,{name:`chevron-down`,class:P.chevron})]});return u([e.open],()=>g(t,`aria-expanded`,String(e.open.value))),t}function R(e){let n=e.value.value,i=new r(e.value),a=new Map,o=()=>e.anchor??B(W),l=()=>e.refocus?.()??o(),d=t=>{let n=l();e.onPick(t),E(W,n)},f=()=>[...W.querySelectorAll(U)].filter(e=>!e.closest(`[hidden]`)&&!(M.value.trim()&&e.hasAttribute(`data-group-head`))),p=e=>{let t=f(),n=t[Math.max(0,Math.min(t.length-1,e))];if(n)return n.focus();let r=W.querySelector(`[role="listbox"]`)??W;r.tabIndex=-1,r.focus()},v=e.disabled===void 0?void 0:b(e.disabled,void 0),x=!1,T=([e,t,n])=>{let r=v&&k(e,t),o=w(`button`,{type:`button`,role:`option`,tabIndex:-1,class:P.option,onMouseDown:e=>{o.getAttribute(`aria-disabled`)===`true`&&e.preventDefault()},onClick:()=>{o.getAttribute(`aria-disabled`)!==`true`&&d(e)},children:[r?r.content:C(`span`,{class:P.optionLabel,children:t}),C(S,{name:`check`,class:P.check})]});r?.bind(o);let s=i.key(e);return u([s],()=>g(o,`aria-selected`,String(s.value))),A&&u([M],()=>o.hidden=!F(t,n,M.value.trim().toLowerCase())),a.set(e,o),o},k=(e,n)=>{let r=c(`msui-option`),i=t(v,t=>t?.[e]),a=document.createTextNode(``),o=C(`span`,{class:P.optionReason,id:`${r}-reason`,children:a});return{content:w(`span`,{class:P.optionText,children:[C(`span`,{class:P.optionLabel,id:`${r}-label`,children:n}),o]}),bind:e=>{g(e,`aria-labelledby`,`${r}-label`),u([i],()=>{let t=i.value,n=e.getAttribute(`aria-disabled`)===`true`;g(e,`aria-disabled`,t!==void 0&&`true`),g(e,`aria-describedby`,t!==void 0&&`${r}-reason`),g(e,`data-tip`,t??!1),o.hidden=t===void 0,_(a,t??``),!n&&t!==void 0&&x&&h(W)===e&&p(0)})}}},A=e.options.length>=12,M=y(``),F=(e,t,n)=>!n||e.toLowerCase().includes(n)||!!t&&t.toLowerCase().includes(n),I=new Map,L=[];for(let t of e.options)t[2]?I.has(t[2])?I.get(t[2]).push(t):I.set(t[2],[t]):L.push(t);let R=(e,t)=>{let r=y(t.some(e=>e[0]===n)),i=w(`button`,{type:`button`,tabIndex:-1,class:P.groupHead,"data-group-head":``,onClick:()=>r.set(!r.value),children:[C(`span`,{children:e}),C(S,{name:`chevron-down`,class:P.groupChevron})]}),a=C(`div`,{class:P.groupBody,children:t.map(T)}),o=w(`div`,{class:P.group,role:`group`,"aria-label":e,children:[i,a]});return u([r,M],()=>{let n=M.value.trim().toLowerCase(),s=!n||t.some(t=>F(t[1],e,n));o.hidden=!s;let c=n?s:r.value;g(i,`aria-expanded`,String(c)),a.hidden=!c}),o},z=A?C(N,{search:!0,value:M,onInput:e=>M.set(e),onSubmit:()=>f().find(e=>e.getAttribute(`role`)===`option`)?.click(),placeholder:e.search??H.search,"aria-label":[e.search??H.search,e[`aria-label`]].filter(Boolean).join(` `)}):void 0,V=w(j,{class:z?P.listScroll:P.list,contentClass:P.listContent,chain:!e.floating,role:`listbox`,"aria-label":e[`aria-label`],children:[L.map(T),[...I].map(([e,t])=>R(e,t))]}),W=z?w(`div`,{class:`${P.list} ${P.withSearch}`,children:[C(`div`,{class:P.search,children:z}),V]}):V;return s(W,`keydown`,e=>{let t=f(),n=h(W),r=t.indexOf(n);if(z&&n===z){if(e.key!==`ArrowDown`)return}else if(z&&e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.metaKey&&!e.altKey){z.focus();return}if(e.key===`ArrowDown`)p(r+1);else if(e.key===`ArrowUp`&&r===0&&z)z.focus();else if(e.key===`ArrowUp`)p(r-1);else if(e.key===`Home`)p(0);else if(e.key===`End`)p(t.length-1);else return;e.preventDefault(),e.stopPropagation()}),x=!0,queueMicrotask(()=>{let e=n===void 0?void 0:a.get(n);e&&!e.closest(`[hidden]`)&&!e.matches(`[aria-disabled="true"]`)?e.focus():p(0)}),O({layer:()=>W,anchor:()=>o(),tab:!0,close:()=>e.onClose(),refocus:()=>l(),...e.refocus?{ownsKey:t=>{let n=e.refocus?.();return!!n&&m(t,n)||D(t,o())}}:{}}),W}function z(e){let t=e.placement??`below`,n=t===`left`||t===`right`,r=e.gap??2,i=e.shift??0,a=C(`div`,{class:P.floating,"attr:popover":`manual`,"data-placement":t,"data-column":e.column?``:void 0,children:e.children});W.set(a,e.anchor);let c=-1,l=-1,u,d=()=>{let o=e.anchor.getBoundingClientRect(),s=!n&&e.column?.isConnected?e.column.getBoundingClientRect():void 0;s&&s.width!==l?(l=s.width,a.style.width=`${s.width}px`):!s&&!n&&o.width!==c&&(c=o.width,a.style.minWidth=`${o.width}px`);let d=a.offsetHeight,f=a.offsetWidth,p,m,h=`over`;if(n){let n=window.innerWidth-o.right,a=t===`right`?n>=f+8||n>=o.left:!(o.left>=f+8||o.left>=n);m=a?o.right+r:o.left-r-f,h=a?`right`:`left`,p=e.align===`end`?o.bottom-d+i:o.top-i}else{if(t===`over`)u===void 0&&(u=V(a,o)),p=o.top+u;else{let e=window.innerHeight-o.bottom,n=e>=d+8||e>=o.top,i=o.top>=d+8||o.top>=e,a=t===`above`?!i:n;p=a?o.bottom+r:o.top-d-r,h=a?`below`:`above`}m=s?s.left:e.align===`end`?o.right-f+i:o.left-i}a.dataset.side!==h&&(a.dataset.side=h);let g=(o.width>0||o.height>0)&&(o.bottom<=0||o.top>=window.innerHeight||o.right<=0||o.left>=window.innerWidth);a.hidden!==g&&(a.hidden=g),a.style.left=`${Math.max(8,Math.min(m,window.innerWidth-8-f))}px`,a.style.top=`${Math.max(4,Math.min(p,window.innerHeight-8-d))}px`};queueMicrotask(()=>{a.isConnected&&(a.showPopover?.(),d(),(a.querySelector(`[aria-selected="true"]:not([aria-disabled="true"])`)??a.querySelector(U)??a.querySelector(`[role="listbox"][tabindex]`))?.focus({preventScroll:!0}))}),s(window,`scroll`,e=>{m(e,a)||d()},{capture:!0}),s(window,`resize`,d);let f=o(a,()=>{a.isConnected&&d()});return f?.observe(e.anchor),e.column&&f?.observe(e.column),a}function B(e){let t=e.closest(`[popover]`);return t?W.get(t):void 0}function V(e,t){let n=e.querySelector(`[aria-selected="true"]`)??e.querySelector(`[role=option]`);if(!n)return t.height+2;let r;for(let t=n.parentElement;t&&t!==e;t=t.parentElement)if(t.scrollHeight>t.clientHeight+1){r=t;let e=t.getBoundingClientRect(),i=n.getBoundingClientRect();t.scrollTop+=i.top-e.top-(e.height-i.height)/2;break}let i=n.getBoundingClientRect(),a=e.getBoundingClientRect(),o=t.height/2-(i.top-a.top+i.height/2);if(r){let e=t.top+o,n=e<4?e-4:Math.max(0,e+a.height-(window.innerHeight-8));if(n!==0){let e=r.scrollTop;r.scrollTop=e-n,o+=r.scrollTop-e}}return o}var H,U,W;function G(){return(G=e((()=>{i(),p(),v(),x(),k(),A(),M(),F(),T(),H={search:`Search`},U=`[role="option"]:not([aria-disabled="true"]), [data-group-head]`,W=new WeakMap})))()}export{G as a,L as i,R as n,P as o,I as r,F as s,z as t};