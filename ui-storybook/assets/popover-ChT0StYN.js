import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{k as t,n,r,s as i}from"./registry-CwTs2_wf.js";import{n as a,r as o,t as s}from"./jsx-runtime-DeFC4CPr.js";import{n as c,r as l}from"./dismiss-cUDMGVX5.js";import{a as u,t as d}from"./select-4A6YXplx.js";var f;function p(){return(p=e((()=>{r(),f={popover:`msui-popover-popover`,title:`msui-popover-title`},n(`components/popover/popover.module.css`,`@layer msui.components {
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
`)})))()}function m(e){let n;return c({layer:()=>n,anchor:e.anchor,close:t=>t===`outside`?e.onClose():e.onClose(!0)}),a(d,{anchor:e.anchor,align:e.align??`end`,column:e.column===void 0?e.anchor.closest(`.msui-surface`)??void 0:e.column??void 0,children:o(`div`,{class:f.popover,role:`dialog`,"aria-label":e[`aria-label`]??e.title,ref:e=>{n=e,t(()=>e.querySelector(`button:not(:disabled), input, select, [tabindex="0"]`)?.focus())},children:[e.title===void 0?null:a(`div`,{class:f.title,children:e.title}),e.children]})})}function h(){return(h=e((()=>{i(),u(),p(),l(),s()})))()}export{h as n,m as t};