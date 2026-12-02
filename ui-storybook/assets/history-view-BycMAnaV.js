import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./model-BxDlfbum.js";import{t as r}from"./reactive-CC9dIcdU.js";import{c as i,d as a,s as o,t as s}from"./keys-CtsZbzPh.js";import{A as c,H as l,J as u,et as d,n as f,r as p,s as m}from"./registry-CwTs2_wf.js";import{n as h,t as g}from"./icon-BU2fdh5s.js";import{i as _,n as v}from"./button-DQVqugRL.js";import{n as y,r as b,t as x}from"./jsx-runtime-DeFC4CPr.js";import{a as S,d as C,m as w,p as T}from"./view-frame-i1yurYjp.js";import{r as E,t as D}from"./virtual-list-bmbM5Lxj.js";var O;function k(){return(k=e((()=>{p(),O={action:`msui-history-history-view-action`,blocked:`msui-history-history-view-blocked`,count:`msui-history-history-view-count`,history:`msui-history-history-view-history`,row:`msui-history-history-view-row`,steps:`msui-history-history-view-steps`,toolbar:`msui-history-history-view-toolbar`,unsafe:`msui-history-history-view-unsafe`},f(`history/history-view.module.css`,`@layer msui.components {
.msui-history-history-view-history {
  gap: var(--msui-space-2);
  flex-direction: column;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
  display: flex;
}

.msui-history-history-view-toolbar {
  flex-wrap: wrap;
}

.msui-history-history-view-count {
  white-space: nowrap;
  min-width: 0;
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  font-variant-numeric: tabular-nums;
  text-align: end;
  flex: 1;
  overflow: hidden;
}

.msui-history-history-view-blocked {
  --msui-icon-size: var(--msui-icon-sm);
  align-items: center;
  gap: var(--msui-space-1);
  min-height: var(--msui-row);
  padding-inline: var(--msui-inner);
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  margin: 0;
  display: flex;
}

.msui-history-history-view-steps {
  flex: 1 1 0;
  min-height: 0;
}

.msui-history-history-view-row {
  &[data-state="current"] {
    background: var(--msui-accent-muted);

    & .msui-slot {
      color: var(--msui-accent);
    }
  }

  &[data-state="undone"] {
    color: var(--msui-text-subtle);
  }

  &[data-state="run"] {
    color: var(--msui-text-muted);
  }

  &:hover {
    background: var(--msui-control-hover);
  }

  &:not(:hover, :focus-within) .msui-history-history-view-action {
    opacity: 0;
  }
}

.msui-history-history-view-action {
  flex: none;
}

