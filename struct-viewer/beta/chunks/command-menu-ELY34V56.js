import{e as qe}from"./chunk-ZVZG3MG7.js";import{a as ze}from"./chunk-HPBWKIJT.js";import"./chunk-NDAYUYFI.js";import{g as je}from"./chunk-FOPSDDRH.js";import"./chunk-ZVEXWDIR.js";import"./chunk-Y5R7BXNA.js";import"./chunk-25W6FUNQ.js";import"./chunk-RGP5XL56.js";import{b as Oe}from"./chunk-KC5WBJF7.js";import"./chunk-2OPB23GX.js";import"./chunk-OYO6QXS4.js";import"./chunk-BTGZXB74.js";import{a as me}from"./chunk-ULCMDF2G.js";import{a as pe}from"./chunk-UIOKEQEI.js";import{a as O}from"./chunk-GDGXUTAL.js";import"./chunk-PXO3NYMB.js";import{b as D}from"./chunk-5QQVQ5ZU.js";import{B as Fe,C as se,G as De,Q as B,R as ee,S as Ae,T as Ve,Z as re,aa as A,ba as S,da as Ke,ea as Y,g as q,ga as W,ja as i,k as P,ka as y,m as z,n as He,p as X,s as F,y as U}from"./chunk-FDD2WAGF.js";import{e as $e}from"./chunk-WGQMR6XE.js";import"./chunk-ULMHBMOK.js";import{b as Re,c as Q}from"./chunk-OSPMCVET.js";import{e as Ie}from"./chunk-OPEVGBLO.js";import{a as Pe,c as Le}from"./chunk-5IBWDFPZ.js";import"./chunk-2YUVE5YA.js";import"./chunk-CJHWMWLJ.js";import"./chunk-KHBNYRDQ.js";import{b as Se}from"./chunk-MSIBVCNX.js";import{l as b}from"./chunk-NL5DRFJJ.js";import"./chunk-KCCHLY73.js";import"./chunk-HB5OC25T.js";import"./chunk-LY7M3VIQ.js";import"./chunk-THTW6L3U.js";import"./chunk-YDS3LXBF.js";import"./chunk-Z3I26EHM.js";import"./chunk-ZPJJHOTF.js";import"./chunk-SGZ3LKNF.js";import"./chunk-ILV4KC5L.js";import"./chunk-KUFGBPC7.js";import"./chunk-7T65IWHI.js";import"./chunk-YI3FAVTY.js";import"./chunk-KRJHVWVT.js";import"./chunk-XW35R67J.js";import"./chunk-UYVXM5RY.js";import"./chunk-MFSJ7OFI.js";import{g as Te}from"./chunk-KJQ3B2YU.js";import{t as Ee}from"./chunk-Z5QXMEAB.js";import"./chunk-LTHBOSW7.js";import"./chunk-TXTUFSPV.js";import"./chunk-O7S4G7CB.js";import"./chunk-GDKFO5AO.js";import"./chunk-YJ4BGMO5.js";import"./chunk-VC46IEJQ.js";function un(e,n,o={}){if(n.width<=0||n.height<=0)return;let a=n.width<(o.narrowBelow??0),l=o.gutter??16,r=a?n.width:Math.max(0,Math.min(o.width??560,n.width-2*l));return{left:Math.round(n.left-e.left+(n.width-r)/2),top:Math.round(n.top-e.top+(a?0:n.height*(o.topShare??.12))),width:Math.round(r)}}function he(e,n,o,a={},l=30){let{scrim:r,target:u}=e(),s=un(r,u,a);s?n(s):l>0&&o(()=>he(e,n,o,a,l-1))}var f={ask:"msui-command-menu-ask",askKeys:"msui-command-menu-askKeys",askLabel:"msui-command-menu-askLabel",askSlot:"msui-command-menu-askSlot",askText:"msui-command-menu-askText",caption:"msui-command-menu-caption",crumb:"msui-command-menu-crumb",detail:"msui-command-menu-detail",empty:"msui-command-menu-empty",head:"msui-command-menu-head",headLine:"msui-command-menu-headLine",headSlot:"msui-command-menu-headSlot",input:"msui-command-menu-input",list:"msui-command-menu-list",listContent:"msui-command-menu-listContent",menu:"msui-command-menu-menu",message:"msui-command-menu-message",rest:"msui-command-menu-rest",row:"msui-command-menu-row",rowEnd:"msui-command-menu-rowEnd",rowMeta:"msui-command-menu-rowMeta",rowSlot:"msui-command-menu-rowSlot",rowThumb:"msui-command-menu-rowThumb",rowTitle:"msui-command-menu-rowTitle",scrim:"msui-command-menu-scrim",shared:"msui-command-menu-shared",sharedOption:"msui-command-menu-sharedOption",sharedTitle:"msui-command-menu-sharedTitle",srOnly:"msui-command-menu-srOnly",tail:"msui-command-menu-tail",through:"msui-command-menu-through"};W("components/command-menu/command-menu.module.css",`@layer msui.components {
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
`);var J={cap:"msui-command-menu-footer-cap",capMore:"msui-command-menu-footer-capMore",footer:"msui-command-menu-footer-footer",hint:"msui-command-menu-footer-hint",keys:"msui-command-menu-footer-keys"};W("components/command-menu/footer.module.css",`@layer msui.components {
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
`);function ne(e){let n=typeof e.keys=="string"?[e.keys]:Re(e.keys,e.mac);return y("kbd",{class:e.class?`${J.keys} ${e.class}`:J.keys,title:e.title,children:[n.map(o=>i("kbd",{class:J.cap,children:o})),e.more?i("span",{class:J.capMore,children:`+${e.more}`}):null]})}function ce(e){return i("div",{class:J.footer,children:e.hints.map(([n,o])=>y("span",{class:J.hint,children:[i(ne,{keys:n})," ",o]}))})}var ve=24;function Ne(e){switch(e.kind){case"caption":return`caption:${e.label}`;case"group":return`group:${e.group.id}:${e.index}`;case"item":return`item:${e.item.id}:${e.item.label}:${e.index}`;case"match":return`match:${e.match.command.id}:${e.match.preset?.id??""}:${e.index}:${e.tail??""}`}}function Be(e,n){if(e.kind==="caption"||n.kind==="caption")return e.kind==="caption"&&n.kind==="caption"&&e.label===n.label;if(e.kind!==n.kind||e.index!==n.index)return!1;if(e.kind==="group")return e.group===n.group;if(e.kind==="item")return e.item===n.item;let o=n;return e.match.command===o.match.command&&e.match.preset===o.match.preset&&e.match.blocked===o.match.blocked&&e.tail===o.tail}function ge(e,n,o){return S(e,"aria-selected",String(n)),n&&!o&&queueMicrotask(()=>e.scrollIntoView?.({block:"nearest"})),n}function Ge(e){let n=e.manager.groupPath(e.group.parent).map(l=>l.title),o=y("div",{id:e.id,class:f.row,role:"option",onClick:()=>e.onPick(),onPointerMove:()=>e.onHover(),children:[i("span",{class:f.rowSlot,children:i(D,{name:e.group.icon??"list-tree"})}),i("span",{class:f.rowTitle,children:e.group.title}),i("span",{class:f.rowMeta,title:n.join(" \u203A ")||void 0,children:n.join(" \u203A ")}),i("span",{class:f.rowEnd,children:i(D,{name:"chevron-right"})})]}),a=!1;return P([e.selected],()=>{a=ge(o,e.selected.value,a)}),o}function We(e){let{item:n}=e,o=y("div",{id:e.id,class:f.row,role:"option",onClick:()=>e.onPick(),onPointerMove:()=>e.onHover(),children:[i("span",{class:f.rowSlot,children:n.icon?i(D,{name:n.icon}):null}),i("span",{class:f.rowTitle,children:n.label}),i("span",{class:f.rowMeta,title:n.detail||void 0,children:n.detail??""}),i("span",{})]}),a=!1;return P([e.selected],()=>{a=ge(o,e.selected.value,a)}),o}function Ue(e){let{manager:n,query:o}=e,{match:a,tail:l}=e.row,r=a.command,u=a.preset?`${r.title.replace(/…$/,"")} ${a.preset.title}`:r.title,s=n.shortcuts(r),h=s[0],d=a.preset?a.preset.thumbnail??r.thumbnail:r.thumbnail,m=a.preset?a.preset.description??r.description:r.description,v=a.blocked??(e.path.length?e.path.join(" \u203A "):m??(e.inGroup?"":r.category)),w=document.createElement("span"),E=document.createTextNode(v),j=y("div",{id:e.id,class:f.row,role:"option","aria-disabled":a.blocked?"true":void 0,"aria-description":m,"data-thumbnail":d?"":void 0,onClick:()=>e.onPick(),onPointerMove:()=>e.onHover(),children:[i("span",{class:f.rowSlot,children:d?i("img",{class:f.rowThumb,src:d,alt:""}):r.icon?i(D,{name:r.icon}):null}),y("span",{class:f.rowTitle,children:[w,l?i("span",{class:f.tail,children:l}):null]}),i("span",{class:f.rowMeta,title:v||void 0,children:E}),h?i(ne,{keys:h,class:f.rowEnd,more:s.length-1,title:s.length>1?s.map(T=>Q(T)).join(" or "):void 0}):i("span",{})]}),K=!1,M=!!r.count&&!a.preset&&!a.blocked,C=[e.selected];M&&C.push(n.browsing),P(C,()=>{if(K=ge(j,e.selected.value,K),M){let T=n.browsing.value,N=(T?.id===r.id?T.count:void 0)??v;A(E,N),E.parentElement?.setAttribute("title",N)}});let I,V=T=>{T!==I&&(I=T,dn(w,u,T))};return l?V(""):P([o],()=>V(o.value)),j}function dn(e,n,o){let a=new Set(Le(n,o));if(!a.size){e.textContent=n;return}let l=[],r="",u=!1,s=()=>{if(r){if(u){let h=document.createElement("mark");h.textContent=r,l.push(h)}else l.push(document.createTextNode(r));r=""}};for(let h=0;h<n.length;h++){let d=a.has(h);d!==u&&(s(),u=d),r+=n[h]}s(),e.replaceChildren(...l)}var le=24;function Qe(e){let{manager:n}=e,o=O(e.initial??""),a=He(o.value),l=()=>{a.latest!==a.value&&$e()},r=O(e.group),u=O(0),s=O(!1),h=t=>{u.set(t),s.set(!0)},d=O(void 0),m=re("msui-command-list"),v=t=>`${m}-${t}`,w=[...e.prefixes??[],vn(e,t=>ue(t))],E=t=>w.find(p=>t.startsWith(p.char)),j=qe(t=>`${r.value??""}|${a.value.trim()?"s":"b"}|${Ne(t)}`,Be),K=w.flatMap(t=>t.changed?[t.changed]:[]),M=b([a,r,n.commands,n.groups,n.context,...K],(t,p)=>j(fn(n,E,t,p)),(t,p)=>t.length===p.length&&t.every((g,R)=>g===p[R])),C=[],I=()=>C.filter(t=>t.kind!=="caption");z(M,t=>{C=t,u.value>=I().length&&u.set(0)});let V=b([a,M],(t,p)=>!!t.trim()&&!E(t)&&!p.some(g=>g.kind!=="caption")),T=O({n:le}),N=b([M,T],(t,p)=>{let g=p.of===t?p.n:le;return t.length<=g?t:t.slice(0,g)},(t,p)=>t.length===p.length&&t.every((g,R)=>g===p[R])),Z=b([M,N],(t,p)=>(t.length-p.length)*ve),te=t=>{let p=T.value,g=p.of===C?p.n:le;t>g&&g<C.length&&T.set({of:C,n:Math.max(t,g+le)})};z(u,t=>{let p=C.findIndex(g=>g.kind!=="caption"&&g.index===t);p>=0&&te(p+1)});let c=new Se(u.asReadonly);z(b([u,M,s],(t,p,g)=>{if(!g)return;let R=p.find(ae=>ae.kind==="match"&&ae.index===t);return R?.kind==="match"&&!R.match.preset&&!R.tail&&!R.match.blocked?R.match.command.id:void 0}),t=>n.browse(t)),q(()=>n.browse(void 0));let x=O(void 0),H=`${m}-detail`,L=()=>{let t=M.value.find(Me=>Me.kind==="match"&&Me.index===u.value);if(t?.kind!=="match")return x.set(void 0);let p=t.match.command,g=(t.match.preset?t.match.preset.description??p.description:p.description)||"",R=n.browsing.value,ae=!!t.match.blocked||Je(n,p.group,r.value).length>0||R?.id===p.id&&R.count!==void 0&&!t.match.preset,fe=document.getElementById(v(t.index))?.querySelector(`.${f.rowMeta}`),ln=!!fe&&fe.scrollWidth-fe.clientWidth>1;x.set(g&&(ae||ln)?g:void 0)},$=0,oe=typeof requestAnimationFrame=="function";P([u,M,n.browsing,r],()=>{L(),oe&&(cancelAnimationFrame($),$=requestAnimationFrame(()=>L()))}),q(()=>oe&&cancelAnimationFrame($));let rn=b([r,n.groups],t=>[...n.groupPath(t)].reverse().find(p=>p.shared)),ye=b([u,M],(t,p)=>p.some(g=>g.kind!=="caption")?v(t):void 0),_=O(""),mn=De(()=>{if(!a.value.trim())return _.set("");let p=0;for(let g of M.value)g.kind!=="caption"&&p++;if(p)return _.set(p===1?"1 result":`${p} results`);_.set(e.assistant?"No command matches: ask the assistant.":"Nothing matches.")});z(M,()=>mn.start(400));let ue=t=>{o.set(t),a.offer(t),l(),G.value=t,u.set(0),s.set(!1),d.set(void 0)},ie=t=>{r.set(t),ue("")},de=()=>{let t=e.assistant;if(!t)return;if(!t.ready()){t.setup(),e.onClose();return}let p=o.value.trim();if(!p||E(o.value))return;let g=t.propose(p);if(g){e.onPropose(p);let R=n.open(g.command,g.tail);R.kind==="blocked"?d.set(R.reason):R.kind==="ran"&&e.onClose();return}t.ask(p),e.onClose()},xe=t=>{if(l(),t.kind==="group")return ie(t.group.id);if(t.kind==="item"){let g=t.item.run();if(g&&typeof g=="object")return ue(g.text);!g&&!n.active.value&&e.onClose();return}if(t.match.blocked)return d.set(t.match.blocked);let p=n.open(t.match.command.id,t.tail,t.match.preset?.id);p.kind==="blocked"?d.set(p.reason):p.kind==="ran"&&e.onClose()},be=e.placement==="anchored"?e.group:void 0,cn=()=>{let t=n.groupPath(r.value);return!t.length||be!==void 0&&r.value===be?!1:(ie(t[t.length-2]?.id),!0)},ke=b([o,r],(t,p)=>{let g=E(t);return g?g.placeholder??g.title:p===void 0?"Search commands, or type ? for help":`Search in ${n.groupPath(p).pop()?.title}`}),G=i("input",{class:f.input,type:"text",role:"combobox","aria-expanded":"true","aria-controls":m,"aria-autocomplete":"list","aria-describedby":b(x,t=>t?H:void 0),"aria-label":"Command",autocomplete:"off",spellcheck:!1,onInput:t=>{o.set(t.currentTarget.value),a.offer(t.currentTarget.value),u.set(0),s.set(!1),d.set(void 0)},onKeyDown:t=>{if(t.isComposing||t.key==="Process")return;l();let p=I().length,g=!t.currentTarget.value;if(t.key==="ArrowDown"||t.key==="ArrowUp")t.preventDefault(),p&&h((u.value+(t.key==="ArrowDown"?1:p-1))%p);else if(t.key==="Enter"){t.preventDefault();let R=I()[u.value];t.metaKey||t.ctrlKey?de():R?xe(R):de()}else if(t.key==="ArrowRight"&&g){let R=I()[u.value];R?.kind==="group"&&(t.preventDefault(),ie(R.group.id))}else(t.key==="Backspace"||t.key==="ArrowLeft")&&g?cn()&&t.preventDefault():t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),e.onClose())}});queueMicrotask(()=>G.focus()),P([ye,ke,o],()=>{S(G,"aria-activedescendant",ye.value),S(G,"placeholder",ke.value),G.value!==o.value&&(G.value=o.value)});let Ce=document.createTextNode("");return P([_],()=>A(Ce,_.value)),y(X,{children:[y("div",{class:f.head,children:[i("span",{class:f.headSlot,children:i(D,{name:"search"})}),y("span",{class:f.headLine,children:[i(U,{each:b(r,t=>n.groupPath(t)),children:t=>y("button",{type:"button",class:f.crumb,onClick:()=>ie(t.id),children:[t.title,i(D,{name:"chevron-right"})]})}),G]})]}),i(F,{when:rn,children:t=>i(hn,{manager:n,group:t})}),i(F,{when:d,children:t=>i("p",{class:f.message,role:"alert",children:t})}),i("span",{class:f.srOnly,role:"status","aria-live":"polite",children:Ce}),y(me,{class:f.list,contentClass:f.listContent,id:m,role:"listbox","aria-label":"Commands",viewportRef:t=>{se(t,()=>L()),Fe(t,"scroll",()=>te(Math.ceil((t.scrollTop+2*t.clientHeight)/ve)),{passive:!0})},children:[i(U,{each:N,fallback:()=>i("p",{class:f.empty,children:e.assistant?"No command matches: ask the assistant.":"Nothing matches."}),children:t=>{if(t.kind==="caption")return i("div",{class:f.caption,role:"presentation",children:t.label});let p=t.index,g={id:v(p),selected:c.key(p),onPick:()=>xe(t),onHover:()=>h(p)};return t.kind==="group"?i(Ge,{...g,manager:n,group:t.group}):t.kind==="item"?i(We,{...g,item:t.item}):i(Ue,{...g,manager:n,row:t,path:Je(n,t.match.command.group,r.value),inGroup:r.value!==void 0||!a.value.trim(),query:a})}}),i(F,{when:b(Z,t=>t>0),children:()=>{let t=i("div",{class:f.rest,role:"presentation"});return P([Z],()=>Ke(t,"height",`${Z.value}px`)),t}})]}),i(F,{when:x,children:t=>i("p",{id:H,class:f.detail,"data-menu-detail":"",children:t})}),e.assistant?i(pn,{assistant:e.assistant,text:b(o,t=>E(t)?"":t.trim()),unmatched:V,onAsk:()=>{!e.assistant?.ready()||o.value.trim()?de():G.focus()}}):null,i(ce,{hints:[["\u2191\u2193","move"],["\u21B5","run"],...e.assistant?.ready()?[[Q({key:"Enter",mod:!0}),"ask"]]:[],["\u2192","open group"],["?","help"],["esc","close"]]})]})}function fn(e,n,o,a){let l=[],r=0,u=m=>{m.kind!=="caption"&&(m.index=r++),l.push(m)},s=n(o);if(s){for(let m of s.items(o.slice(s.char.length).trimStart()))u({kind:"item",item:m,index:0});return l}if(!o.trim()){let{groups:m,commands:v}=e.children(a),w=a===void 0?e.query(""):void 0,E=w?.suggested??[],j=w?.recent??[];if(E.length){u({kind:"caption",label:"Suggested"});for(let C of E)u({kind:"match",match:C,index:0})}if(j.length){u({kind:"caption",label:"Recent"});for(let C of j)u({kind:"match",match:C,index:0})}a===void 0&&m.length&&u({kind:"caption",label:"Browse"});for(let C of m)u({kind:"group",group:C,index:0});if(a!==void 0){let C=new Set(v.map(V=>V.command.category)),I;for(let V of v)C.size>1&&V.command.category!==I&&(I=V.command.category,u({kind:"caption",label:I})),u({kind:"match",match:V,index:0});return l}let K=new Set([...E,...j].map(C=>C.command)),M=new Map;for(let C of v){if(K.has(C.command))continue;let I=M.get(C.command.category);I?I.push(C):M.set(C.command.category,[C])}for(let[C,I]of M){u({kind:"caption",label:C});for(let V of I)u({kind:"match",match:V,index:0})}return l}let h=e.query(o),d=m=>a===void 0||e.inGroup(m.command,a);h.direct&&d(h.direct)&&u({kind:"match",match:h.direct,tail:h.direct.tail,index:0});for(let m of e.groups.value)m.id===a||(Pe(m.title,o)??-1)<0||a!==void 0&&!e.groupPath(m.id).some(v=>v.id===a)||u({kind:"group",group:m,index:0});for(let m of h.matches)m.command!==h.direct?.command&&d(m)&&u({kind:"match",match:m,index:0});return l}function Je(e,n,o){let a=e.groupPath(n),l=o===void 0?-1:a.findIndex(r=>r.id===o);return a.slice(l+1).map(r=>r.title)}function pn(e){if(!e.assistant.ready())return y("button",{type:"button",class:f.ask,"data-setup":"",onClick:()=>e.onAsk(),children:[i("span",{class:f.askSlot,children:i(D,{name:"sparkles"})}),i("span",{class:f.askText,children:"Set up an assistant to ask in your words"})]});let n=document.createTextNode(""),o=document.createTextNode(""),a=y("button",{type:"button",class:f.ask,onClick:()=>e.onAsk(),children:[i("span",{class:f.askSlot,children:i(D,{name:"sparkles"})}),i("span",{class:f.askLabel,children:"Ask the assistant"}),i("span",{class:f.askText,children:n}),i("kbd",{class:f.askKeys,children:o})]});return P([e.text,e.unmatched],()=>{let l=e.text.value,r=e.unmatched.value;S(a,"data-default",r),A(n,l?`\u201C${l}\u201D`:"describe what you want, in your words"),A(o,r?"\u21B5":Q({key:"Enter",mod:!0}))}),a}function hn(e){let{manager:n,group:o}=e,a=o.shared,l=b(n.shared,()=>n.sharedValue(o.id)),r=[],u=y("div",{class:f.shared,role:"group","aria-label":`${o.title}: ${a.title}`,children:[i("span",{class:f.sharedTitle,children:a.title}),a.options.map(([s,h])=>i("button",{type:"button",class:f.sharedOption,ref:d=>r.push(d),onClick:()=>n.setShared(o.id,s),children:h}))]});return P([l],()=>{for(let s=0;s<r.length;s++)S(r[s],"aria-pressed",l.value===a.options[s][0]?"true":"false")}),u}function vn(e,n){return{char:"?",title:"Help",placeholder:"Prefixes and keys",items:o=>{let a=o.toLowerCase(),l=(e.prefixes??[]).map(s=>({id:`prefix:${s.char}`,label:`${s.char.trim()}  ${s.title}`,...s.placeholder?{detail:s.placeholder}:{},icon:"command",run:()=>(n(s.char),!0)})),r=e.help?[{id:"help:view",label:"Keyboard and mouse",detail:"Help",icon:"circle-help",run:()=>e.help?.()}]:[],u=[];for(let s of e.manager.commands.value){let h=e.manager.shortcuts(s);h.length&&u.push({id:`keys:${s.id}`,label:s.title,detail:h.map(d=>Q(d)).join(" or "),icon:s.icon??"keyboard",run:()=>e.manager.open(s.id).kind==="form"})}return[...r,...l,...u].filter(s=>!a||s.label.toLowerCase().includes(a))}}}var k={before:"msui-command-menu-sentence-before",below:"msui-command-menu-sentence-below",command:"msui-command-menu-sentence-command",control:"msui-command-menu-sentence-control",controlLabel:"msui-command-menu-sentence-controlLabel",edit:"msui-command-menu-sentence-edit",end:"msui-command-menu-sentence-end",explanation:"msui-command-menu-sentence-explanation",field:"msui-command-menu-sentence-field",fieldView:"msui-command-menu-sentence-fieldView",form:"msui-command-menu-sentence-form",input:"msui-command-menu-sentence-input",line:"msui-command-menu-sentence-line",lineHint:"msui-command-menu-sentence-lineHint",name:"msui-command-menu-sentence-name",proposed:"msui-command-menu-sentence-proposed",range:"msui-command-menu-sentence-range",rangeEnd:"msui-command-menu-sentence-rangeEnd",rangeRow:"msui-command-menu-sentence-rangeRow",rangeValue:"msui-command-menu-sentence-rangeValue",run:"msui-command-menu-sentence-run",runKeys:"msui-command-menu-sentence-runKeys",sentence:"msui-command-menu-sentence-sentence",slot:"msui-command-menu-sentence-slot",tail:"msui-command-menu-sentence-tail",token:"msui-command-menu-sentence-token",value:"msui-command-menu-sentence-value"};W("components/command-menu/sentence.module.css",`@layer msui.components {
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
`);function Xe(e){let{invocation:n}=e,o=n.state,a=b(o,s=>s.error),l=b([o,e.choices],(s,h)=>{if(s.error)return"";let d=s.text.trim();return s.status==="resolving"?`Reading \u201C${d}\u201D\u2026`:s.canAssist?`Tab: the assistant reads \u201C${d}\u201D`:s.note?s.note:h?.hint??""}),r=document.createTextNode(""),u=i("p",{class:k.line,children:r});return P([l],()=>{A(r,l.value),Y(u,!!l.value)}),y(X,{children:[i(F,{when:a,children:s=>y("p",{class:k.line,"data-tone":s.kind==="not-found"?"warning":"error",role:"alert",children:[s.message,s.hint?y("span",{class:k.lineHint,children:[" ",s.hint]}):null]})}),u,i(F,{when:n.control,children:s=>{let h;return y("div",{ref:d=>{h=d},class:k.control,onMouseDown:d=>d.preventDefault(),children:[i("span",{class:k.controlLabel,children:s.label}),i(Oe,{size:"sm",options:s.options,value:b(n.control,d=>d?.value??""),onChange:d=>n.setControl(d),"aria-label":s.label,refocus:()=>gn(h)})]})}})]})}function gn(e){for(let n=e?.parentElement;n;n=n.parentElement){let o=n.querySelector("input[role=combobox]");if(o)return o}return null}function Ye(e){let n=b([e.invocation.state,e.items],(l,r)=>r[l.pick]?.explanation??""),o=document.createTextNode(""),a=i("p",{class:k.explanation,children:o});return P([n],()=>{A(o,n.value),Y(a,!!n.value)}),a}function Ze(e){let{invocation:n}=e;return i(F,{when:n.range,children:o=>{let a=n.sentence.value.find(s=>s.id===o.field),l=i("input",{class:k.range,type:"range",min:String(o.min),max:String(o.max),step:o.step===void 0?"any":String(o.step),"aria-label":a?.label??o.field,onInput:s=>n.set(o.field,Number(s.currentTarget.value),{stay:!0})}),r=document.createTextNode(""),u=b(n.sentence,s=>{let h=s.find(d=>d.id===o.field);return h?h.value??h.defaultValue:void 0});return P([u],()=>{let s=typeof u.value=="number"?u.value:o.min;l.valueAsNumber!==s&&(l.value=String(s)),A(r,String(s))}),y("div",{class:k.rangeRow,children:[i("span",{class:`${k.rangeEnd} msui-num`,children:String(o.min)}),l,i("span",{class:`${k.rangeEnd} msui-num`,children:String(o.max)}),i("span",{class:`${k.rangeValue} msui-num`,children:r})]})}})}function _e(e){let{invocation:n}=e,o=b(n.state,a=>a.pick);return i(me,{class:f.list,contentClass:f.listContent,id:e.id,role:"listbox","aria-label":"Choices",onPointerDown:a=>a.preventDefault(),onMouseDown:a=>a.preventDefault(),children:i(U,{each:e.items,children:(a,l)=>{let r=y("div",{class:f.row,role:"option",onClick:()=>{n.accept(l.value),e.onTaken()},onPointerMove:()=>n.point(l.value),children:[i("span",{class:f.rowSlot,children:a.current?i(D,{name:"check"}):null}),i("span",{class:f.rowTitle,"data-current":a.current?"":void 0,children:a.label}),i("span",{class:f.rowMeta,title:a.detail||void 0,children:a.detail??""}),i("span",{})]});return P([o,l],()=>{S(r,"id",e.optionId(l.value)),S(r,"aria-selected",String(o.value===l.value)),o.value===l.value&&queueMicrotask(()=>r.scrollIntoView?.({block:"nearest"}))}),r}})})}var en={fold:"msui-command-menu-options-fold-fold"};W("components/command-menu/options-fold.module.css",`@layer msui.components {
.msui-command-menu-options-fold-fold {
  border-top: 1px solid var(--msui-line);
  padding: var(--msui-space-1) var(--msui-surface-pad);
}
}
`);function nn(e){let{invocation:n}=e,o=b(n.state,r=>({params:r.params,formOnly:r.formOnly}),(r,u)=>r.params===u.params&&r.formOnly===u.formOnly),a=O(!1),l=-1;return i(F,{when:b(o,r=>r.formOnly.length?r:void 0),children:r=>{let u;if(q(()=>{let d=u?B(u.ownerDocument):null;l=u&&d&&u.contains(d)?ee(u).indexOf(d):-1}),l>=0){let d=l;l=-1,queueMicrotask(()=>{(u?ee(u)[d]:void 0)?.focus({preventScroll:!0})})}let s=document.createTextNode(""),h=i("span",{"data-options-summary":"",children:s});return P([n.options],()=>{let d=n.options.value.changed;A(s,d.length?`${d.length} changed`:""),S(h,"title",d.length?wn(d,r.params,r.formOnly.length):void 0)}),i("div",{class:en.fold,ref:d=>u=d,children:i(ze,{variant:"concise",title:"Options",trailing:h,open:a,children:()=>{let d={};for(let v of r.formOnly)d[v]=r.params[v];let m=new Ie(d,n.options.value.values,{onChange:(v,w)=>n.set(w,v[w])});return z(b(n.options,v=>v.values),v=>{let w=m.values.value;r.formOnly.some(E=>!Object.is(v[E],w[E]))&&m.load(v)}),i(je,{form:m})}})})}})}function wn(e,n,o){return e.length?e.map(a=>`${a.label.toLowerCase()} ${yn(n[a.name],a.value)}`).join(", "):`${o} at their defaults`}function yn(e,n){return e?.type==="color"&&typeof n=="number"?Ee.toHexStyle(n):e?.type==="select"?String(e.options.find(o=>o[0]===n)?.[1]??n):typeof n=="boolean"?n?"on":"off":typeof n=="number"?String(Math.round(n*1e3)/1e3):typeof n=="string"?n.length>24?`${n.slice(0,24)}\u2026`:n:"changed"}function we(e){return e.empty?e.required?{text:e.label,state:"missing"}:{text:e.defaultDisplay||e.label,state:"default"}:{text:e.display,state:"set"}}function tn(e,n,o){if(n.parentNode===e)return;let a=B(o.ownerDocument)===o;e.append(n),a&&o.focus({preventScroll:!0})}function on(e){let{invocation:n,edit:o,input:a}=e,l=n.command,r=b(n.state,s=>s.fields),u=i("span",{class:k.tail});return P([b(n.state,s=>s.fields.some(h=>h.id===s.field))],()=>{let s=n.state.value;s.fields.some(h=>h.id===s.field)||tn(u,o,a)}),y("div",{class:f.head,"data-sentence":"",children:[i("span",{class:f.headSlot,"data-command":"",children:l.icon?i(D,{name:l.icon}):null}),y("div",{class:k.sentence,role:"group","aria-label":`${l.title.replace(/…$/,"")}: arguments`,children:[i("span",{class:k.command,children:l.title.replace(/…$/,"")}),i(U,{each:r,by:s=>s.id,children:s=>i(xn,{field:s,invocation:n,edit:o,input:a,onFocus:e.onFocusField})}),u,y("span",{class:k.end,children:[e.onView&&e.viewTitle?i(pe,{variant:"ghost",title:`Open ${e.viewTitle} (\u2325\u21B5)`,onClick:()=>e.onView?.(),children:e.viewTitle}):null,y(pe,{variant:"primary",class:k.run,onClick:()=>e.onRun(),children:[n.state.value.action,i(ne,{keys:"\u21B5",class:k.runKeys})]})]})]})]})}function xn(e){let{field:n,invocation:o,edit:a,input:l}=e,r=b(o.sentence,w=>w.find(E=>E.id===n.id),Te),u=document.createTextNode(""),s=i("button",{type:"button",class:k.value,tabIndex:-1,onMouseDown:w=>w.preventDefault(),onClick:()=>e.onFocus(n.id),children:u}),h=i("span",{class:k.slot}),d=document.createTextNode(""),m=i("span",{class:k.name,"aria-hidden":"true",onMouseDown:w=>w.preventDefault(),children:d}),v=y("span",{class:k.token,onClick:w=>w.target===m&&e.onFocus(n.id),children:[m,s,h]});return P([r],()=>{let w=r.value;if(!w)return;let E=we(w);S(v,"data-state",E.state),S(v,"data-active",w.active),S(v,"data-error",!!w.error),S(v,"data-proposed",w.proposed),A(u,E.text);let j=w.kind==="boolean"&&!!w.options?.some(M=>M.label.toLowerCase()===w.label.toLowerCase()),K=E.state!=="missing"&&!j;A(d,K?w.label:""),Y(m,K),S(v,"data-named",K),S(s,"aria-label",`${w.label}: ${E.state==="missing"?"empty":E.text}`),Y(s,!w.active),w.active&&tn(h,a,l)}),y("span",{class:k.field,"data-field":n.id,children:[n.before?i("span",{class:k.before,children:n.before}):null,v]})}var bn=[];function sn(e){let{manager:n,invocation:o}=e,a=o.state,l=o.command,r=re("msui-command-choices"),u=c=>`${r}-${c}`,s,h,d=b(a,c=>{if(c.field!==void 0&&e.form?.fields?.includes(c.field))return"form";let x=c.fields.find(H=>H.id===c.field)?.format;return x&&e.fieldViews?.[x]?`field:${c.field}:${x}`:void 0}),m=b([d,o.choices],(c,x)=>c||!x?bn:x.items),v,w=()=>v?ee(v).filter(c=>c.tabIndex>=0):[],E=c=>{let x=a.value;if(x.canAssist||x.text.trim()&&m.value.length||x.pick>=0)return!1;let H=x.fields.findIndex(oe=>oe.id===x.field);if(H>=0&&(c?H>0:H<x.fields.length-1))return!1;let L=w(),$=c?L[L.length-1]:L[0];return $?($.focus(),!0):!1},j=c=>{if(c.key!=="Tab"||c.defaultPrevented||c.altKey||c.metaKey||c.ctrlKey||!v)return;let x=w();if(B(v.ownerDocument)!==(c.shiftKey?x[0]:x[x.length-1]))return;c.preventDefault();let L=a.value.fields,$=c.shiftKey?L[L.length-1]:L[0];$&&o.focus($.id),T.focus()},K=()=>{n.close(),e.direct&&e.onClose()},M=e.openIn?.(l)??(l.view?{title:l.view.title,open:()=>l.view.open(n.context.value)}:void 0),C=()=>{M&&(n.close(),e.onClose(),M.open())},I=()=>{o.enter()},V=c=>{o.focus(c),T.focus()},T=i("input",{class:k.input,type:"text",role:"combobox","aria-controls":r,"aria-autocomplete":"list",autocomplete:"off",spellcheck:!1,size:1,onInput:c=>o.type(c.currentTarget.value),onKeyDown:c=>{if(c.isComposing||c.key==="Process")return;if(s?.(c)||h?.(c)){c.preventDefault();return}let x=c.currentTarget,H=a.value,L=H.fields.findIndex($=>$.id===H.field);c.key==="Enter"&&c.altKey&&M?(c.preventDefault(),C()):c.key==="Enter"?(c.preventDefault(),I()):c.key==="Tab"?(c.preventDefault(),E(c.shiftKey)||o.tab(c.shiftKey?-1:1)):c.key==="ArrowDown"||c.key==="ArrowUp"?(c.preventDefault(),o.move(c.key==="ArrowDown"?1:-1)):c.key==="ArrowLeft"&&an(x,"start")&&L>0?(c.preventDefault(),o.step(-1)):c.key==="ArrowRight"&&an(x,"end")&&L>=0&&L<H.fields.length-1?(c.preventDefault(),o.step(1)):c.key==="Backspace"&&!x.value?(c.preventDefault(),o.back()||K()):c.key==="Escape"&&(c.preventDefault(),c.stopPropagation(),K())}}),N=i("span",{class:k.edit,children:T});queueMicrotask(()=>T.focus()),P([a,m,d],()=>{let c=a.value,x=o.sentence.value.find($=>$.id===c.field),H=m.value.length>0,L=x?we(x):void 0;S(T,"aria-expanded",String(H)),S(T,"aria-activedescendant",H&&c.pick>=0&&c.pick<m.value.length?u(c.pick):void 0),S(T,"aria-label",x?x.label:l.title),S(T,"placeholder",L?L.text:`${c.action}: Enter`),S(N,"data-state",L?.state),S(N,"data-text",c.text||(L?L.text:`${c.action}: Enter`)),S(T,"readonly",c.status!=="editing"),T.value!==c.text&&(T.value=c.text)});let Z={manager:n,invocation:o,run:I,keys:c=>{s=c}},te=b(d,c=>c?.startsWith("field:")?c:void 0);return y(X,{children:[i(F,{when:e.proposed,children:c=>y("p",{class:k.proposed,children:[i("span",{class:f.headSlot,children:i(D,{name:"sparkles"})}),"Proposed from \u201C",c,"\u201D: check it, then Enter to run"]})}),i(on,{invocation:o,edit:N,input:T,onFocusField:V,onRun:I,...M?{onView:C,viewTitle:M.title}:{}}),i(Xe,{invocation:o,choices:o.choices}),i(Ze,{invocation:o}),i(_e,{invocation:o,items:m,id:r,optionId:u,onTaken:()=>T.focus()}),i(Ye,{invocation:o,items:m}),i(F,{when:te,children:c=>{let[,x,H]=c.split(":"),L=e.fieldViews[H];return q(()=>{h=void 0}),i("div",{class:k.fieldView,onMouseDown:$=>$.preventDefault(),children:L.render({manager:n,invocation:o,run:I,field:x,choices:o.choices,set:$=>{o.set(x,$),T.focus()},keys:$=>{h=$}})})}}),y("div",{class:k.below,ref:c=>{v=c},onKeyDown:j,children:[e.form?i("div",{class:k.form,children:e.form.render(Z)}):null,e.form?.options===!1?null:i(nn,{invocation:o})]}),i(ce,{hints:[["\u2191\u2193","choose"],["tab","next field"],["\u21B5","run"],...M?[["\u2325\u21B5",`open ${M.title}`]]:[],["\u232B","back"],e.direct?["esc","close"]:["esc","commands"]]})]})}function an(e,n){let{selectionStart:o,selectionEnd:a}=e;return o===null||o!==a?!1:n==="start"?o===0:o===e.value.length}function kn(e,n,o){if(!n)return;let a=e.getBoundingClientRect(),l=o.getBoundingClientRect(),r=Math.max(0,Math.min(l.left-a.left,a.width-n.offsetWidth));n.style.position="absolute",n.style.left=`${r}px`,n.style.top=`${Math.max(0,l.bottom-a.top)}px`}function Xt(e){let{manager:n}=e;q(n.want());let o=O(void 0),a;z(n.active,m=>{m?a=m:(o.set(void 0),a&&a.state.value.result===void 0&&(a=void 0))}),z(n.outcomes,m=>{m.kind!=="done"||!a||a.state.value.result!==m.result||(a=void 0,e.onClose())}),q(()=>n.close());let l=()=>e.returnFocus?.()??void 0,r=Ve(l),u=B(),s;q(()=>{let m=B();if(e.passThrough&&(!m||m===m.ownerDocument.body)){let v=u?.isConnected?u:l();if(v?.isConnected){v.focus({preventScroll:!0});return}}r(s)});let h=e.placement==="anchored"&&e.anchor?e.anchor:void 0,d=m=>{h||!e.within||he(()=>({scrim:m.getBoundingClientRect(),target:(e.within?.(m)??m).getBoundingClientRect()}),v=>{s&&(s.style.position="absolute",s.style.left=`${v.left}px`,s.style.top=`${v.top}px`,s.style.width=`${v.width}px`)},v=>requestAnimationFrame(v),e.narrowBelow!==void 0?{narrowBelow:e.narrowBelow}:{})};return i("div",{class:e.passThrough?`${f.scrim} ${f.through}`:f.scrim,"data-placement":h?"anchored":e.within?"within":void 0,ref:m=>{h?queueMicrotask(()=>kn(m,s,h)):e.within&&(requestAnimationFrame(()=>d(m)),se(m,()=>d(m)))},onPointerDown:m=>{m.target===m.currentTarget&&e.onClose()},children:i("div",{class:f.menu,role:"dialog","aria-modal":e.passThrough?void 0:"true","aria-label":"Commands",ref:m=>{s=m},onKeyDown:m=>{e.passThrough||Ae(m,m.currentTarget),!(m.key!=="Escape"||m.defaultPrevented)&&(m.preventDefault(),m.stopPropagation(),e.onClose())},children:i(F,{when:n.active,fallback:()=>i(Qe,{...e,onPropose:m=>o.set(m)}),children:m=>i(sn,{manager:n,invocation:m,proposed:o.asReadonly,onClose:e.onClose,...e.direct?{direct:!0}:{},...e.openIn?{openIn:e.openIn}:{},...e.forms?.[m.command.id]?{form:e.forms[m.command.id]}:{},...e.fieldViews?{fieldViews:e.fieldViews}:{}})})})})}export{Xt as CommandMenu};
