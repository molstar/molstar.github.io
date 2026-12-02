import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{g as n,i as r}from"./object-dwjyKTg3.js";import{l as i}from"./model-BxDlfbum.js";import{n as a,t as o}from"./reactive-CC9dIcdU.js";import{t as s}from"./color-D0cyPC7Z.js";import{t as c}from"./color-CrphnAjI.js";import{r as l,t as u}from"./match-DONPvtOV.js";import{c as d,i as f,s as p}from"./keys-CtsZbzPh.js";import{n as m,t as h}from"./params-form-Okq4NrQz.js";import{B as g,F as _,H as v,J as y,N as b,P as x,S as ee,et as S,f as C,it as w,lt as T,m as te,n as E,nt as ne,r as D,s as O,v as k,x as re}from"./registry-CwTs2_wf.js";import{a as ie}from"./frame-BiimKDba.js";import{a as ae,i as A,n as j,o as M}from"./writes-DYas6y14.js";import{n as N,r as P}from"./state-C4ROSwJx.js";import{n as F,t as I}from"./icon-BU2fdh5s.js";import{i as oe,n as se}from"./button-DQVqugRL.js";import{n as L,r as R,t as z}from"./jsx-runtime-DeFC4CPr.js";import{i as ce,r as B}from"./params-form-Cq6WLdXL.js";import{n as V,t as le}from"./scroll-area-KdMmLTEB.js";import{a as ue,r as de}from"./select-4A6YXplx.js";import{i as fe,r as pe}from"./virtual-list-bmbM5Lxj.js";import{r as H,t as me}from"./expandable-Bgh7zUFO.js";function U(e,t,n={}){if(t.width<=0||t.height<=0)return;let r=t.width<(n.narrowBelow??0),i=n.gutter??16,a=r?t.width:Math.max(0,Math.min(n.width??560,t.width-2*i));return{left:Math.round(t.left-e.left+(t.width-a)/2),top:Math.round(t.top-e.top+(r?0:t.height*(n.topShare??.12))),width:Math.round(a)}}function W(e,t,n,r={},i=30){let{scrim:a,target:o}=e(),s=U(a,o,r);s?t(s):i>0&&n(()=>W(e,t,n,r,i-1))}var G;function K(){return(K=e((()=>{D(),G={ask:`msui-command-menu-ask`,askKeys:`msui-command-menu-askKeys`,askLabel:`msui-command-menu-askLabel`,askSlot:`msui-command-menu-askSlot`,askText:`msui-command-menu-askText`,caption:`msui-command-menu-caption`,crumb:`msui-command-menu-crumb`,detail:`msui-command-menu-detail`,empty:`msui-command-menu-empty`,head:`msui-command-menu-head`,headLine:`msui-command-menu-headLine`,headSlot:`msui-command-menu-headSlot`,input:`msui-command-menu-input`,list:`msui-command-menu-list`,listContent:`msui-command-menu-listContent`,menu:`msui-command-menu-menu`,message:`msui-command-menu-message`,rest:`msui-command-menu-rest`,row:`msui-command-menu-row`,rowEnd:`msui-command-menu-rowEnd`,rowMeta:`msui-command-menu-rowMeta`,rowSlot:`msui-command-menu-rowSlot`,rowThumb:`msui-command-menu-rowThumb`,rowTitle:`msui-command-menu-rowTitle`,scrim:`msui-command-menu-scrim`,shared:`msui-command-menu-shared`,sharedOption:`msui-command-menu-sharedOption`,sharedTitle:`msui-command-menu-sharedTitle`,srOnly:`msui-command-menu-srOnly`,tail:`msui-command-menu-tail`,through:`msui-command-menu-through`},E(`components/command-menu/command-menu.module.css`,`@layer msui.components {
.msui-command-menu-scrim.msui-command-menu-through {
  pointer-events: none;
  background: none;

  & > * {
    pointer-events: auto;
  }
}

.msui-command-menu-scrim {
  z-index: var(--msui-z-dialog);
  padding: 12vh clamp(0px, calc((100% - 560px) / 2), var(--msui-space-4)) var(--msui-space-4);
  background: color-mix(in oklab, var(--msui-bg), transparent 70%);
  justify-content: center;
  align-items: flex-start;
  display: flex;
  position: absolute;
  inset: 0;

  &[data-placement="anchored"], &[data-placement="within"] {
    padding: 0;
  }
}

.msui-command-menu-menu {
  --msui-icon-size: var(--msui-icon-sm);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface);
  width: min(560px, 100%);
  max-height: min(480px, 76vh);
  box-shadow: inset 0 0 0 1px var(--msui-line),
    var(--msui-shadow-overlay);
  color: var(--msui-text);
  font: var(--msui-text-sm) / var(--msui-leading-sm) var(--msui-font-sans);
  flex-direction: column;
  display: flex;
  overflow: hidden;
}

.msui-command-menu-head {
  grid-template-columns: var(--msui-icon-slot) minmax(0, 1fr);
  column-gap: var(--msui-icon-gap);
  min-height: calc(10 * var(--msui-unit));
  padding: var(--msui-space-2) var(--msui-inset);
  border-bottom: 1px solid var(--msui-line);
  flex: none;
  align-items: start;
  display: grid;
}

.msui-command-menu-headSlot {
  --msui-icon-size: var(--msui-icon);
  width: var(--msui-icon-slot);
  height: var(--msui-row);
  color: var(--msui-text-muted);
  justify-content: center;
  align-items: center;
  display: inline-flex;
}

.msui-command-menu-headLine {
  align-items: center;
  gap: var(--msui-space-1);
  min-width: 0;
  height: var(--msui-row);
  display: flex;
}

.msui-command-menu-input {
  min-width: 0;
  height: var(--msui-row);
  color: var(--msui-text);
  font: var(--msui-text-sm) / var(--msui-leading-sm) var(--msui-font-sans);
  background: none;
  border: 0;
  outline: none;
  flex: 1;
  padding: 0;

  &::placeholder {
    color: var(--msui-text-subtle);
  }
}

.msui-command-menu-crumb {
  align-items: center;
  gap: var(--msui-space-1);
  height: var(--msui-control-height);
  padding-inline: var(--msui-space-1);
  border-radius: var(--msui-radius-md);
  color: var(--msui-text-muted);
  white-space: nowrap;
  flex: none;
  display: inline-flex;

  &:hover {
    background: var(--msui-control-hover);
    color: var(--msui-text);
  }
}

.msui-command-menu-message {
  padding: var(--msui-space-1) var(--msui-inset);
  color: var(--msui-text-muted);
  margin: 0;
}

.msui-command-menu-detail {
  padding: var(--msui-space-1) var(--msui-inset);
  border-top: 1px solid var(--msui-line);
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  overflow-wrap: anywhere;
  flex: none;
  margin: 0;
}

.msui-command-menu-list {
  flex: auto;
  min-height: 0;

  &:has(.msui-command-menu-listContent:empty) {
    display: none;
  }
}

.msui-command-menu-listContent {
  padding: var(--msui-space-1) var(--msui-surface-pad);
  align-content: start;
  display: grid;
}

.msui-command-menu-empty {
  padding: var(--msui-space-5) var(--msui-inset);
  color: var(--msui-text-subtle);
  text-align: center;
  margin: 0;
}

.msui-command-menu-rest {
  pointer-events: none;
}

.msui-command-menu-caption {
  height: var(--msui-row);
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  align-items: flex-end;
  padding-block-end: var(--msui-space-1);
  padding-inline-start: calc(var(--msui-inner) + var(--msui-icon-slot) + var(--msui-icon-gap));
  display: flex;
}

.msui-command-menu-row {
  grid-template-columns: var(--msui-icon-slot) minmax(max-content, 1fr) minmax(0, auto) auto;
  column-gap: var(--msui-icon-gap);
  height: var(--msui-row);
  padding-inline: var(--msui-inner);
  border-radius: var(--msui-radius-md);
  color: var(--msui-text);
  cursor: default;
  align-items: center;
  display: grid;

  &[aria-selected="true"] {
    background: var(--msui-control-hover);
  }

  &[aria-selected="true"] .msui-command-menu-rowMeta {
    color: var(--msui-text-muted);
  }

  &[aria-disabled="true"] {
    color: var(--msui-text-subtle);
  }
}

.msui-command-menu-rowThumb {
  width: var(--msui-icon-slot);
  height: var(--msui-icon-slot);
  border-radius: var(--msui-radius-sm);
  object-fit: cover;
}

.msui-command-menu-rowSlot {
  width: var(--msui-icon-slot);
  height: var(--msui-icon);
  color: var(--msui-text-muted);
  justify-content: center;
  align-items: center;
  display: inline-flex;
}

.msui-command-menu-rowTitle {
  white-space: nowrap;

  & mark {
    color: var(--msui-accent);
    font-weight: var(--msui-weight-strong);
    background: none;
  }

  &[data-current] {
    color: var(--msui-accent);
  }
}

.msui-command-menu-tail {
  color: var(--msui-text-muted);
  margin-inline-start: var(--msui-space-1);
}

.msui-command-menu-rowMeta {
  text-align: end;
  text-overflow: ellipsis;
  min-width: 0;
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
  white-space: nowrap;
  padding-inline-start: var(--msui-space-2);
  overflow: hidden;
}

.msui-command-menu-rowEnd {
  color: var(--msui-text-subtle);
  align-items: center;
  margin-inline-start: var(--msui-space-2);
  display: inline-flex;
}

.msui-command-menu-shared {
  align-items: center;
  gap: var(--msui-space-1);
  min-height: var(--msui-header);
  padding-inline: calc(var(--msui-inset) + var(--msui-icon-slot) + var(--msui-icon-gap)) var(--msui-inset);
  border-bottom: 1px solid var(--msui-line);
  flex: none;
  display: flex;
}

.msui-command-menu-sharedTitle {
  color: var(--msui-text-subtle);
  margin-inline-end: var(--msui-space-2);
}

.msui-command-menu-sharedOption {
  height: var(--msui-control-height);
  padding-inline: var(--msui-control-inset);
  border-radius: var(--msui-radius-md);
  color: var(--msui-text-muted);
  white-space: nowrap;

  &:hover {
    background: var(--msui-control-hover);
    color: var(--msui-text);
  }

  &[aria-pressed="true"] {
    background: var(--msui-control);
    color: var(--msui-accent);
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }
}

.msui-command-menu-ask {
  grid-template-columns: var(--msui-icon-slot) auto minmax(0, 1fr) auto;
  column-gap: var(--msui-icon-gap);
  height: var(--msui-row);
  margin: 0 var(--msui-surface-pad) var(--msui-space-1);
  padding-inline: var(--msui-inner);
  border-radius: var(--msui-radius-md);
  color: var(--msui-text);
  text-align: left;
  flex: none;
  align-items: center;
  display: grid;

  &:hover, &[data-default] {
    background: var(--msui-control-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }

  &[data-setup] {
    grid-template-columns: var(--msui-icon-slot) minmax(0, 1fr);
    color: var(--msui-text-muted);
  }
}

.msui-command-menu-askSlot {
  width: var(--msui-icon-slot);
  color: var(--msui-accent);
  justify-content: center;
  align-items: center;
  display: inline-flex;

  [data-setup] > & {
    color: var(--msui-text-subtle);
  }
}

.msui-command-menu-askLabel {
  white-space: nowrap;
}

.msui-command-menu-askText {
  color: var(--msui-text-muted);
  white-space: nowrap;
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  padding-inline-start: var(--msui-space-2);
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;
}

.msui-command-menu-askKeys {
  color: var(--msui-text-subtle);
  font: inherit;
  font-size: var(--msui-text-xs);
}

.msui-command-menu-srOnly {
  clip-path: inset(50%);
  white-space: nowrap;
  width: 1px;
  height: 1px;
  position: absolute;
  overflow: hidden;
}
}
`)})))()}var q;function J(){return(J=e((()=>{D(),q={cap:`msui-command-menu-footer-cap`,capMore:`msui-command-menu-footer-capMore`,footer:`msui-command-menu-footer-footer`,hint:`msui-command-menu-footer-hint`,keys:`msui-command-menu-footer-keys`},E(`components/command-menu/footer.module.css`,`@layer msui.components {
.msui-command-menu-footer-footer {
  align-items: center;
  column-gap: var(--msui-space-4);
  row-gap: var(--msui-space-1);
  min-height: var(--msui-header);
  padding: var(--msui-space-1) var(--msui-inner);
  box-shadow: 0 -1px 0 var(--msui-line);
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  flex-wrap: wrap;
  flex: none;
  display: flex;
  position: relative;
}

.msui-command-menu-footer-hint {
  align-items: center;
  gap: var(--msui-space-1);
  white-space: nowrap;
  display: inline-flex;
}

.msui-command-menu-footer-keys {
  font: inherit;
  gap: 1px;
  display: inline-flex;
}

.msui-command-menu-footer-cap {
  min-width: var(--msui-icon);
  height: var(--msui-icon);
  padding-inline: var(--msui-space-1);
  border-radius: var(--msui-radius-sm);
  background: var(--msui-surface-sunken);
  box-shadow: inset 0 0 0 1px var(--msui-line);
  color: var(--msui-text-muted);
  font-family: var(--msui-font-sans);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  white-space: nowrap;
  place-items: center;
  display: inline-grid;
}

.msui-command-menu-footer-capMore {
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
  white-space: nowrap;
}
}
`)})))()}function Y(e){let t=typeof e.keys==`string`?[e.keys]:f(e.keys,e.mac);return R(`kbd`,{class:e.class?`${q.keys} ${e.class}`:q.keys,title:e.title,children:[t.map(e=>L(`kbd`,{class:q.cap,children:e})),e.more?L(`span`,{class:q.capMore,children:`+${e.more}`}):null]})}function he(e){return L(`div`,{class:q.footer,children:e.hints.map(([e,t])=>R(`span`,{class:q.hint,children:[L(Y,{keys:e}),` `,t]}))})}function X(){return(X=e((()=>{d(),J(),z()})))()}function ge(e){switch(e.kind){case`caption`:return`caption:${e.label}`;case`group`:return`group:${e.group.id}:${e.index}`;case`item`:return`item:${e.item.id}:${e.item.label}:${e.index}`;case`match`:return`match:${e.match.command.id}:${e.match.preset?.id??``}:${e.index}:${e.tail??``}`}}function _e(e,t){if(e.kind===`caption`||t.kind===`caption`)return e.kind===`caption`&&t.kind===`caption`&&e.label===t.label;if(e.kind!==t.kind||e.index!==t.index)return!1;if(e.kind===`group`)return e.group===t.group;if(e.kind===`item`)return e.item===t.item;let n=t;return e.match.command===n.match.command&&e.match.preset===n.match.preset&&e.match.blocked===n.match.blocked&&e.tail===n.tail}function Z(e,t,n){return j(e,`aria-selected`,String(t)),t&&!n&&queueMicrotask(()=>e.scrollIntoView?.({block:`nearest`})),t}function ve(e){let t=e.manager.groupPath(e.group.parent).map(e=>e.title),n=R(`div`,{id:e.id,class:G.row,role:`option`,onClick:()=>e.onPick(),onPointerMove:()=>e.onHover(),children:[L(`span`,{class:G.rowSlot,children:L(I,{name:e.group.icon??`list-tree`})}),L(`span`,{class:G.rowTitle,children:e.group.title}),L(`span`,{class:G.rowMeta,title:t.join(` › `)||void 0,children:t.join(` › `)}),L(`span`,{class:G.rowEnd,children:L(I,{name:`chevron-right`})})]}),r=!1;return w([e.selected],()=>{r=Z(n,e.selected.value,r)}),n}function ye(e){let{item:t}=e,n=R(`div`,{id:e.id,class:G.row,role:`option`,onClick:()=>e.onPick(),onPointerMove:()=>e.onHover(),children:[L(`span`,{class:G.rowSlot,children:t.icon?L(I,{name:t.icon}):null}),L(`span`,{class:G.rowTitle,children:t.label}),L(`span`,{class:G.rowMeta,title:t.detail||void 0,children:t.detail??``}),L(`span`,{})]}),r=!1;return w([e.selected],()=>{r=Z(n,e.selected.value,r)}),n}function be(e){let{manager:t,query:n}=e,{match:r,tail:i}=e.row,a=r.command,o=r.preset?`${a.title.replace(/…$/,``)} ${r.preset.title}`:a.title,s=t.shortcuts(a),c=s[0],l=r.preset?r.preset.thumbnail??a.thumbnail:a.thumbnail,u=r.preset?r.preset.description??a.description:a.description,d=r.blocked??(e.path.length?e.path.join(` › `):u??(e.inGroup?``:a.category)),f=document.createElement(`span`),m=document.createTextNode(d),h=R(`div`,{id:e.id,class:G.row,role:`option`,"aria-disabled":r.blocked?`true`:void 0,"aria-description":u,"data-thumbnail":l?``:void 0,onClick:()=>e.onPick(),onPointerMove:()=>e.onHover(),children:[L(`span`,{class:G.rowSlot,children:l?L(`img`,{class:G.rowThumb,src:l,alt:``}):a.icon?L(I,{name:a.icon}):null}),R(`span`,{class:G.rowTitle,children:[f,i?L(`span`,{class:G.tail,children:i}):null]}),L(`span`,{class:G.rowMeta,title:d||void 0,children:m}),c?L(Y,{keys:c,class:G.rowEnd,more:s.length-1,title:s.length>1?s.map(e=>p(e)).join(` or `):void 0}):L(`span`,{})]}),g=!1,_=!!a.count&&!r.preset&&!r.blocked,v=[e.selected];_&&v.push(t.browsing),w(v,()=>{if(g=Z(h,e.selected.value,g),_){let e=t.browsing.value,n=(e?.id===a.id?e.count:void 0)??d;M(m,n),m.parentElement?.setAttribute(`title`,n)}});let y,b=e=>{e!==y&&(y=e,xe(f,o,e))};return i?b(``):w([n],()=>b(n.value)),h}function xe(e,t,n){let r=new Set(l(t,n));if(!r.size){e.textContent=t;return}let i=[],a=``,o=!1,s=()=>{if(a){if(o){let e=document.createElement(`mark`);e.textContent=a,i.push(e)}else i.push(document.createTextNode(a));a=``}};for(let e=0;e<t.length;e++){let n=r.has(e);n!==o&&(s(),o=n),a+=t[e]}s(),e.replaceChildren(...i)}function Se(){return(Se=e((()=>{O(),F(),K(),d(),X(),z()})))()}function Ce(e){let{manager:t}=e,n=P(e.initial??``),r=ne(n.value),o=()=>{r.latest!==r.value&&ie()},s=P(e.group),c=P(0),l=P(!1),u=e=>{c.set(e),l.set(!0)},d=P(void 0),f=ee(`msui-command-list`),m=e=>`${f}-${e}`,h=[...e.prefixes??[],Oe(e,e=>U(e))],C=e=>h.find(t=>e.startsWith(t.char)),te=fe(e=>`${s.value??``}|${r.value.trim()?`s`:`b`}|${ge(e)}`,_e),E=h.flatMap(e=>e.changed?[e.changed]:[]),D=i([r,s,t.commands,t.groups,t.context,...E],(e,n)=>te(we(t,C,e,n)),(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n])),O=[],k=()=>O.filter(e=>e.kind!==`caption`);S(D,e=>{O=e,c.value>=k().length&&c.set(0)});let re=i([r,D],(e,t)=>!!e.trim()&&!C(e)&&!t.some(e=>e.kind!==`caption`)),A=P({n:Q}),N=i([D,A],(e,t)=>{let n=t.of===e?t.n:Q;return e.length<=n?e:e.slice(0,n)},(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n])),F=i([D,N],(e,t)=>(e.length-t.length)*24),oe=e=>{let t=A.value,n=t.of===O?t.n:Q;e>n&&n<O.length&&A.set({of:O,n:Math.max(e,n+Q)})};S(c,e=>{let t=O.findIndex(t=>t.kind!==`caption`&&t.index===e);t>=0&&oe(t+1)});let se=new a(c.asReadonly);S(i([c,D,l],(e,t,n)=>{if(!n)return;let r=t.find(t=>t.kind===`match`&&t.index===e);return r?.kind===`match`&&!r.match.preset&&!r.tail&&!r.match.blocked?r.match.command.id:void 0}),e=>t.browse(e)),T(()=>t.browse(void 0));let z=P(void 0),ce=`${f}-detail`,B=()=>{let e=D.value.find(e=>e.kind===`match`&&e.index===c.value);if(e?.kind!==`match`)return z.set(void 0);let n=e.match.command,r=(e.match.preset?e.match.preset.description??n.description:n.description)||``,i=t.browsing.value,a=!!e.match.blocked||Te(t,n.group,s.value).length>0||i?.id===n.id&&i.count!==void 0&&!e.match.preset,o=document.getElementById(m(e.index))?.querySelector(`.${G.rowMeta}`),l=!!o&&o.scrollWidth-o.clientWidth>1;z.set(r&&(a||l)?r:void 0)},V=0,ue=typeof requestAnimationFrame==`function`;w([c,D,t.browsing,s],()=>{B(),ue&&(cancelAnimationFrame(V),V=requestAnimationFrame(()=>B()))}),T(()=>ue&&cancelAnimationFrame(V));let de=i([s,t.groups],e=>[...t.groupPath(e)].reverse().find(e=>e.shared)),pe=i([c,D],(e,t)=>t.some(e=>e.kind!==`caption`)?m(e):void 0),H=P(``),me=_(()=>{if(!r.value.trim())return H.set(``);let t=0;for(let e of D.value)e.kind!==`caption`&&t++;if(t)return H.set(t===1?`1 result`:`${t} results`);H.set(e.assistant?`No command matches: ask the assistant.`:`Nothing matches.`)});S(D,()=>me.start(400));let U=e=>{n.set(e),r.offer(e),o(),Z.value=e,c.set(0),l.set(!1),d.set(void 0)},W=e=>{s.set(e),U(``)},K=()=>{let r=e.assistant;if(!r)return;if(!r.ready()){r.setup(),e.onClose();return}let i=n.value.trim();if(!i||C(n.value))return;let a=r.propose(i);if(a){e.onPropose(i);let n=t.open(a.command,a.tail);n.kind===`blocked`?d.set(n.reason):n.kind===`ran`&&e.onClose()}else r.ask(i),e.onClose()},q=n=>{if(o(),n.kind===`group`)return W(n.group.id);if(n.kind===`item`){let r=n.item.run();if(r&&typeof r==`object`)return U(r.text);!r&&!t.active.value&&e.onClose();return}if(n.match.blocked)return d.set(n.match.blocked);let r=t.open(n.match.command.id,n.tail,n.match.preset?.id);r.kind===`blocked`?d.set(r.reason):r.kind===`ran`&&e.onClose()},J=e.placement===`anchored`?e.group:void 0,Y=()=>{let e=t.groupPath(s.value);return!e.length||J!==void 0&&s.value===J?!1:(W(e[e.length-2]?.id),!0)},X=i([n,s],(e,n)=>{let r=C(e);return r?r.placeholder??r.title:n===void 0?`Search commands, or type ? for help`:`Search in ${t.groupPath(n).pop()?.title}`}),Z=L(`input`,{class:G.input,type:`text`,role:`combobox`,"aria-expanded":`true`,"aria-controls":f,"aria-autocomplete":`list`,"aria-describedby":i(z,e=>e?ce:void 0),"aria-label":`Command`,autocomplete:`off`,spellcheck:!1,onInput:e=>{n.set(e.currentTarget.value),r.offer(e.currentTarget.value),c.set(0),l.set(!1),d.set(void 0)},onKeyDown:t=>{if(t.isComposing||t.key===`Process`)return;o();let n=k().length,r=!t.currentTarget.value;if(t.key===`ArrowDown`||t.key===`ArrowUp`)t.preventDefault(),n&&u((c.value+(t.key===`ArrowDown`?1:n-1))%n);else if(t.key===`Enter`){t.preventDefault();let e=k()[c.value];t.metaKey||t.ctrlKey?K():e?q(e):K()}else if(t.key===`ArrowRight`&&r){let e=k()[c.value];e?.kind===`group`&&(t.preventDefault(),W(e.group.id))}else(t.key===`Backspace`||t.key===`ArrowLeft`)&&r?Y()&&t.preventDefault():t.key===`Escape`&&(t.preventDefault(),t.stopPropagation(),e.onClose())}});queueMicrotask(()=>Z.focus()),w([pe,X,n],()=>{j(Z,`aria-activedescendant`,pe.value),j(Z,`placeholder`,X.value),Z.value!==n.value&&(Z.value=n.value)});let xe=document.createTextNode(``);return w([H],()=>M(xe,H.value)),R(y,{children:[R(`div`,{class:G.head,children:[L(`span`,{class:G.headSlot,children:L(I,{name:`search`})}),R(`span`,{class:G.headLine,children:[L(g,{each:i(s,e=>t.groupPath(e)),children:e=>R(`button`,{type:`button`,class:G.crumb,onClick:()=>W(e.id),children:[e.title,L(I,{name:`chevron-right`})]})}),Z]})]}),L(v,{when:de,children:e=>L(De,{manager:t,group:e})}),L(v,{when:d,children:e=>L(`p`,{class:G.message,role:`alert`,children:e})}),L(`span`,{class:G.srOnly,role:`status`,"aria-live":`polite`,children:xe}),R(le,{class:G.list,contentClass:G.listContent,id:f,role:`listbox`,"aria-label":`Commands`,viewportRef:e=>{b(e,()=>B()),x(e,`scroll`,()=>oe(Math.ceil((e.scrollTop+2*e.clientHeight)/24)),{passive:!0})},children:[L(g,{each:N,fallback:()=>L(`p`,{class:G.empty,children:e.assistant?`No command matches: ask the assistant.`:`Nothing matches.`}),children:e=>{if(e.kind===`caption`)return L(`div`,{class:G.caption,role:`presentation`,children:e.label});let n=e.index,i={id:m(n),selected:se.key(n),onPick:()=>q(e),onHover:()=>u(n)};return e.kind===`group`?L(ve,{...i,manager:t,group:e.group}):e.kind===`item`?L(ye,{...i,item:e.item}):L(be,{...i,manager:t,row:e,path:Te(t,e.match.command.group,s.value),inGroup:s.value!==void 0||!r.value.trim(),query:r})}}),L(v,{when:i(F,e=>e>0),children:()=>{let e=L(`div`,{class:G.rest,role:`presentation`});return w([F],()=>ae(e,`height`,`${F.value}px`)),e}})]}),L(v,{when:z,children:e=>L(`p`,{id:ce,class:G.detail,"data-menu-detail":``,children:e})}),e.assistant?L(Ee,{assistant:e.assistant,text:i(n,e=>C(e)?``:e.trim()),unmatched:re,onAsk:()=>{!e.assistant?.ready()||n.value.trim()?K():Z.focus()}}):null,L(he,{hints:[[`↑↓`,`move`],[`↵`,`run`],...e.assistant?.ready()?[[p({key:`Enter`,mod:!0}),`ask`]]:[],[`→`,`open group`],[`?`,`help`],[`esc`,`close`]]})]})}function we(e,t,n,r){let i=[],a=0,o=e=>{e.kind!==`caption`&&(e.index=a++),i.push(e)},s=t(n);if(s){for(let e of s.items(n.slice(s.char.length).trimStart()))o({kind:`item`,item:e,index:0});return i}if(!n.trim()){let{groups:t,commands:n}=e.children(r),a=r===void 0?e.query(``):void 0,s=a?.suggested??[],c=a?.recent??[];if(s.length){o({kind:`caption`,label:`Suggested`});for(let e of s)o({kind:`match`,match:e,index:0})}if(c.length){o({kind:`caption`,label:`Recent`});for(let e of c)o({kind:`match`,match:e,index:0})}r===void 0&&t.length&&o({kind:`caption`,label:`Browse`});for(let e of t)o({kind:`group`,group:e,index:0});if(r!==void 0){let e=new Set(n.map(e=>e.command.category)),t;for(let r of n)e.size>1&&r.command.category!==t&&(t=r.command.category,o({kind:`caption`,label:t})),o({kind:`match`,match:r,index:0});return i}let l=new Set([...s,...c].map(e=>e.command)),u=new Map;for(let e of n){if(l.has(e.command))continue;let t=u.get(e.command.category);t?t.push(e):u.set(e.command.category,[e])}for(let[e,t]of u){o({kind:`caption`,label:e});for(let e of t)o({kind:`match`,match:e,index:0})}return i}let c=e.query(n),l=t=>r===void 0||e.inGroup(t.command,r);c.direct&&l(c.direct)&&o({kind:`match`,match:c.direct,tail:c.direct.tail,index:0});for(let t of e.groups.value)t.id===r||(u(t.title,n)??-1)<0||(r===void 0||e.groupPath(t.id).some(e=>e.id===r))&&o({kind:`group`,group:t,index:0});for(let e of c.matches)e.command!==c.direct?.command&&l(e)&&o({kind:`match`,match:e,index:0});return i}function Te(e,t,n){let r=e.groupPath(t),i=n===void 0?-1:r.findIndex(e=>e.id===n);return r.slice(i+1).map(e=>e.title)}function Ee(e){if(!e.assistant.ready())return R(`button`,{type:`button`,class:G.ask,"data-setup":``,onClick:()=>e.onAsk(),children:[L(`span`,{class:G.askSlot,children:L(I,{name:`sparkles`})}),L(`span`,{class:G.askText,children:`Set up an assistant to ask in your words`})]});let t=document.createTextNode(``),n=document.createTextNode(``),r=R(`button`,{type:`button`,class:G.ask,onClick:()=>e.onAsk(),children:[L(`span`,{class:G.askSlot,children:L(I,{name:`sparkles`})}),L(`span`,{class:G.askLabel,children:`Ask the assistant`}),L(`span`,{class:G.askText,children:t}),L(`kbd`,{class:G.askKeys,children:n})]});return w([e.text,e.unmatched],()=>{let i=e.text.value,a=e.unmatched.value;j(r,`data-default`,a),M(t,i?`“${i}”`:`describe what you want, in your words`),M(n,a?`↵`:p({key:`Enter`,mod:!0}))}),r}function De(e){let{manager:t,group:n}=e,r=n.shared,a=i(t.shared,()=>t.sharedValue(n.id)),o=[],s=R(`div`,{class:G.shared,role:`group`,"aria-label":`${n.title}: ${r.title}`,children:[L(`span`,{class:G.sharedTitle,children:r.title}),r.options.map(([e,r])=>L(`button`,{type:`button`,class:G.sharedOption,ref:e=>o.push(e),onClick:()=>t.setShared(n.id,e),children:r}))]});return w([a],()=>{for(let e=0;e<o.length;e++)j(o[e],`aria-pressed`,a.value===r.options[e][0]?`true`:`false`)}),s}function Oe(e,t){return{char:`?`,title:`Help`,placeholder:`Prefixes and keys`,items:n=>{let r=n.toLowerCase(),i=(e.prefixes??[]).map(e=>({id:`prefix:${e.char}`,label:`${e.char.trim()}  ${e.title}`,...e.placeholder?{detail:e.placeholder}:{},icon:`command`,run:()=>(t(e.char),!0)})),a=e.help?[{id:`help:view`,label:`Keyboard and mouse`,detail:`Help`,icon:`circle-help`,run:()=>e.help?.()}]:[],o=[];for(let t of e.manager.commands.value){let n=e.manager.shortcuts(t);n.length&&o.push({id:`keys:${t.id}`,label:t.title,detail:n.map(e=>p(e)).join(` or `),icon:t.icon??`keyboard`,run:()=>e.manager.open(t.id).kind===`form`})}return[...a,...i,...o].filter(e=>!r||e.label.toLowerCase().includes(r))}}}var Q;function ke(){return(ke=e((()=>{o(),d(),O(),N(),F(),V(),pe(),K(),X(),Se(),z(),Q=24})))()}var $;function Ae(){return(Ae=e((()=>{D(),$={before:`msui-command-menu-sentence-before`,below:`msui-command-menu-sentence-below`,command:`msui-command-menu-sentence-command`,control:`msui-command-menu-sentence-control`,controlLabel:`msui-command-menu-sentence-controlLabel`,edit:`msui-command-menu-sentence-edit`,end:`msui-command-menu-sentence-end`,explanation:`msui-command-menu-sentence-explanation`,field:`msui-command-menu-sentence-field`,fieldView:`msui-command-menu-sentence-fieldView`,form:`msui-command-menu-sentence-form`,input:`msui-command-menu-sentence-input`,line:`msui-command-menu-sentence-line`,lineHint:`msui-command-menu-sentence-lineHint`,name:`msui-command-menu-sentence-name`,proposed:`msui-command-menu-sentence-proposed`,range:`msui-command-menu-sentence-range`,rangeEnd:`msui-command-menu-sentence-rangeEnd`,rangeRow:`msui-command-menu-sentence-rangeRow`,rangeValue:`msui-command-menu-sentence-rangeValue`,run:`msui-command-menu-sentence-run`,runKeys:`msui-command-menu-sentence-runKeys`,sentence:`msui-command-menu-sentence-sentence`,slot:`msui-command-menu-sentence-slot`,tail:`msui-command-menu-sentence-tail`,token:`msui-command-menu-sentence-token`,value:`msui-command-menu-sentence-value`},E(`components/command-menu/sentence.module.css`,`@layer msui.components {
.msui-command-menu-sentence-sentence {
  align-items: center;
  gap: var(--msui-space-1);
  min-width: 0;
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  flex-wrap: wrap;
  display: flex;
}

.msui-command-menu-sentence-command {
  height: var(--msui-row);
  font-weight: var(--msui-weight-strong);
  white-space: nowrap;
  align-items: center;
  margin-inline-end: var(--msui-space-1);
  display: inline-flex;
}

.msui-command-menu-sentence-field {
  align-items: center;
  gap: var(--msui-space-1);
  display: inline-flex;
}

.msui-command-menu-sentence-before {
  color: var(--msui-text-subtle);
  white-space: nowrap;
}

.msui-command-menu-sentence-token {
  height: var(--msui-row);
  border-radius: var(--msui-radius-md);
  background: var(--msui-control);
  box-shadow: inset 0 0 0 1px var(--msui-field-edge);
  align-items: center;
  display: inline-flex;

  &[data-state="missing"] {
    box-shadow: none;
    outline: 1px dashed var(--msui-line-strong);
    outline-offset: -1px;
    color: var(--msui-text-subtle);
    background: none;
    font-style: italic;
  }

  &[data-state="default"] {
    color: var(--msui-text-subtle);
  }

  &[data-proposed] {
    background: var(--msui-accent-muted);
  }

  &[data-active] {
    background: var(--msui-surface-sunken);
    box-shadow: inset 0 0 0 1px var(--msui-focus);
    outline: 0;
    font-style: normal;
  }

  &[data-error] {
    box-shadow: inset 0 0 0 1px var(--msui-danger);
  }
}

.msui-command-menu-sentence-name {
  color: var(--msui-text-subtle);
  white-space: nowrap;
  cursor: default;
  padding-inline-start: var(--msui-control-inset);
}

.msui-command-menu-sentence-token[data-named] > .msui-command-menu-sentence-value, .msui-command-menu-sentence-token[data-named] > .msui-command-menu-sentence-slot > .msui-command-menu-sentence-edit {
  padding-inline-start: var(--msui-space-1);
}

.msui-command-menu-sentence-value {
  height: 100%;
  padding-inline: var(--msui-control-inset);
  border-radius: inherit;
  color: inherit;
  font: inherit;
  white-space: nowrap;

  &:hover {
    background: var(--msui-control-hover);
  }
}

.msui-command-menu-sentence-slot, .msui-command-menu-sentence-tail {
  display: contents;
}

.msui-command-menu-sentence-edit {
  height: var(--msui-row);
  padding-inline: var(--msui-control-inset);
  align-items: center;
  display: inline-grid;

  &:after {
    content: attr(data-text) " ";
    visibility: hidden;
    white-space: pre;
    grid-area: 1 / 1;
  }

  .msui-command-menu-sentence-tail > & {
    min-width: calc(30 * var(--msui-unit));
    flex: 1;
    padding-inline: 0;
  }
}

.msui-command-menu-sentence-input {
  width: 100%;
  min-width: var(--msui-space-1);
  color: var(--msui-text);
  font: inherit;
  background: none;
  border: 0;
  outline: none;
  grid-area: 1 / 1;
  padding: 0;

  &::placeholder {
    color: var(--msui-text-subtle);
  }

  [data-state="set"] > &::placeholder {
    color: var(--msui-text);
  }

  [data-state="missing"] > &::placeholder {
    font-style: italic;
  }
}

.msui-command-menu-sentence-end {
  align-items: center;
  gap: var(--msui-space-1);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  margin-inline-start: auto;
  display: inline-flex;
}

.msui-command-menu-sentence-run {
  gap: var(--msui-space-2);
}

.msui-command-menu-sentence-runKeys > kbd {
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--msui-on-accent), transparent 50%);
  color: inherit;
  background: none;
}

.msui-command-menu-sentence-line {
  padding: var(--msui-space-1) var(--msui-inset) 0
    calc(var(--msui-inset) + var(--msui-icon-slot) + var(--msui-icon-gap));
  color: var(--msui-text-muted);
  flex: none;
  margin: 0;

  &[data-tone="error"] {
    color: var(--msui-danger);
  }

  &[data-tone="warning"] {
    color: var(--msui-warning);
  }
}

.msui-command-menu-sentence-control {
  align-items: center;
  gap: var(--msui-space-2);
  padding: var(--msui-space-1) var(--msui-inset) 0
    calc(var(--msui-inset) + var(--msui-icon-slot) + var(--msui-icon-gap));
  flex: none;
  display: flex;
}

.msui-command-menu-sentence-controlLabel {
  color: var(--msui-text-muted);
}

.msui-command-menu-sentence-explanation {
  padding: var(--msui-space-1) var(--msui-inset);
  border-top: 1px solid var(--msui-line);
  color: var(--msui-text-muted);
  white-space: pre-line;
  flex: none;
  margin: 0;
  padding-inline-start: calc(var(--msui-inset) + var(--msui-icon-slot) + var(--msui-icon-gap));
}

.msui-command-menu-sentence-lineHint {
  color: var(--msui-text-muted);
}

.msui-command-menu-sentence-rangeRow {
  grid-template-columns: auto minmax(0, 1fr) auto calc(10 * var(--msui-unit));
  column-gap: var(--msui-space-2);
  height: var(--msui-row);
  padding-inline: calc(var(--msui-inset) + var(--msui-icon-slot) + var(--msui-icon-gap)) var(--msui-inset);
  flex: none;
  align-items: center;
  margin-block-start: var(--msui-space-1);
  display: grid;
}

.msui-command-menu-sentence-range {
  width: 100%;
  accent-color: var(--msui-accent);
  margin: 0;
}

.msui-command-menu-sentence-rangeEnd {
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
}

.msui-command-menu-sentence-rangeValue {
  color: var(--msui-text);
}

.msui-command-menu-sentence-fieldView {
  padding: var(--msui-space-1) var(--msui-inset);
  flex: none;
}

.msui-command-menu-sentence-below {
  min-height: 0;
  box-shadow: 0 -1px 0 var(--msui-line);
  flex: 0 auto;
  position: relative;
  overflow-y: auto;

  & > :first-child {
    border-top: 0;
  }

  &:empty {
    display: none;
  }
}

.msui-command-menu-sentence-form {
  border-top: 1px solid var(--msui-line);
  padding: var(--msui-space-1) var(--msui-surface-pad);
}

.msui-command-menu-sentence-proposed {
  align-items: center;
  gap: var(--msui-icon-gap);
  padding: var(--msui-space-1) var(--msui-inset);
  background: var(--msui-accent-muted);
  color: var(--msui-text-muted);
  flex: none;
  margin: 0;
  display: flex;
}
}
`)})))()}function je(e){let{invocation:t}=e,n=t.state,r=i(n,e=>e.error),a=i([n,e.choices],(e,t)=>{if(e.error)return``;let n=e.text.trim();return e.status===`resolving`?`Reading “${n}”…`:e.canAssist?`Tab: the assistant reads “${n}”`:e.note?e.note:t?.hint??``}),o=document.createTextNode(``),s=L(`p`,{class:$.line,children:o});return w([a],()=>{M(o,a.value),A(s,!!a.value)}),R(y,{children:[L(v,{when:r,children:e=>R(`p`,{class:$.line,"data-tone":e.kind===`not-found`?`warning`:`error`,role:`alert`,children:[e.message,e.hint?R(`span`,{class:$.lineHint,children:[` `,e.hint]}):null]})}),s,L(v,{when:t.control,children:e=>{let n;return R(`div`,{ref:e=>{n=e},class:$.control,onMouseDown:e=>e.preventDefault(),children:[L(`span`,{class:$.controlLabel,children:e.label}),L(de,{size:`sm`,options:e.options,value:i(t.control,e=>e?.value??``),onChange:e=>t.setControl(e),"aria-label":e.label,refocus:()=>Me(n)})]})}})]})}function Me(e){for(let t=e?.parentElement;t;t=t.parentElement){let e=t.querySelector(`input[role=combobox]`);if(e)return e}return null}function Ne(e){let t=i([e.invocation.state,e.items],(e,t)=>t[e.pick]?.explanation??``),n=document.createTextNode(``),r=L(`p`,{class:$.explanation,children:n});return w([t],()=>{M(n,t.value),A(r,!!t.value)}),r}function Pe(e){let{invocation:t}=e;return L(v,{when:t.range,children:e=>{let n=t.sentence.value.find(t=>t.id===e.field),r=L(`input`,{class:$.range,type:`range`,min:String(e.min),max:String(e.max),step:e.step===void 0?`any`:String(e.step),"aria-label":n?.label??e.field,onInput:n=>t.set(e.field,Number(n.currentTarget.value),{stay:!0})}),a=document.createTextNode(``),o=i(t.sentence,t=>{let n=t.find(t=>t.id===e.field);return n?n.value??n.defaultValue:void 0});return w([o],()=>{let t=typeof o.value==`number`?o.value:e.min;r.valueAsNumber!==t&&(r.value=String(t)),M(a,String(t))}),R(`div`,{class:$.rangeRow,children:[L(`span`,{class:`${$.rangeEnd} msui-num`,children:String(e.min)}),r,L(`span`,{class:`${$.rangeEnd} msui-num`,children:String(e.max)}),L(`span`,{class:`${$.rangeValue} msui-num`,children:a})]})}})}function Fe(e){let{invocation:t}=e,n=i(t.state,e=>e.pick);return L(le,{class:G.list,contentClass:G.listContent,id:e.id,role:`listbox`,"aria-label":`Choices`,onPointerDown:e=>e.preventDefault(),onMouseDown:e=>e.preventDefault(),children:L(g,{each:e.items,children:(r,i)=>{let a=R(`div`,{class:G.row,role:`option`,onClick:()=>{t.accept(i.value),e.onTaken()},onPointerMove:()=>t.point(i.value),children:[L(`span`,{class:G.rowSlot,children:r.current?L(I,{name:`check`}):null}),L(`span`,{class:G.rowTitle,"data-current":r.current?``:void 0,children:r.label}),L(`span`,{class:G.rowMeta,title:r.detail||void 0,children:r.detail??``}),L(`span`,{})]});return w([n,i],()=>{j(a,`id`,e.optionId(i.value)),j(a,`aria-selected`,String(n.value===i.value)),n.value===i.value&&queueMicrotask(()=>a.scrollIntoView?.({block:`nearest`}))}),a}})})}function Ie(){return(Ie=e((()=>{o(),O(),F(),V(),ue(),K(),Ae(),z()})))()}var Le;function Re(){return(Re=e((()=>{D(),Le={fold:`msui-command-menu-options-fold-fold`},E(`components/command-menu/options-fold.module.css`,`@layer msui.components {
.msui-command-menu-options-fold-fold {
  border-top: 1px solid var(--msui-line);
  padding: var(--msui-space-1) var(--msui-surface-pad);
}
}
`)})))()}function ze(e){let{invocation:t}=e,n=i(t.state,e=>({params:e.params,formOnly:e.formOnly}),(e,t)=>e.params===t.params&&e.formOnly===t.formOnly),r=P(!1),a=-1;return L(v,{when:i(n,e=>e.formOnly.length?e:void 0),children:e=>{let n;if(T(()=>{let e=n?C(n.ownerDocument):null;a=n&&e&&n.contains(e)?te(n).indexOf(e):-1}),a>=0){let e=a;a=-1,queueMicrotask(()=>{(n?te(n)[e]:void 0)?.focus({preventScroll:!0})})}let o=document.createTextNode(``),s=L(`span`,{"data-options-summary":``,children:o});return w([t.options],()=>{let n=t.options.value.changed;M(o,n.length?`${n.length} changed`:``),j(s,`title`,n.length?Be(n,e.params,e.formOnly.length):void 0)}),L(`div`,{class:Le.fold,ref:e=>n=e,children:L(me,{variant:`concise`,title:`Options`,trailing:s,open:r,children:()=>{let n={};for(let t of e.formOnly)n[t]=e.params[t];let r=new h(n,t.options.value.values,{onChange:(e,n)=>t.set(n,e[n])});return S(i(t.options,e=>e.values),t=>{let n=r.values.value;e.formOnly.some(e=>!Object.is(t[e],n[e]))&&r.load(t)}),L(B,{form:r})}})})}})}function Be(e,t,n){return e.length?e.map(e=>`${e.label.toLowerCase()} ${Ve(t[e.name],e.value)}`).join(`, `):`${n} at their defaults`}function Ve(e,t){return e?.type===`color`&&typeof t==`number`?s.toHexStyle(t):e?.type===`select`?String(e.options.find(e=>e[0]===t)?.[1]??t):typeof t==`boolean`?t?`on`:`off`:typeof t==`number`?String(Math.round(t*1e3)/1e3):typeof t==`string`?t.length>24?`${t.slice(0,24)}…`:t:`changed`}function He(){return(He=e((()=>{o(),c(),O(),N(),m(),H(),ce(),Re(),z()})))()}function Ue(e){return e.empty?e.required?{text:e.label,state:`missing`}:{text:e.defaultDisplay||e.label,state:`default`}:{text:e.display,state:`set`}}function We(e,t,n){if(t.parentNode===e)return;let r=C(n.ownerDocument)===n;e.append(t),r&&n.focus({preventScroll:!0})}function Ge(e){let{invocation:t,edit:n,input:r}=e,a=t.command,o=i(t.state,e=>e.fields),s=L(`span`,{class:$.tail});return w([i(t.state,e=>e.fields.some(t=>t.id===e.field))],()=>{let e=t.state.value;e.fields.some(t=>t.id===e.field)||We(s,n,r)}),R(`div`,{class:G.head,"data-sentence":``,children:[L(`span`,{class:G.headSlot,"data-command":``,children:a.icon?L(I,{name:a.icon}):null}),R(`div`,{class:$.sentence,role:`group`,"aria-label":`${a.title.replace(/…$/,``)}: arguments`,children:[L(`span`,{class:$.command,children:a.title.replace(/…$/,``)}),L(g,{each:o,by:e=>e.id,children:i=>L(Ke,{field:i,invocation:t,edit:n,input:r,onFocus:e.onFocusField})}),s,R(`span`,{class:$.end,children:[e.onView&&e.viewTitle?L(se,{variant:`ghost`,title:`Open ${e.viewTitle} (⌥↵)`,onClick:()=>e.onView?.(),children:e.viewTitle}):null,R(se,{variant:`primary`,class:$.run,onClick:()=>e.onRun(),children:[t.state.value.action,L(Y,{keys:`↵`,class:$.runKeys})]})]})]})]})}function Ke(e){let{field:t,invocation:r,edit:a,input:o}=e,s=i(r.sentence,e=>e.find(e=>e.id===t.id),n),c=document.createTextNode(``),l=L(`button`,{type:`button`,class:$.value,tabIndex:-1,onMouseDown:e=>e.preventDefault(),onClick:()=>e.onFocus(t.id),children:c}),u=L(`span`,{class:$.slot}),d=document.createTextNode(``),f=L(`span`,{class:$.name,"aria-hidden":`true`,onMouseDown:e=>e.preventDefault(),children:d}),p=R(`span`,{class:$.token,onClick:n=>n.target===f&&e.onFocus(t.id),children:[f,l,u]});return w([s],()=>{let e=s.value;if(!e)return;let t=Ue(e);j(p,`data-state`,t.state),j(p,`data-active`,e.active),j(p,`data-error`,!!e.error),j(p,`data-proposed`,e.proposed),M(c,t.text);let n=e.kind===`boolean`&&!!e.options?.some(t=>t.label.toLowerCase()===e.label.toLowerCase()),r=t.state!==`missing`&&!n;M(d,r?e.label:``),A(f,r),j(p,`data-named`,r),j(l,`aria-label`,`${e.label}: ${t.state===`missing`?`empty`:t.text}`),A(l,!e.active),e.active&&We(u,a,o)}),R(`span`,{class:$.field,"data-field":t.id,children:[t.before?L(`span`,{class:$.before,children:t.before}):null,p]})}function qe(){return(qe=e((()=>{o(),r(),O(),oe(),F(),K(),Ae(),X(),z()})))()}function Je(e){let{manager:t,invocation:n}=e,r=n.state,a=n.command,o=ee(`msui-command-choices`),s=e=>`${o}-${e}`,c,l,u=i(r,t=>{if(t.field!==void 0&&e.form?.fields?.includes(t.field))return`form`;let n=t.fields.find(e=>e.id===t.field)?.format;return n&&e.fieldViews?.[n]?`field:${t.field}:${n}`:void 0}),d=i([u,n.choices],(e,t)=>e||!t?Xe:t.items),f,p=()=>f?te(f).filter(e=>e.tabIndex>=0):[],m=e=>{let t=r.value;if(t.canAssist||t.text.trim()&&d.value.length||t.pick>=0)return!1;let n=t.fields.findIndex(e=>e.id===t.field);if(n>=0&&(e?n>0:n<t.fields.length-1))return!1;let i=p(),a=e?i[i.length-1]:i[0];return a?(a.focus(),!0):!1},h=e=>{if(e.key!==`Tab`||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||!f)return;let t=p();if(C(f.ownerDocument)!==(e.shiftKey?t[0]:t[t.length-1]))return;e.preventDefault();let i=r.value.fields,a=e.shiftKey?i[i.length-1]:i[0];a&&n.focus(a.id),E.focus()},g=()=>{t.close(),e.direct&&e.onClose()},_=e.openIn?.(a)??(a.view?{title:a.view.title,open:()=>a.view.open(t.context.value)}:void 0),b=()=>{_&&(t.close(),e.onClose(),_.open())},x=()=>void n.enter(),S=e=>{n.focus(e),E.focus()},E=L(`input`,{class:$.input,type:`text`,role:`combobox`,"aria-controls":o,"aria-autocomplete":`list`,autocomplete:`off`,spellcheck:!1,size:1,onInput:e=>n.type(e.currentTarget.value),onKeyDown:e=>{if(e.isComposing||e.key===`Process`)return;if(c?.(e)||l?.(e)){e.preventDefault();return}let t=e.currentTarget,i=r.value,a=i.fields.findIndex(e=>e.id===i.field);e.key===`Enter`&&e.altKey&&_?(e.preventDefault(),b()):e.key===`Enter`?(e.preventDefault(),x()):e.key===`Tab`?(e.preventDefault(),m(e.shiftKey)||n.tab(e.shiftKey?-1:1)):e.key===`ArrowDown`||e.key===`ArrowUp`?(e.preventDefault(),n.move(e.key===`ArrowDown`?1:-1)):e.key===`ArrowLeft`&&Ye(t,`start`)&&a>0?(e.preventDefault(),n.step(-1)):e.key===`ArrowRight`&&Ye(t,`end`)&&a>=0&&a<i.fields.length-1?(e.preventDefault(),n.step(1)):e.key===`Backspace`&&!t.value?(e.preventDefault(),n.back()||g()):e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),g())}}),ne=L(`span`,{class:$.edit,children:E});queueMicrotask(()=>E.focus()),w([r,d,u],()=>{let e=r.value,t=n.sentence.value.find(t=>t.id===e.field),i=d.value.length>0,o=t?Ue(t):void 0;j(E,`aria-expanded`,String(i)),j(E,`aria-activedescendant`,i&&e.pick>=0&&e.pick<d.value.length?s(e.pick):void 0),j(E,`aria-label`,t?t.label:a.title),j(E,`placeholder`,o?o.text:`${e.action}: Enter`),j(ne,`data-state`,o?.state),j(ne,`data-text`,e.text||(o?o.text:`${e.action}: Enter`)),j(E,`readonly`,e.status!==`editing`),E.value!==e.text&&(E.value=e.text)});let D={manager:t,invocation:n,run:x,keys:e=>{c=e}},O=i(u,e=>e?.startsWith(`field:`)?e:void 0);return R(y,{children:[L(v,{when:e.proposed,children:e=>R(`p`,{class:$.proposed,children:[L(`span`,{class:G.headSlot,children:L(I,{name:`sparkles`})}),`Proposed from “`,e,`”: check it, then Enter to run`]})}),L(Ge,{invocation:n,edit:ne,input:E,onFocusField:S,onRun:x,..._?{onView:b,viewTitle:_.title}:{}}),L(je,{invocation:n,choices:n.choices}),L(Pe,{invocation:n}),L(Fe,{invocation:n,items:d,id:o,optionId:s,onTaken:()=>E.focus()}),L(Ne,{invocation:n,items:d}),L(v,{when:O,children:r=>{let[,i,a]=r.split(`:`),o=e.fieldViews[a];return T(()=>{l=void 0}),L(`div`,{class:$.fieldView,onMouseDown:e=>e.preventDefault(),children:o.render({manager:t,invocation:n,run:x,field:i,choices:n.choices,set:e=>{n.set(i,e),E.focus()},keys:e=>{l=e}})})}}),R(`div`,{class:$.below,ref:e=>{f=e},onKeyDown:h,children:[e.form?L(`div`,{class:$.form,children:e.form.render(D)}):null,e.form?.options===!1?null:L(ze,{invocation:n})]}),L(he,{hints:[[`↑↓`,`choose`],[`tab`,`next field`],[`↵`,`run`],..._?[[`⌥↵`,`open ${_.title}`]]:[],[`⌫`,`back`],e.direct?[`esc`,`close`]:[`esc`,`commands`]]})]})}function Ye(e,t){let{selectionStart:n,selectionEnd:r}=e;return n===null||n!==r?!1:t===`start`?n===0:n===e.value.length}var Xe;function Ze(){return(Ze=e((()=>{o(),O(),F(),K(),Ae(),Ie(),X(),He(),qe(),z(),Xe=[]})))()}var Qe=t({CommandMenu:()=>et});function $e(e,t,n){if(!t)return;let r=e.getBoundingClientRect(),i=n.getBoundingClientRect(),a=Math.max(0,Math.min(i.left-r.left,r.width-t.offsetWidth));t.style.position=`absolute`,t.style.left=`${a}px`,t.style.top=`${Math.max(0,i.bottom-r.top)}px`}function et(e){let{manager:t}=e;T(t.want());let n=P(void 0),r;S(t.active,e=>{e?r=e:(n.set(void 0),r&&r.state.value.result===void 0&&(r=void 0))}),S(t.outcomes,t=>{t.kind===`done`&&r&&r.state.value.result===t.result&&(r=void 0,e.onClose())}),T(()=>t.close());let i=()=>e.returnFocus?.()??void 0,a=k(i),o=C(),s;T(()=>{let t=C();if(e.passThrough&&(!t||t===t.ownerDocument.body)){let e=o?.isConnected?o:i();if(e?.isConnected){e.focus({preventScroll:!0});return}}a(s)});let c=e.placement===`anchored`&&e.anchor?e.anchor:void 0,l=t=>{!c&&e.within&&W(()=>({scrim:t.getBoundingClientRect(),target:(e.within?.(t)??t).getBoundingClientRect()}),e=>{s&&(s.style.position=`absolute`,s.style.left=`${e.left}px`,s.style.top=`${e.top}px`,s.style.width=`${e.width}px`)},e=>requestAnimationFrame(e),e.narrowBelow===void 0?{}:{narrowBelow:e.narrowBelow})};return L(`div`,{class:e.passThrough?`${G.scrim} ${G.through}`:G.scrim,"data-placement":c?`anchored`:e.within?`within`:void 0,ref:t=>{c?queueMicrotask(()=>$e(t,s,c)):e.within&&(requestAnimationFrame(()=>l(t)),b(t,()=>l(t)))},onPointerDown:t=>{t.target===t.currentTarget&&e.onClose()},children:L(`div`,{class:G.menu,role:`dialog`,"aria-modal":e.passThrough?void 0:`true`,"aria-label":`Commands`,ref:e=>{s=e},onKeyDown:t=>{e.passThrough||re(t,t.currentTarget),t.key!==`Escape`||t.defaultPrevented||(t.preventDefault(),t.stopPropagation(),e.onClose())},children:L(v,{when:t.active,fallback:()=>L(Ce,{...e,onPropose:e=>n.set(e)}),children:r=>L(Je,{manager:t,invocation:r,proposed:n.asReadonly,onClose:e.onClose,...e.direct?{direct:!0}:{},...e.openIn?{openIn:e.openIn}:{},...e.forms?.[r.command.id]?{form:e.forms[r.command.id]}:{},...e.fieldViews?{fieldViews:e.fieldViews}:{}})})})})}function tt(){return(tt=e((()=>{O(),N(),K(),ke(),Ze(),z()})))()}export{Qe as n,tt as r,et as t};