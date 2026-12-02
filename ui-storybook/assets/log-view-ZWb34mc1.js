import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./model-BxDlfbum.js";import{t as r}from"./reactive-CC9dIcdU.js";import{a as i,o as a,t as o}from"./log-model-B3URwCYW.js";import{A as s,H as c,J as l,P as u,et as d,lt as f,n as p,r as m,s as h}from"./registry-CwTs2_wf.js";import{n as g}from"./writes-DYas6y14.js";import{n as _,t as v}from"./icon-BU2fdh5s.js";import{i as y,n as b}from"./button-DQVqugRL.js";import{n as x,r as S,t as C}from"./jsx-runtime-DeFC4CPr.js";import{n as w,t as T}from"./text-input-Bi_7FU7a.js";import{a as E,n as D}from"./context-menu-WbOtJ6D6.js";import{a as O,d as k,m as A,p as j}from"./view-frame-i1yurYjp.js";import{n as M,t as N}from"./log-icons-D9IAj9aB.js";import{n as P,t as F}from"./recycled-list-DNRooL2Z.js";var I;function L(){return(L=e((()=>{m(),I={count:`msui-log-log-view-count`,entries:`msui-log-log-view-entries`,filters:`msui-log-log-view-filters`,kind:`msui-log-log-view-kind`,kinds:`msui-log-log-view-kinds`,log:`msui-log-log-view-log`,more:`msui-log-log-view-more`,moreGroup:`msui-log-log-view-moreGroup`,row:`msui-log-log-view-row`,search:`msui-log-log-view-search`,tally:`msui-log-log-view-tally`},p(`log/log-view.module.css`,`@layer msui.components {
.msui-log-log-view-log {
  gap: var(--msui-space-2);
  flex-direction: column;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
  display: flex;
}

.msui-log-log-view-filters {
  flex-wrap: wrap;
  flex: none;
}

.msui-log-log-view-kinds {
  flex-wrap: wrap;
  flex: none;
  display: flex;
}

.msui-log-log-view-search {
  flex: 8rem;
  min-width: 8rem;
}

.msui-log-log-view-entries {
  flex: 1 1 0;
  min-height: 0;
}

.msui-log-log-view-row {
  &[data-kind="error"] .msui-log-log-view-kind {
    color: var(--msui-danger);
  }

  &[data-kind="warning"] .msui-log-log-view-kind {
    color: var(--msui-warning);
  }

  &[data-kind="success"] .msui-log-log-view-kind {
    color: var(--msui-success);
  }

  &[data-kind="debug"] {
    color: var(--msui-text-muted);
  }
}

.msui-log-log-view-kind {
  color: var(--msui-text-subtle);
}

.msui-log-log-view-count {
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  font-variant-numeric: tabular-nums;
  flex: none;
}

.msui-log-log-view-tally {
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  font-variant-numeric: tabular-nums;

  &:empty {
    display: none;
  }
}

.msui-log-log-view-more {
  gap: var(--msui-space-2);
  flex-direction: column;
  display: flex;
}

