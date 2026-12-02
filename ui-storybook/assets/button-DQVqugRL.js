import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,p as n}from"./model-BxDlfbum.js";import{t as r}from"./reactive-CC9dIcdU.js";import{H as i,J as a,n as o,r as s,s as c}from"./registry-CwTs2_wf.js";import{n as l,t as u}from"./state-C4ROSwJx.js";import{n as d,t as f}from"./icon-BU2fdh5s.js";import{n as p,r as m,t as h}from"./jsx-runtime-DeFC4CPr.js";var g;function _(){return(_=e((()=>{s(),g={block:`msui-button-block`,button:`msui-button-button`,danger:`msui-button-danger`,ghost:`msui-button-ghost`,icon:`msui-button-icon`,iconOnly:`msui-button-iconOnly`,iconPart:`msui-button-iconPart`,overlay:`msui-button-overlay`,primary:`msui-button-primary`,small:`msui-button-small`,spin:`msui-button-spin`,tiny:`msui-button-tiny`,toolChevron:`msui-button-toolChevron`,toolLabel:`msui-button-toolLabel`,toolbar:`msui-button-toolbar`},o(`components/button/button.module.css`,`@layer msui.components {
.msui-button-button {
  --msui-button-height: var(--msui-row);
  --msui-button-icon: var(--msui-icon);
  justify-content: center;
  align-items: center;
  gap: var(--msui-space-1);
  height: max(var(--msui-button-height), var(--msui-touch-target, 0px));
  padding: 0 var(--msui-space-2);
  border-radius: var(--msui-radius-md);
  background: var(--msui-control);
  color: var(--msui-text);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  white-space: nowrap;
  transition: background var(--msui-motion-fast) var(--msui-ease),
    color var(--msui-motion-fast) var(--msui-ease);
  display: inline-flex;

  &:hover:not(:disabled, [aria-disabled="true"]) {
    background: var(--msui-control-hover);
  }

  &:active:not(:disabled, [aria-disabled="true"]), &[aria-pressed="true"], &[aria-expanded="true"]:not([aria-haspopup]) {
    background: var(--msui-control-active);
    box-shadow: inset 0 0 0 1px var(--msui-selected-edge);
  }

  &:disabled, &[aria-disabled="true"] {
    color: var(--msui-text-subtle);
  }
}

.msui-button-primary {
  background: color-mix(in oklab, var(--msui-accent), transparent 84%);
  color: var(--msui-accent-strong);
  font-weight: var(--msui-weight-strong);

  &:hover:not(:disabled, [aria-disabled="true"]) {
    background: color-mix(in oklab, var(--msui-accent), transparent 76%);
  }

  &:active:not(:disabled, [aria-disabled="true"]), &[aria-pressed="true"], &[aria-expanded="true"]:not([aria-haspopup]) {
    background: color-mix(in oklab, var(--msui-accent), transparent 70%);
    box-shadow: inset 0 0 0 1px var(--msui-selected-edge);
  }

  &:disabled {
    background: color-mix(in oklab, var(--msui-accent), transparent 92%);
    color: var(--msui-text-subtle);
  }
}

.msui-button-block {
  width: 100%;
}

.msui-button-ghost {
  background: none;
}

.msui-button-danger:hover:not(:disabled, [aria-disabled="true"]) {
  background: var(--msui-danger);
  color: var(--msui-on-accent);
}

.msui-button-small {
  --msui-button-height: var(--msui-control-height);
  --msui-button-icon: var(--msui-icon-sm);
  padding: 0 var(--msui-control-inset);
}

.msui-button-tiny {
  --msui-button-height: var(--msui-control-height);
  --msui-button-icon: var(--msui-icon-sm);
  padding: 0 var(--msui-space-1);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
}

.msui-button-iconOnly {
  width: max(var(--msui-button-height), var(--msui-touch-target, 0px));
  flex: none;
  padding: 0;
}

.msui-button-icon {
  --msui-icon-size: var(--msui-button-icon);
  display: inline-flex;
}

.msui-button-iconPart {
  display: contents;

  &[hidden] {
    display: none;
  }
}

.msui-button-spin {
  animation: .9s linear infinite msui-button-spin;
}

@keyframes msui-button-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .msui-button-spin {
    animation-duration: 2.7s;
  }
}

.msui-button-overlay {
  z-index: 1;
  --msui-icon-size: var(--msui-icon-sm);
  color: #fff;
  cursor: pointer;
  background: #141418d1;
  border-radius: 50%;
  place-items: center;
  width: 18px;
  height: 18px;
  padding: 0;
  display: inline-grid;
  position: absolute;
  box-shadow: 0 0 0 1px #ffffffb3;

  &:hover {
    background: #141418f5;
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: 1px;
  }
}

.msui-button-toolbar {
  align-items: center;
  gap: var(--msui-space-1);
  flex-wrap: wrap;
  min-width: 0;
  display: flex;
  container-type: inline-size;
}

.msui-button-toolChevron {
  display: inline-flex;
}

@container (width >= 300px) {
  .msui-button-toolbar > [data-group-start]:not(:first-child) {
    margin-inline-start: var(--msui-space-2);
  }
}

@container (width < 400px) {
  .msui-button-toolLabel[data-hideable] {
    display: none;
  }

  .msui-button-toolbar > [data-icon-tool] {
    width: max(var(--msui-control-height), var(--msui-touch-target, 0px));
    padding: 0;
  }
}

.msui-button-toolbar[data-strip] {
  grid-auto-flow: column;
  grid-auto-columns: minmax(var(--msui-strip-height), 1fr);
  padding: var(--msui-surface-pad);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-sunken);
  box-shadow: var(--msui-surface-edge);
  gap: 0;
  display: grid;

  & > button {
    --msui-button-height: var(--msui-strip-height);
    --msui-button-icon: var(--msui-strip-icon);
    border-radius: max(0px, calc(var(--msui-radius-lg) - var(--msui-surface-pad)));
    width: auto;
    color: var(--msui-text-muted);
    background: none;
    padding: 0;

    &:hover:not(:disabled, [aria-disabled="true"]) {
      color: var(--msui-text);
    }
  }

  & .msui-button-toolLabel {
    display: none;
  }
}
}
`)})))()}function v(e){let r=e.reason,o=e.busy===void 0?void 0:u(e.busy,!1),s=o===void 0?e.rowState:e.rowState===void 0?o:t([o,u(e.rowState,!1)],(e,t)=>!!(e||t)),c=r===void 0&&o===void 0?void 0:t([u(r,void 0),o??u(!1,!1)],(e,t)=>e||t?`true`:void 0),l=r===void 0?e.title:t([u(r,void 0),u(e.title,void 0)],(e,t)=>e||t),d=n(e.variant),h=d?`default`:e.variant??`default`,_=e.icon!==void 0&&e.children===void 0,v=[g.button,h==="default"?``:g[h],e.size===`sm`?g.small:e.size===`xs`?g.tiny:``,_?g.iconOnly:``,e.block?g.block:``,e.class??``].filter(Boolean).join(` `);return m(`button`,{type:`button`,class:v,classList:d?Object.fromEntries([`primary`,`ghost`,`danger`].map(n=>[g[n],t(e.variant,e=>e===n)])):void 0,"data-tip":l,"data-icon-only":_?``:void 0,"aria-label":e[`aria-label`]??(_?e.title:void 0),"aria-description":r===void 0?e[`aria-description`]:t(u(r,void 0),e=>e||void 0),"aria-disabled":c,"aria-keyshortcuts":e[`aria-keyshortcuts`],disabled:e.disabled,"aria-busy":o===void 0?void 0:t(o,e=>e?`true`:void 0),"aria-pressed":e.pressed,"aria-expanded":e[`aria-expanded`],"aria-controls":e[`aria-controls`],"data-row-state":s===void 0?void 0:t(u(s,!1),e=>e?``:void 0),onClick:t=>{r!==void 0&&u(r,void 0).value||o?.value||e.onClick?.(t)},children:[e.icon===void 0?null:p(`span`,{class:g.icon,children:o===void 0?S(e.icon):m(a,{children:[p(`span`,{class:g.iconPart,hidden:o,children:S(e.icon)}),p(i,{when:o,children:()=>p(f,{name:`loader-circle`,class:g.spin})})]})}),e.children]})}function y(e){return p(`button`,{type:`button`,class:[g.overlay,e.class??``].filter(Boolean).join(` `),style:e.style,"data-tip":e.label,"aria-label":e.label,onClick:e.onClick,children:p(f,{name:e.icon??`x`})})}function b(e,t){e?.contains(e.ownerDocument.activeElement)&&t()?.focus()}function x(e){return p(`div`,{class:[`msui-block`,g.toolbar,e.class??``].filter(Boolean).join(` `),role:`toolbar`,"aria-label":e.label,"data-strip":e.strip?``:void 0,children:e.actions.map(e=>{let t=m(v,{size:`sm`,icon:e.menu?void 0:e.icon,title:e.tip??e.label,"aria-label":e.label,reason:e.reason,pressed:e.pressed,onClick:t=>e.run(t),children:[p(`span`,{class:g.toolLabel,"data-hideable":e.menu||e.labelled?void 0:``,children:e.menu?e.short??e.label:e.label}),e.menu?p(`span`,{class:g.toolChevron,children:p(f,{name:`chevron-down`})}):null]});return t.dataset.action=e.id,e.menu?(t.setAttribute(`aria-haspopup`,`menu`),t.setAttribute(`aria-expanded`,`false`)):e.labelled||t.setAttribute(`data-icon-tool`,``),e.groupStart&&t.setAttribute(`data-group-start`,``),t})})}var S;function C(){return(C=e((()=>{r(),c(),l(),d(),_(),h(),S=e=>typeof e==`string`?p(f,{name:e}):e})))()}export{b as a,C as i,v as n,y as r,x as t};