.msui-history-history-view-unsafe {
  --msui-icon-size: var(--msui-icon-sm);
  color: var(--msui-warning);
  display: inline-flex;
}
}
`)})))()}var A,j;function M(){return(M=e((()=>{A={undo:`edit.undo`,redo:`edit.redo`},j={undo:{key:`z`,mod:!0},redo:{key:`z`,mod:!0,shift:!0}}})))()}function N(e={}){let t=Math.max(1,e.runs??3),n=e.repeated??H.repeated,r=new Map,i;return(e,a,o=U)=>{let s=e.length;for(let t=0;t<e.length;t++)if(e[t].unsafe){s=t;break}let c=e.length===0,l=s===e.length;i&&i.current===c&&i.reachable===l||(i={kind:`start`,key:`start`,current:c,reachable:l});let u=[i],d=new Map,f=(e,i,a,s)=>{let c=o.has(e.id),l=r.get(e.id);l&&l.step===e&&l.undone===i&&l.current===a&&l.reachable===s&&l.expanded===c||(l={step:e,undone:i,current:a,reachable:s,expanded:c,rows:F(e,i,a,s,c,t,n,l?.rows)}),d.set(e.id,l);for(let e of l.rows)u.push(e)};for(let t=e.length-1;t>=0;t--)f(e[t],!1,t===0,t<=s);for(let e of a)f(e,!0,!1,!0);return r=d,u}}function P(e){let t=[];for(let n of e){let e=t[t.length-1];e&&e.label===n?e.count++:t.push({label:n,count:1})}return t}function F(e,t,n,r,i,a,o,s){let c=[{kind:`step`,key:`s${e.id}`,step:e,undone:t,current:n,reachable:r}];if(e.runCount>1){let n=e.runCount-e.droppedRuns,r=t=>e.firstRuns?e.firstRuns(t):e.lastRuns(n).slice(0,t),s=r(i?n:Math.min(n,W)),l=P(s),u=+(e.droppedRuns===0&&l[0]?.label===e.label);s.length<n&&l.length-u<=a&&(s=r(n),l=P(s)),u&&l.shift();let d=l.length>a||s.length<n,f=d&&!i?l.slice(0,a):l;for(let n=0;n<f.length;n++){let r=f[n];c.push({kind:`run`,key:`r${e.id}:${n}`,label:r.count>1?o(r.label,r.count):r.label,undone:t})}let p=e.droppedRuns+(n-s.length);for(let e=f.length;e<l.length;e++)p+=l[e].count;(p>0||d&&i)&&c.push({kind:`more`,key:`m${e.id}`,step:e,earlier:p,expanded:i&&d,expandable:d,undone:t})}if(!s?.length)return c;let l=new Map;for(let e of s)l.set(e.key,e);for(let e=0;e<c.length;e++){let t=l.get(c[e].key);t&&I(t,c[e])&&(c[e]=t)}return c}function I(e,t){if(e.kind!==t.kind||e.kind===`start`)return!1;if(e.kind===`run`)return e.label===t.label&&e.undone===t.undone;if(e.kind===`more`){let n=t;return e.step.id===n.step.id&&e.earlier===n.earlier&&e.expanded===n.expanded&&e.expandable===n.expandable&&e.undone===n.undone}let n=t;return e.step===n.step&&e.undone===n.undone&&e.current===n.current&&e.reachable===n.reachable}function L(e,r,i){return r?new n({aria:r,hint:a(r)}):i?t([i.keymap.layers,i.commands],()=>{let t=i.registered(A[e]);return G(t?i.shortcut(t):j[e])}):new n(G(j[e]))}function R(e){let{history:r}=e,i={...H,...e.labels},a=e.originIcons??z,o=L(`undo`,e.keys?.undo,e.commands),s=L(`redo`,e.keys?.redo,e.commands),f=new n(new Set),p=e=>{let t=new Set(f.value);t.delete(e)||t.add(e),f.set(t)},m=N({runs:e.runs,repeated:i.repeated}),h=t([r.steps,r.redoable,f],m),_=t(r.running,e=>e>0),x=t([r.undoBlocked,r.steps,o],(e,t,n)=>e?.reason??i.undoTip(t[0]?.label??``,n.hint)),w=t([r.redoable,_,s],(e,t,n)=>t?r.labels.running:e.length?i.redoTip(e[0].label,n.hint):r.labels.nothingToRedo),E=t([r.undoBlocked,r.steps],(e,t)=>t.length&&e&&e.code!==`running`?e.reason:void 0),k=t(r.steps,e=>i.count(e.length)),A=t=>void t.then(t=>e.onResult?.(t)),j=e.actions,M=()=>j?void j.undo():A(r.undo()),P=()=>j?void j.redo():A(r.redo()),F=e=>j?void j.moveTo(e):A(r.moveTo(e)),I,R=c(()=>{let e=h.value.findIndex(e=>(e.kind===`start`||e.kind===`step`)&&e.current);e>=0&&I?.scrollToIndex(e)});d(r.lastMove,()=>R.request());let B=e=>{if(e.kind===`start`)return y(C,{class:O.row,role:`listitem`,icon:`history`,label:i.start,description:i.startDescription,"data-state":e.current?`current`:`done`,"aria-current":e.current?`step`:void 0,trailing:e.current?void 0:y(v,{class:O.action,variant:`ghost`,size:`xs`,icon:y(g,{name:`undo-2`}),title:i.undoAll,disabled:!e.reachable||_,onClick:()=>F(void 0)})});if(e.kind===`run`)return y(C,{class:O.row,role:`listitem`,level:1,label:e.label,"data-state":e.undone?`undone`:`run`});if(e.kind===`more`)return y(C,{class:O.row,role:`listitem`,level:1,label:e.earlier&&e.earlier===e.step.droppedRuns?i.earlierRuns(e.earlier):e.earlier?i.moreRuns(e.earlier):i.allRuns(e.step.runCount),"data-state":e.undone?`undone`:`run`,"data-more":``,trailing:e.expandable?y(v,{variant:`ghost`,size:`xs`,pressed:e.expanded,"aria-label":i.showRunsName(e.step.label),onClick:()=>p(e.step.id),children:i.showRuns}):void 0});let{step:t}=e,n=b(u,{children:[t.unsafe?y(`span`,{class:O.unsafe,"data-tip":t.unsafe,role:`img`,"aria-label":t.unsafe,children:y(g,{name:`triangle-alert`})}):null,e.current?null:y(v,{class:O.action,variant:`ghost`,size:`xs`,icon:y(g,{name:e.undone?`redo-2`:`undo-2`}),title:e.undone?i.redoTo(t.label):i.undoTo(t.label),disabled:!e.reachable||_,onClick:()=>F(t.id)})]});return y(C,{class:O.row,role:`listitem`,icon:a[t.origin.kind]??`history`,label:t.label,description:i.description(i.origin(t.origin.kind),t.time,t.target),"data-state":e.undone?`undone`:e.current?`current`:`done`,"data-unsafe":t.unsafe?``:void 0,"aria-current":e.current?`step`:void 0,trailing:n})};return b(`div`,{class:e.class?`${O.history} ${e.class}`:O.history,children:[b(T,{label:i.toolbar,class:O.toolbar,children:[y(v,{variant:`ghost`,size:`sm`,icon:y(g,{name:`undo-2`}),title:x,"aria-label":i.undo,"aria-description":t(r.undoBlocked,e=>e?.reason),"aria-keyshortcuts":t(o,e=>e.aria),disabled:t(r.undoBlocked,e=>!!e),onClick:M,children:i.undo}),y(v,{variant:`ghost`,size:`sm`,icon:y(g,{name:`redo-2`}),title:w,"aria-label":i.redo,"aria-keyshortcuts":t(s,e=>e.aria),disabled:t([r.canRedo,_],(e,t)=>!e||t),onClick:P,children:i.redo}),y(`span`,{class:O.count,children:k}),e.onOpenLog?y(v,{variant:`ghost`,size:`sm`,icon:y(g,{name:`scroll-text`}),title:i.logTip,"aria-label":i.log,onClick:()=>e.onOpenLog?.()}):null]}),y(l,{when:r.checkpointsOff,children:()=>b(`p`,{class:O.blocked,role:`note`,"data-large-scene":``,children:[y(g,{name:`triangle-alert`}),y(`span`,{children:i.largeScene})]})}),y(l,{when:E,children:e=>b(`p`,{class:O.blocked,role:`note`,children:[y(g,{name:`info`}),y(`span`,{children:e})]})}),y(l,{when:t(h,e=>e.length>1),fallback:()=>y(S,{children:i.empty}),children:()=>y(D,{items:h,itemKey:e=>e.key,class:O.steps,edge:!0,role:`list`,"aria-label":i.list,ref:e=>{I=e},contentRef:()=>R.request(),children:B})})]})}var z,B,V,H,U,W,G;function K(){return(K=e((()=>{r(),i(),_(),h(),E(),m(),w(),k(),M(),x(),z={person:`user`,agent:`bot`,script:`file-code`,url:`download`,link:`link`},B={person:`You`,agent:`The assistant`,script:`A script`,url:`A link`,link:`A linked view`},V=new Intl.DateTimeFormat(void 0,{hour:`2-digit`,minute:`2-digit`,second:`2-digit`}),H={toolbar:`History`,undo:`Undo`,redo:`Redo`,undoTip:(e,t)=>`Undo ${e}${t?` (${t})`:``}`,redoTip:(e,t)=>`Redo ${e}${t?` (${t})`:``}`,undoTo:e=>`Undo to ${e}`,redoTo:e=>`Redo to ${e}`,start:`Start`,startDescription:`Before the first step`,undoAll:`Undo every step`,count:e=>e?`${e} step${e===1?``:`s`}`:``,list:`Steps`,empty:`Nothing has happened yet. Each change shows here; Undo takes the latest back.`,earlierRuns:e=>`${e} earlier not kept`,moreRuns:e=>`+${e} more`,repeated:(e,t)=>`${e} ×${t}`,allRuns:e=>`All ${e} runs`,showRuns:`Show all`,showRunsName:e=>`Show all runs of ${e}`,origin:e=>B[e]??e,description:(e,t,n)=>`${n?`${n} · `:``}${e} · ${V.format(t)}`,log:`Log`,logTip:`Show the log: every message, warning and error`,largeScene:`History marks where undo now stops: this scene is too large to keep a checkpoint for every step.`},U=new Set,W=64,G=e=>e?{aria:s(e),hint:o(e)}:{}})))()}export{K as i,H as n,R as r,z as t};