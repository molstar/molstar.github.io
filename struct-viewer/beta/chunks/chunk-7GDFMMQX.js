import{a as D}from"./chunk-UIOKEQEI.js";import{a as z,b as I}from"./chunk-GDGXUTAL.js";import{b as w}from"./chunk-5QQVQ5ZU.js";import{G as K,aa as x,ba as b,da as N,ea as P,g as R,ga as A,ja as t,k as y,ka as h,m as $,p as F,s as S,y as M}from"./chunk-FDD2WAGF.js";import{a as C}from"./chunk-ULMHBMOK.js";import{a as E,b as H}from"./chunk-LP5GEJHH.js";import{l as v}from"./chunk-NL5DRFJJ.js";var j={info:"info",success:"circle-check",warning:"triangle-alert",error:"circle-alert",debug:"terminal"};var n={action:"msui-status-status-line-action",announce:"msui-status-status-line-announce",button:"msui-status-status-line-button",chip:"msui-status-status-line-chip",chipMain:"msui-status-status-line-chipMain",chips:"msui-status-status-line-chips",detail:"msui-status-status-line-detail",drain:"msui-status-status-line-drain",fill:"msui-status-status-line-fill",main:"msui-status-status-line-main",part:"msui-status-status-line-part",parts:"msui-status-status-line-parts",pill:"msui-status-status-line-pill","pill-in":"msui-status-status-line-pill-in",progress:"msui-status-status-line-progress",ring:"msui-status-status-line-ring",spin:"msui-status-status-line-spin",status:"msui-status-status-line-status",text:"msui-status-status-line-text",timed:"msui-status-status-line-timed",words:"msui-status-status-line-words"};A("status/status-line.module.css",`@layer msui.components {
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
`);var L={showProblems:"Show the problems in the log",showLog:"Show the log",dismiss:"Dismiss",cancel:s=>`Cancel ${s}`,clear:s=>`Clear ${s}`,clearTip:"Clear",progress:s=>`${s} %`};function as(s){let{status:i}=s,o={...L,...s.labels},l=s.onOpenLog?a=>{i.log.setFilter(a==="error"?H:E),s.onOpenLog?.(a)}:void 0,c=s.scope,u=!c||!!c.rest,g=c?v(i.current,a=>a&&(a.scope===void 0?c.rest:a.scope===c.id)?a:void 0):i.current,m=document.createTextNode("");return u&&y([i.spoken],()=>x(m,i.spoken.value)),h("div",{class:s.class?`${n.status} ${s.class}`:n.status,children:[u?t("div",{class:n.announce,role:"status","aria-live":"polite",children:m}):null,t(S,{when:g,children:a=>t(O,{kind:a.kind,icon:t(w,{name:j[a.kind]}),text:a.text,detail:a.detail,actions:a.actions,countdown:a.ms,onHold:p=>i.hold(a.id,p),tip:l?a.kind==="error"?o.showProblems:o.showLog:void 0,onClick:l?()=>l(a.kind):void 0,onDismiss:a.kind==="error"?()=>i.dismiss(a.id):void 0,labels:o})}),u?t(B,{status:i,labels:o}):null,s.after]})}function O(s){let i=s.labels?.dismiss??L.dismiss,o=0,l=0,c=!1,u=!1,g=z(void 0),m=K(()=>{u=!1,s.onDismiss?.()}),a=()=>{m.cancel(),u=!1,!(c||o<=0)&&(l=C.now(),u=!0,m.start(o))},p,f=e=>{e!==c&&(c=e,p&&b(p,"data-held",e?"":!1),s.onHold?.(e),e?(u&&(o-=C.now()-l),m.cancel(),u=!1):a())};s.autoDismiss!==void 0&&s.onDismiss&&($(s.autoDismiss,e=>{o=e??0,g.set(e),a()}),R(()=>m.cancel()));let T=v([g,I(s.countdown,void 0)],(e,d)=>e??d),r=h(F,{children:[s.icon,h("span",{class:n.text,children:[s.text,s.detail?" ":null,s.detail?t("span",{class:n.detail,children:s.detail}):null]}),s.after??null]});return h("span",{class:n.pill,"data-kind":s.kind,ref:e=>p=e,onPointerEnter:()=>f(!0),onPointerLeave:()=>f(!1),onFocusIn:()=>f(!0),onFocusOut:e=>{e.currentTarget.contains(e.relatedTarget)||f(!1)},children:[s.onClick?t("button",{type:"button",class:n.main,"data-tip":s.tip,"aria-label":s.label,onClick:()=>s.onClick?.(),children:r}):t("span",{class:n.main,children:r}),s.actions?.map((e,d)=>d===0?h("span",{class:n.timed,children:[t(D,{size:"sm",icon:e.icon,onClick:()=>e.run(),children:e.label}),t(S,{when:T,children:k=>t("svg",{class:n.ring,"aria-hidden":"true",style:{"--msui-countdown":`${k}ms`},children:t("rect",{x:"0.75",y:"0.75",rx:"5",pathLength:"100"})})})]}):t(D,{size:"sm",icon:e.icon,onClick:()=>e.run(),children:e.label}))??null,s.onDismiss?t("button",{type:"button",class:n.button,"aria-label":i,"data-tip":i,onClick:()=>s.onDismiss?.(),children:t(w,{name:"x"})}):null]})}function B(s){let{status:i}=s;return t(M,{each:i.taskIds,children:o=>t(Y,{task:i.task(o),parts:i.parts(o),part:l=>i.task(l),labels:s.labels})})}function Y(s){let{task:i}=s,o=s.labels?.progress??L.progress,l=s.parts&&s.part?(()=>{let r=v(s.parts,d=>d??q),e=s.part;return t(S,{when:v(r,d=>d.length>0),children:()=>t("span",{class:n.parts,children:t(M,{each:r,children:d=>t(G,{task:e(d),progress:o})})})})})():null,c=s.labels?.cancel??L.cancel,u=document.createTextNode(""),g=document.createTextNode(""),m=t("span",{class:n.words,children:g}),a=t("span",{class:n.fill}),p=t("span",{class:n.progress,role:"progressbar","aria-valuemin":"0","aria-valuemax":"100",children:a}),f=t("button",{type:"button",class:n.button,onClick:()=>i.value?.abort?.(),children:t(w,{name:"x"})}),T=h("span",{class:n.pill,"data-task":"",children:[h("span",{class:n.main,children:[t(w,{name:"loader-circle",class:n.spin}),t("span",{class:n.text,children:u}),m,l,p]}),f]});return y([i],()=>{let r=i.value;if(!r)return;let e=Math.round((r.progress??0)*100);x(u,r.label);let d=r.detail??(r.progress===void 0?"":o(e));x(g,d),P(m,d!==""),P(p,r.progress!==void 0),N(a,"width",`${e}%`),b(p,"aria-valuenow",r.progress===void 0?void 0:String(e)),b(p,"aria-label",r.label),b(f,"hidden",!r.abort);let k=c(r.label);b(f,"aria-label",k),b(f,"data-tip",k)}),T}var q=[];function G(s){let i=document.createTextNode(""),o=t("span",{class:n.part,children:i});return y([s.task],()=>{let l=s.task.value;l&&x(i,l.progress===void 0?l.label:`${l.label} ${s.progress(Math.round(l.progress*100))}`)}),o}export{j as a,L as b,as as c,O as d};
