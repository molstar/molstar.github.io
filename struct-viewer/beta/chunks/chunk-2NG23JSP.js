import{b as a}from"./chunk-GDGXUTAL.js";import{b as c}from"./chunk-5QQVQ5ZU.js";import{B as h,Z as x,e as v,f as y,ga as w,ja as o,ka as d,s as g}from"./chunk-FDD2WAGF.js";import{l as i}from"./chunk-NL5DRFJJ.js";var r={apply:"msui-action-footer-apply",footer:"msui-action-footer-footer",info:"msui-action-footer-info",reason:"msui-action-footer-reason",reset:"msui-action-footer-reset",secondary:"msui-action-footer-secondary",secondaryLabel:"msui-action-footer-secondaryLabel",spin:"msui-action-footer-spin"};w("components/action-footer/action-footer.module.css",`@layer msui.components {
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
`);function T(n){let l=a(n.busy,!1),f=a(n.disabled,!1),u=i([l,f],(e,t)=>e||t),s=i([l,f,a(n.reason,void 0)],(e,t,p)=>!e&&t&&p?p:void 0),M=i([s,a(n.title,void 0)],(e,t)=>e??t),m=x("msui-action-reason"),b=v("ActionFooter"),k=e=>{if(e.key!=="Enter"||e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return;let t=e.target;!E(t)||u.value||(e.preventDefault(),t.dispatchEvent(new Event("change",{bubbles:!0})),queueMicrotask(()=>{u.value||n.onApply?.()}))},A=e=>n.onApply&&queueMicrotask(()=>{let t=e.parentElement;t&&!b.disposed&&y(b,()=>h(t,"keydown",k))});return d("div",{class:r.footer,ref:e=>A(e),children:[n.onReset?o("button",{type:"button",class:r.reset,"data-tip":"Set defaults","aria-label":"Set defaults",onClick:()=>n.onReset?.(),children:o(c,{name:"list-restart"})}):null,n.info!==void 0?o("span",{class:r.info,children:n.info}):null,n.secondary?o("button",{type:"button",class:r.secondary,disabled:l,"aria-disabled":i(a(n.secondary.reason,void 0),e=>e?"true":void 0),"aria-description":i(a(n.secondary.reason,void 0),e=>e||void 0),"data-tip":i(a(n.secondary.reason,void 0),e=>e||void 0),onClick:()=>{a(n.secondary?.reason,void 0).value||n.secondary?.onClick()},children:o("span",{class:r.secondaryLabel,children:n.secondary.label})}):null,n.onApply?d("button",{type:"button",class:r.apply,disabled:i([u,s],(e,t)=>e&&!t),"aria-disabled":i(s,e=>e?"true":void 0),"aria-describedby":i(s,e=>e?m:void 0),"data-tip":M,onClick:()=>{u.value||n.onApply?.()},children:[o(g,{when:l,children:()=>o(c,{name:"loader-circle",class:r.spin})}),o("span",{children:n.label})]}):null,n.onApply?o("span",{class:r.reason,id:m,children:i(s,e=>e??"")}):null]})}function E(n){return!(n instanceof HTMLInputElement)||n.getAttribute("role")==="combobox"||n.getAttribute("aria-expanded")==="true"?!1:["text","number","search","url","email","tel",""].includes(n.type)}export{T as a};
