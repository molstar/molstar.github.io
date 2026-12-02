import{b as s}from"./chunk-GDGXUTAL.js";import{b as d}from"./chunk-5QQVQ5ZU.js";import{ga as y,ja as o,ka as c,p as g,s as h}from"./chunk-FDD2WAGF.js";import{l as r,s as v}from"./chunk-NL5DRFJJ.js";var a={block:"msui-button-block",button:"msui-button-button",danger:"msui-button-danger",ghost:"msui-button-ghost",icon:"msui-button-icon",iconOnly:"msui-button-iconOnly",iconPart:"msui-button-iconPart",overlay:"msui-button-overlay",primary:"msui-button-primary",small:"msui-button-small",spin:"msui-button-spin",tiny:"msui-button-tiny",toolChevron:"msui-button-toolChevron",toolLabel:"msui-button-toolLabel",toolbar:"msui-button-toolbar"};y("components/button/button.module.css",`@layer msui.components {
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
`);function M(e){let n=e.reason,t=e.busy===void 0?void 0:s(e.busy,!1),l=t===void 0?e.rowState:e.rowState===void 0?t:r([t,s(e.rowState,!1)],(i,u)=>!!(i||u)),x=n===void 0&&t===void 0?void 0:r([s(n,void 0),t??s(!1,!1)],(i,u)=>i||u?"true":void 0),k=n===void 0?e.title:r([s(n,void 0),s(e.title,void 0)],(i,u)=>i||u),m=v(e.variant),f=m?"default":e.variant??"default",b=e.icon!==void 0&&e.children===void 0,w=[a.button,f!=="default"?a[f]:"",e.size==="sm"?a.small:e.size==="xs"?a.tiny:"",b?a.iconOnly:"",e.block?a.block:"",e.class??""].filter(Boolean).join(" ");return c("button",{type:"button",class:w,classList:m?Object.fromEntries(["primary","ghost","danger"].map(i=>[a[i],r(e.variant,u=>u===i)])):void 0,"data-tip":k,"data-icon-only":b?"":void 0,"aria-label":e["aria-label"]??(b?e.title:void 0),"aria-description":n===void 0?e["aria-description"]:r(s(n,void 0),i=>i||void 0),"aria-disabled":x,"aria-keyshortcuts":e["aria-keyshortcuts"],disabled:e.disabled,"aria-busy":t===void 0?void 0:r(t,i=>i?"true":void 0),"aria-pressed":e.pressed,"aria-expanded":e["aria-expanded"],"aria-controls":e["aria-controls"],"data-row-state":l===void 0?void 0:r(s(l,!1),i=>i?"":void 0),onClick:i=>{n!==void 0&&s(n,void 0).value||t?.value||e.onClick?.(i)},children:[e.icon!==void 0?o("span",{class:a.icon,children:t===void 0?p(e.icon):c(g,{children:[o("span",{class:a.iconPart,hidden:t,children:p(e.icon)}),o(h,{when:t,children:()=>o(d,{name:"loader-circle",class:a.spin})})]})}):null,e.children]})}var p=e=>typeof e=="string"?o(d,{name:e}):e;function L(e){return o("button",{type:"button",class:[a.overlay,e.class??""].filter(Boolean).join(" "),style:e.style,"data-tip":e.label,"aria-label":e.label,onClick:e.onClick,children:o(d,{name:e.icon??"x"})})}function P(e,n){e?.contains(e.ownerDocument.activeElement)&&n()?.focus()}function A(e){return o("div",{class:["msui-block",a.toolbar,e.class??""].filter(Boolean).join(" "),role:"toolbar","aria-label":e.label,"data-strip":e.strip?"":void 0,children:e.actions.map(n=>{let t=c(M,{size:"sm",icon:n.menu?void 0:n.icon,title:n.tip??n.label,"aria-label":n.label,reason:n.reason,pressed:n.pressed,onClick:l=>n.run(l),children:[o("span",{class:a.toolLabel,"data-hideable":n.menu||n.labelled?void 0:"",children:n.menu?n.short??n.label:n.label}),n.menu?o("span",{class:a.toolChevron,children:o(d,{name:"chevron-down"})}):null]});return t.dataset.action=n.id,n.menu?(t.setAttribute("aria-haspopup","menu"),t.setAttribute("aria-expanded","false")):n.labelled||t.setAttribute("data-icon-tool",""),n.groupStart&&t.setAttribute("data-group-start",""),t})})}export{M as a,L as b,P as c,A as d};