.msui-log-log-view-moreGroup {
  flex-direction: column;
  align-items: stretch;
  display: flex;

  & + & {
    padding-top: var(--msui-space-2);
    border-top: 1px solid var(--msui-line);
  }
}
}
`)})))()}function R(e){let{log:r}=e,i={...U,...e.labels},l=t([r.sources,r.filter],(t,n)=>{let r=n.source,a=typeof r==`string`&&!t.includes(r)?[...t,r]:t;return!a.length&&r!==null?[]:[{source:null,label:i.messages,tip:i.messagesTip,icon:`message-square`},...a.map(t=>({source:t,label:t,tip:i.sourceTip(t),icon:e.sourceIcons?.[t]??`tag`}))]},(e,t)=>e.length===t.length&&e.every((e,n)=>e.source===t[n].source)),p=t([r.filtered,r.entries],(e,t)=>e.length?void 0:t.length?i.noMatch:i.empty),m=t(r.entries,e=>{let t={info:0,success:0,warning:0,error:0,debug:0};for(let n of e)t[n.kind]++;return t}),h=t=>{t(),e.onFilter?.(r.filter.value)},g=(e,n)=>x(b,{variant:`ghost`,size:`sm`,icon:x(v,{name:N[e]}),title:t(m,t=>i.counted(i.kind[e].tip,t[e])),"aria-label":i.kind[e].label,"data-log-kind":e,pressed:t(r.filter,t=>!!t.kinds?.includes(e)),onClick:()=>h(()=>r.toggleKind(e)),children:n?i.kind[e].label:x(`span`,{class:I.tally,children:t(m,t=>t[e]?String(t[e]):``)})}),_=t(r.filter,e=>e.source!==void 0||!!e.kinds?.some(e=>H.includes(e))),y=new n(void 0),C,w=()=>C?.(),D=()=>{let e=r.filter.value;return[...H.map(t=>({id:t,label:i.kind[t].label,icon:N[t],toggle:!0,checked:!!e.kinds?.includes(t),run:()=>h(()=>r.toggleKind(t))})),...l.value.map((t,n)=>({id:`source:${t.source??``}`,label:t.label,icon:t.icon,toggle:!0,checked:e.source===t.source,...n===0?{separated:!0}:{},run:()=>h(()=>r.setSource(r.filter.value.source===t.source?void 0:t.source))}))]};f(w);let k,A=!0,M=s(()=>{let e=r.filtered.value.length;A&&e&&k?.scrollToIndex(e-1)});return d(r.filtered,()=>{A&&M.request()}),S(`div`,{class:e.class?`${I.log} ${e.class}`:I.log,ref:e=>u(e,`scroll`,e=>{let t=e.target;t.querySelector?.(`:scope > [role="log"]`)&&(A=t.scrollTop+t.clientHeight>=t.scrollHeight-12)},{capture:!0,passive:!0}),children:[S(j,{label:i.filters,class:I.filters,children:[S(`div`,{class:I.kinds,role:`group`,"aria-label":i.kinds,children:[x(b,{variant:`ghost`,size:`sm`,icon:x(v,{name:`list`}),title:t(r.entries,e=>i.counted(i.allTip,e.length)),"aria-label":i.all,pressed:t(r.filter,a),onClick:()=>h(()=>r.setFilter(o))}),V.map(e=>g(e)),x(b,{variant:`ghost`,size:`sm`,icon:x(v,{name:`sliders-horizontal`}),title:i.more,"aria-label":i.more,"aria-expanded":t(y,e=>!!e),pressed:_,onClick:e=>{if(y.value)return w();let t=e.currentTarget;y.set(t),C=E(t.closest(`.msui-root`)??document.body,t,D(),()=>{C=void 0,y.set(void 0)})}})]}),x(T,{search:!0,size:`sm`,class:I.search,placeholder:i.filter,"aria-label":i.filterLabel,value:r.query,onInput:e=>r.setQuery(e)})]}),x(c,{when:p,children:e=>x(O,{children:e})}),x(F,{items:r.filtered,itemKey:e=>e.id,class:I.entries,edge:!0,role:`log`,"aria-label":i.list,ref:e=>{k=e},contentRef:e=>{e.setAttribute(`aria-live`,`off`),M.request()},slot:()=>z(i,e.onAction)})]})}function z(e,t){let r=new n(``),i=new n(``),a=document.createTextNode(``),o=x(`span`,{class:I.count,hidden:!0});o.append(a);let s=document.createTextNode(``),c,u=t?x(b,{variant:`ghost`,size:`xs`,rowState:!0,onClick:()=>{c?.action&&t(c.action,c)},children:s}):void 0;u&&(u.hidden=!0);let d=new Map,f=v({name:N.info,class:I.kind});d.set(`info`,f);let p=x(k,{class:I.row,icon:f,label:r,description:i,"data-kind":`info`,trailing:S(l,{children:[o,u??null]})});return{el:p,show(t){if(!t||t===c)return;c=t,g(p,`data-kind`,t.kind);let n=d.get(t.kind);n||d.set(t.kind,n=v({name:N[t.kind],class:I.kind})),n!==f&&(f.replaceWith(n),f=n),r.set(t.text),i.set(e.description(t));let l=t.count??1;g(o,`hidden`,l<2),l>1&&(a.data=e.count(l),g(o,`data-tip`,e.countTip(l))),u&&(g(u,`hidden`,!t.action),s.data=t.action?.label??``)}}}var B,V,H,U;function W(){return(W=e((()=>{r(),y(),_(),D(),w(),P(),h(),A(),L(),M(),i(),C(),B=new Intl.DateTimeFormat(void 0,{hour:`2-digit`,minute:`2-digit`,second:`2-digit`}),V=[`error`,`warning`,`info`],H=[`success`,`debug`],U={filters:`Log filters`,kinds:`Kinds`,sources:`Sources`,all:`All`,allTip:`Show everything`,kind:{info:{label:`Info`,tip:`Show the info messages`},success:{label:`Success`,tip:`Show what succeeded`},warning:{label:`Warnings`,tip:`Show the warnings`},error:{label:`Errors`,tip:`Show the errors`},debug:{label:`Debug`,tip:`Show the debug entries`}},counted:(e,t)=>t?`${e} (${t})`:e,more:`More filters`,moreTitle:`Filters`,messages:`Messages`,messagesTip:`Show the messages (no source)`,sourceTip:e=>`Show ${e}`,filter:`Filter`,filterLabel:`Filter the log`,list:`Log`,empty:`Nothing is logged yet.`,noMatch:`Nothing matches the filter.`,description:e=>[e.detail,e.code,e.source,B.format(e.time)].filter(e=>!!e).join(` · `),count:e=>`×${e}`,countTip:e=>`Written ${e} times`}})))()}export{W as n,R as t};