import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{a as r,i,t as a}from"./log-model-B3URwCYW.js";import{t as o}from"./host-C7ZQkkER.js";import{B as s,F as c,H as l,J as u,et as d,it as f,lt as p,n as m,r as h,s as g}from"./registry-CwTs2_wf.js";import{a as _,i as v,n as y,o as b}from"./writes-DYas6y14.js";import{n as x,r as S,t as C}from"./state-C4ROSwJx.js";import{n as w,t as T}from"./icon-BU2fdh5s.js";import{i as E,n as D}from"./button-DQVqugRL.js";import{n as O,r as k,t as A}from"./jsx-runtime-DeFC4CPr.js";import{n as j,t as M}from"./log-icons-D9IAj9aB.js";var N;function P(){return(P=e((()=>{h(),N={action:`msui-status-status-line-action`,announce:`msui-status-status-line-announce`,button:`msui-status-status-line-button`,chip:`msui-status-status-line-chip`,chipMain:`msui-status-status-line-chipMain`,chips:`msui-status-status-line-chips`,detail:`msui-status-status-line-detail`,drain:`msui-status-status-line-drain`,fill:`msui-status-status-line-fill`,main:`msui-status-status-line-main`,part:`msui-status-status-line-part`,parts:`msui-status-status-line-parts`,pill:`msui-status-status-line-pill`,"pill-in":`msui-status-status-line-pill-in`,progress:`msui-status-status-line-progress`,ring:`msui-status-status-line-ring`,spin:`msui-status-status-line-spin`,status:`msui-status-status-line-status`,text:`msui-status-status-line-text`,timed:`msui-status-status-line-timed`,words:`msui-status-status-line-words`},m(`status/status-line.module.css`,`@layer msui.components {
.msui-status-status-line-status {
  min-width: 0;
  max-width: 100%;
  color: var(--msui-status-ink, var(--msui-text));
  pointer-events: none;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  display: flex;

  & > * {
    pointer-events: auto;
  }
}

.msui-status-status-line-announce {
  clip-path: inset(50%);
  white-space: nowrap;
  width: 1px;
  height: 1px;
  position: absolute;
  overflow: hidden;
}

.msui-status-status-line-pill {
  --msui-icon-size: var(--msui-icon);
  align-items: center;
  gap: var(--msui-space-1);
  max-width: 100%;
  min-height: var(--msui-row);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  white-space: nowrap;
  text-shadow: 0 0 2px var(--msui-status-halo, var(--msui-bg)),
    0 0 6px var(--msui-status-halo, var(--msui-bg));
  animation: msui-status-status-line-pill-in var(--msui-enter);
  display: inline-flex;
  position: relative;

  &[data-kind="error"] {
    color: var(--msui-danger);
  }

  &[data-kind="warning"] {
    color: var(--msui-warning);
  }

  &[data-kind="success"] {
    color: var(--msui-success);
  }

  &[data-task] {
    animation: none;
  }
}

@keyframes msui-status-status-line-pill-in {
  from {
    opacity: 0;
    transform: translateY(var(--msui-rise));
  }
}

.msui-status-status-line-main {
  align-items: center;
  gap: var(--msui-space-1);
  min-width: 0;
  height: var(--msui-row);
  padding: 0 var(--msui-space-1);
  border-radius: var(--msui-radius-md);
  color: inherit;
  font: inherit;
  text-align: start;
  background: none;
  border: 0;
  display: inline-flex;

  &:is(button) {
    cursor: pointer;
  }

  &:is(button):hover .msui-status-status-line-text {
    text-underline-offset: 3px;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }
}

.msui-status-status-line-text {
  min-width: min(8ch, 100%);
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;
}

.msui-status-status-line-detail {
  color: var(--msui-status-muted, var(--msui-text-muted));
  margin-inline-start: var(--msui-space-1);
}

.msui-status-status-line-words {
  color: var(--msui-status-muted, var(--msui-text-muted));
  white-space: nowrap;
  flex: none;
}

.msui-status-status-line-parts {
  gap: var(--msui-space-2);
  min-width: 0;
  color: var(--msui-status-muted, var(--msui-text-muted));
  white-space: nowrap;
  flex: 0 auto;
  display: flex;
  overflow: hidden;
}

.msui-status-status-line-part {
  text-overflow: ellipsis;
  flex: 0 auto;
  min-width: 0;
  overflow: hidden;
}

.msui-status-status-line-action {
  height: var(--msui-row);
  padding: 0 var(--msui-space-2);
  border-radius: var(--msui-radius-md);
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  flex: none;
  font-weight: 600;

  &:hover {
    background: var(--msui-control-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }
}

.msui-status-status-line-button {
  --msui-icon-size: var(--msui-icon-sm);
  width: var(--msui-row);
  height: var(--msui-row);
  border-radius: var(--msui-radius-md);
  color: inherit;
  opacity: .8;
  cursor: pointer;
  background: none;
  border: 0;
  flex: none;
  place-items: center;
  padding: 0;
  display: grid;
  position: relative;

  &:hover {
    background: var(--msui-control-hover);
    opacity: 1;
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }

  &[hidden] {
    display: none;
  }
}

.msui-status-status-line-timed {
  flex: none;
  display: inline-flex;
  position: relative;
}

.msui-status-status-line-ring {
  pointer-events: none;
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  overflow: visible;

  & rect {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5px;
    stroke-dasharray: 100;
    stroke-linecap: round;
    opacity: .45;
    width: calc(100% - 1.5px);
    height: calc(100% - 1.5px);
    animation: msui-status-status-line-drain var(--msui-countdown, 3s) linear forwards;
  }

  .msui-status-status-line-pill[data-held] & rect {
    animation-play-state: paused;
  }
}

@keyframes msui-status-status-line-drain {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: 100px;
  }
}

.msui-status-status-line-progress {
  width: calc(12 * var(--msui-unit));
  height: var(--msui-unit);
  border-radius: var(--msui-radius-sm);
  background: var(--msui-line-strong);
  flex: none;
  display: block;
  overflow: hidden;

  &[hidden] {
    display: none;
  }
}

.msui-status-status-line-fill {
  background: var(--msui-accent);
  height: 100%;
  display: block;
}

.msui-status-status-line-spin {
  animation: 1s linear infinite msui-status-status-line-spin;
}

@keyframes msui-status-status-line-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .msui-status-status-line-ring rect, .msui-status-status-line-spin {
    animation: none;
  }
}

.msui-status-status-line-chips {
  justify-content: flex-end;
  gap: var(--msui-space-2);
  flex-wrap: wrap;
  min-width: 0;
  display: flex;
}

.msui-status-status-line-chip {
  --msui-icon-size: var(--msui-icon-sm);
  max-width: 100%;
  height: var(--msui-header);
  padding-inline: var(--msui-space-1);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-raised);
  box-shadow: var(--msui-shadow-float);
  color: var(--msui-text);
  white-space: nowrap;
  align-items: center;
  display: inline-flex;
}

.msui-status-status-line-chipMain {
  min-width: 0;
  height: var(--msui-row);
  padding: 0 var(--msui-space-2);
  border-radius: var(--msui-radius-md);
  color: inherit;
  font: inherit;
  font-size: var(--msui-text-md);
  line-height: var(--msui-leading-md);
  background: none;
  border: 0;
  align-items: center;
  display: inline-flex;

  &:enabled {
    cursor: pointer;
  }

  &:enabled:hover {
    background: var(--msui-control-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }
}
}
`)})))()}function F(e){let{status:n}=e,r={...V,...e.labels},o=e.onOpenLog?t=>{n.log.setFilter(t===`error`?i:a),e.onOpenLog?.(t)}:void 0,s=e.scope,c=!s||!!s.rest,u=s?t(n.current,e=>e&&(e.scope===void 0?s.rest:e.scope===s.id)?e:void 0):n.current,d=document.createTextNode(``);return c&&f([n.spoken],()=>b(d,n.spoken.value)),k(`div`,{class:e.class?`${N.status} ${e.class}`:N.status,children:[c?O(`div`,{class:N.announce,role:`status`,"aria-live":`polite`,children:d}):null,O(l,{when:u,children:e=>O(I,{kind:e.kind,icon:O(T,{name:M[e.kind]}),text:e.text,detail:e.detail,actions:e.actions,countdown:e.ms,onHold:t=>n.hold(e.id,t),tip:o?e.kind===`error`?r.showProblems:r.showLog:void 0,onClick:o?()=>o(e.kind):void 0,onDismiss:e.kind===`error`?()=>n.dismiss(e.id):void 0,labels:r})}),c?O(L,{status:n,labels:r}):null,e.after]})}function I(e){let n=e.labels?.dismiss??V.dismiss,r=0,i=0,a=!1,s=!1,f=S(void 0),m=c(()=>{s=!1,e.onDismiss?.()}),h=()=>{m.cancel(),s=!1,a||r<=0||(i=o.now(),s=!0,m.start(r))},g,_=t=>{t!==a&&(a=t,g&&y(g,`data-held`,t?``:!1),e.onHold?.(t),t?(s&&(r-=o.now()-i),m.cancel(),s=!1):h())};e.autoDismiss!==void 0&&e.onDismiss&&(d(e.autoDismiss,e=>{r=e??0,f.set(e),h()}),p(()=>m.cancel()));let v=t([f,C(e.countdown,void 0)],(e,t)=>e??t),b=k(u,{children:[e.icon,k(`span`,{class:N.text,children:[e.text,e.detail?` `:null,e.detail?O(`span`,{class:N.detail,children:e.detail}):null]}),e.after??null]});return k(`span`,{class:N.pill,"data-kind":e.kind,ref:e=>g=e,onPointerEnter:()=>_(!0),onPointerLeave:()=>_(!1),onFocusIn:()=>_(!0),onFocusOut:e=>{e.currentTarget.contains(e.relatedTarget)||_(!1)},children:[e.onClick?O(`button`,{type:`button`,class:N.main,"data-tip":e.tip,"aria-label":e.label,onClick:()=>e.onClick?.(),children:b}):O(`span`,{class:N.main,children:b}),e.actions?.map((e,t)=>t===0?k(`span`,{class:N.timed,children:[O(D,{size:`sm`,icon:e.icon,onClick:()=>e.run(),children:e.label}),O(l,{when:v,children:e=>O(`svg`,{class:N.ring,"aria-hidden":`true`,style:{"--msui-countdown":`${e}ms`},children:O(`rect`,{x:`0.75`,y:`0.75`,rx:`5`,pathLength:`100`})})})]}):O(D,{size:`sm`,icon:e.icon,onClick:()=>e.run(),children:e.label}))??null,e.onDismiss?O(`button`,{type:`button`,class:N.button,"aria-label":n,"data-tip":n,onClick:()=>e.onDismiss?.(),children:O(T,{name:`x`})}):null]})}function L(e){let{status:t}=e;return O(s,{each:t.taskIds,children:n=>O(R,{task:t.task(n),parts:t.parts(n),part:e=>t.task(e),labels:e.labels})})}function R(e){let{task:n}=e,r=e.labels?.progress??V.progress,i=e.parts&&e.part?(()=>{let n=t(e.parts,e=>e??H),i=e.part;return O(l,{when:t(n,e=>e.length>0),children:()=>O(`span`,{class:N.parts,children:O(s,{each:n,children:e=>O(z,{task:i(e),progress:r})})})})})():null,a=e.labels?.cancel??V.cancel,o=document.createTextNode(``),c=document.createTextNode(``),u=O(`span`,{class:N.words,children:c}),d=O(`span`,{class:N.fill}),p=O(`span`,{class:N.progress,role:`progressbar`,"aria-valuemin":`0`,"aria-valuemax":`100`,children:d}),m=O(`button`,{type:`button`,class:N.button,onClick:()=>n.value?.abort?.(),children:O(T,{name:`x`})}),h=k(`span`,{class:N.pill,"data-task":``,children:[k(`span`,{class:N.main,children:[O(T,{name:`loader-circle`,class:N.spin}),O(`span`,{class:N.text,children:o}),u,i,p]}),m]});return f([n],()=>{let e=n.value;if(!e)return;let t=Math.round((e.progress??0)*100);b(o,e.label);let i=e.detail??(e.progress===void 0?``:r(t));b(c,i),v(u,i!==``),v(p,e.progress!==void 0),_(d,`width`,`${t}%`),y(p,`aria-valuenow`,e.progress===void 0?void 0:String(t)),y(p,`aria-label`,e.label),y(m,`hidden`,!e.abort);let s=a(e.label);y(m,`aria-label`,s),y(m,`data-tip`,s)}),h}function z(e){let t=document.createTextNode(``),n=O(`span`,{class:N.part,children:t});return f([e.task],()=>{let n=e.task.value;n&&b(t,n.progress===void 0?n.label:`${n.label} ${e.progress(Math.round(n.progress*100))}`)}),n}function B(e){let t=e.labels?.clear??V.clear,n=e.labels?.clearTip??V.clearTip;return k(`div`,{class:e.class?`${N.chips} ${e.class}`:N.chips,children:[e.lead??null,O(s,{each:e.status.chips,by:e=>e.id,children:e=>k(`span`,{class:N.chip,children:[O(`button`,{type:`button`,class:N.chipMain,disabled:!e.activate,onClick:()=>e.activate?.(),children:O(`span`,{class:N.text,children:e.label})}),e.dismiss?O(`button`,{type:`button`,class:N.button,"aria-label":t(e.label),"data-tip":n,onClick:()=>e.dismiss?.(),children:O(T,{name:`x`})}):null]})})]})}var V,H;function U(){return(U=e((()=>{n(),E(),w(),g(),r(),j(),x(),P(),A(),V={showProblems:`Show the problems in the log`,showLog:`Show the log`,dismiss:`Dismiss`,cancel:e=>`Cancel ${e}`,clear:e=>`Clear ${e}`,clearTip:`Clear`,progress:e=>`${e} %`},H=[]})))()}export{U as a,I as i,B as n,F as r,V as t};