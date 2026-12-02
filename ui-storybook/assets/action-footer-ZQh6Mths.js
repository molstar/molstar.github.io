import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{H as r,P as i,S as a,dt as o,n as s,r as c,s as l,ut as u}from"./registry-CwTs2_wf.js";import{n as d,t as f}from"./state-C4ROSwJx.js";import{n as p,t as m}from"./icon-BU2fdh5s.js";import{n as h,r as g,t as _}from"./jsx-runtime-DeFC4CPr.js";var v;function y(){return(y=e((()=>{c(),v={apply:`msui-action-footer-apply`,footer:`msui-action-footer-footer`,info:`msui-action-footer-info`,reason:`msui-action-footer-reason`,reset:`msui-action-footer-reset`,secondary:`msui-action-footer-secondary`,secondaryLabel:`msui-action-footer-secondaryLabel`,spin:`msui-action-footer-spin`},s(`components/action-footer/action-footer.module.css`,`@layer msui.components {
.msui-action-footer-footer {
  height: var(--msui-row);
  padding-inline: var(--msui-inner);
  font: var(--msui-text-sm) / var(--msui-leading-sm) var(--msui-font-sans);
  --msui-icon-size: var(--msui-icon);
  align-items: center;
  display: flex;
}

.msui-action-footer-reset, .msui-action-footer-secondary, .msui-action-footer-apply {
  height: var(--msui-control-height);
  border-radius: var(--msui-radius-md);
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  align-items: center;
  display: flex;

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }

  &:disabled, &[aria-disabled="true"] {
    color: var(--msui-text-subtle);
    cursor: default;
  }
}

.msui-action-footer-reset {
  width: var(--msui-control-height);
  margin-inline: calc((var(--msui-icon-slot) - var(--msui-control-height)) / 2);
  color: var(--msui-text-subtle);
  flex: none;
  justify-content: center;
  padding: 0;

  &:hover, &:focus-visible {
    color: var(--msui-text);
  }
}

.msui-action-footer-info {
  min-width: 0;
  color: var(--msui-text-subtle);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  flex: 1;
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;
}

.msui-action-footer-reset + .msui-action-footer-info {
  margin-inline-start: var(--msui-icon-gap);
}

.msui-action-footer-apply {
  gap: var(--msui-icon-gap);
  padding-inline: var(--msui-control-inset) var(--msui-space-1);
  color: var(--msui-accent);
  font-weight: var(--msui-weight-strong);
  flex: none;
  margin-inline-start: auto;

  &:hover:not(:disabled, [aria-disabled="true"]) {
    color: var(--msui-accent-strong);

    & > span {
      text-underline-offset: 3px;
      text-decoration: underline;
    }
  }
}

.msui-action-footer-secondary {
  min-width: 0;
  padding-inline: var(--msui-control-inset);
  color: var(--msui-text-muted);
  flex: 0 auto;

  &[aria-disabled="true"] {
    color: var(--msui-text-subtle);
    cursor: default;
  }

  &:hover:not(:disabled, [aria-disabled="true"]) {
    color: var(--msui-text);

    & > span {
      text-underline-offset: 3px;
      text-decoration: underline;
    }
  }
}

.msui-action-footer-secondaryLabel {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.msui-action-footer-footer:not(:has(.msui-action-footer-info)) .msui-action-footer-secondary {
  margin-inline-start: auto;
}

.msui-action-footer-secondary ~ .msui-action-footer-apply {
  margin-inline-start: 0;
}

.msui-action-footer-spin {
  animation: .9s linear infinite msui-action-footer-spin;
}

@keyframes msui-action-footer-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .msui-action-footer-spin {
    animation-duration: 2.7s;
  }
}

.msui-action-footer-reason {
  clip-path: inset(50%);
  white-space: nowrap;
  width: 1px;
  height: 1px;
  position: absolute;
  overflow: hidden;
}
}
`)})))()}function b(e){let n=f(e.busy,!1),s=f(e.disabled,!1),c=t([n,s],(e,t)=>e||t),l=t([n,s,f(e.reason,void 0)],(e,t,n)=>!e&&t&&n?n:void 0),d=t([l,f(e.title,void 0)],(e,t)=>e??t),p=a(`msui-action-reason`),_=u(`ActionFooter`),y=t=>{if(t.key!==`Enter`||t.defaultPrevented||t.isComposing||t.altKey||t.ctrlKey||t.metaKey)return;let n=t.target;x(n)&&!c.value&&(t.preventDefault(),n.dispatchEvent(new Event(`change`,{bubbles:!0})),queueMicrotask(()=>{c.value||e.onApply?.()}))},b=t=>e.onApply&&queueMicrotask(()=>{let e=t.parentElement;e&&!_.disposed&&o(_,()=>i(e,`keydown`,y))});return g(`div`,{class:v.footer,ref:e=>b(e),children:[e.onReset?h(`button`,{type:`button`,class:v.reset,"data-tip":`Set defaults`,"aria-label":`Set defaults`,onClick:()=>e.onReset?.(),children:h(m,{name:`list-restart`})}):null,e.info===void 0?null:h(`span`,{class:v.info,children:e.info}),e.secondary?h(`button`,{type:`button`,class:v.secondary,disabled:n,"aria-disabled":t(f(e.secondary.reason,void 0),e=>e?`true`:void 0),"aria-description":t(f(e.secondary.reason,void 0),e=>e||void 0),"data-tip":t(f(e.secondary.reason,void 0),e=>e||void 0),onClick:()=>{f(e.secondary?.reason,void 0).value||e.secondary?.onClick()},children:h(`span`,{class:v.secondaryLabel,children:e.secondary.label})}):null,e.onApply?g(`button`,{type:`button`,class:v.apply,disabled:t([c,l],(e,t)=>e&&!t),"aria-disabled":t(l,e=>e?`true`:void 0),"aria-describedby":t(l,e=>e?p:void 0),"data-tip":d,onClick:()=>{c.value||e.onApply?.()},children:[h(r,{when:n,children:()=>h(m,{name:`loader-circle`,class:v.spin})}),h(`span`,{children:e.label})]}):null,e.onApply?h(`span`,{class:v.reason,id:p,children:t(l,e=>e??``)}):null]})}function x(e){return!(e instanceof HTMLInputElement)||e.getAttribute(`role`)===`combobox`||e.getAttribute(`aria-expanded`)===`true`?!1:[`text`,`number`,`search`,`url`,`email`,`tel`,``].includes(e.type)}function S(){return(S=e((()=>{n(),l(),d(),p(),y(),_()})))()}export{S as n,b as t};