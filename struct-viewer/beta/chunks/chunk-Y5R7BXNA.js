import{e as d}from"./chunk-KC5WBJF7.js";import{c as s}from"./chunk-PXO3NYMB.js";import{E as o,ga as l,ja as a,ka as r}from"./chunk-FDD2WAGF.js";var n={popover:"msui-popover-popover",title:"msui-popover-title"};l("components/popover/popover.module.css",`@layer msui.components {
.msui-popover-popover {
  width: max-content;
  min-width: min(280px, 100vw - 16px);
  max-width: min(340px, 100vw - 16px);
  max-height: calc(100vh - 16px);
  padding: var(--msui-space-1) var(--msui-surface-pad) var(--msui-space-2);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-raised);
  box-shadow: inset 0 0 0 1px var(--msui-line),
    var(--msui-shadow-overlay);
  color: var(--msui-text);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  align-content: start;
  display: grid;
  overflow-y: auto;

  [data-column] > & {
    width: auto;
    min-width: 0;
    max-width: none;
    padding-inline: var(--msui-view-pad, var(--msui-surface-pad));
  }
}

.msui-popover-title {
  height: var(--msui-header);
  padding-inline: var(--msui-inner);
  font-weight: var(--msui-weight-strong);
  color: var(--msui-text);
  align-items: center;
  display: flex;
}
}
`);function f(e){let t;return s({layer:()=>t,anchor:e.anchor,close:i=>i==="outside"?e.onClose():e.onClose(!0)}),a(d,{anchor:e.anchor,align:e.align??"end",column:e.column===void 0?e.anchor.closest(".msui-surface")??void 0:e.column??void 0,children:r("div",{class:n.popover,role:"dialog","aria-label":e["aria-label"]??e.title,ref:i=>{t=i,o(()=>i.querySelector('button:not(:disabled), input, select, [tabindex="0"]')?.focus())},children:[e.title!==void 0?a("div",{class:n.title,children:e.title}):null,e.children]})})}export{f as a};
