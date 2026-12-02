import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{Y as t,n,r,s as i}from"./registry-CwTs2_wf.js";import{n as a,t as o}from"./icon-BU2fdh5s.js";var s;function c(){return(c=e((()=>{r(),s={grip:`msui-reorder-grip`,live:`msui-reorder-live`},n(`components/reorder/reorder.module.css`,`@layer msui.components {
.msui-reorder-grip {
  width: var(--msui-icon-slot);
  height: var(--msui-control-height);
  border-radius: var(--msui-radius-sm);
  color: var(--msui-text-muted);
  cursor: grab;
  touch-action: none;
  background: none;
  border: 0;
  flex: none;
  justify-content: center;
  align-items: center;
  padding: 0;
  display: inline-flex;

  &:focus-visible {
    outline: var(--msui-picked-ring);
    outline-offset: var(--msui-picked-offset);
  }
}

.msui-reorder-live {
  clip-path: inset(50%);
  white-space: nowrap;
  width: 1px;
  height: 1px;
  position: absolute;
  overflow: hidden;
}
}
`)})))()}function l(e){return typeof document<`u`&&u(),t(`button`,{type:`button`,class:s.grip,"data-grip":``,"data-tip":`Drag to reorder, or press the up and down arrows`,"aria-label":e.label,"aria-keyshortcuts":`ArrowUp ArrowDown`,onKeyDown:t=>{if(t.key!==`ArrowUp`&&t.key!==`ArrowDown`)return;t.preventDefault();let n=t.currentTarget.closest(`[data-id]`)?.parentElement,r=e.onStep(t.key===`ArrowUp`?-1:1);r!==!1&&queueMicrotask(()=>{if(!n)return;let e=n.querySelector(`:scope > [data-id="${CSS.escape(r)}"]`);e?.querySelector(`[data-grip]`)?.focus();let t=[...n.children].filter(e=>e.hasAttribute(`data-id`));e&&d(`${t.indexOf(e)+1} of ${t.length}`)})},children:t(o,{name:`grip-vertical`})})}function u(){let e=document.querySelector(`[data-reorder-live]`);return e||(e=document.createElement(`div`),e.className=s.live,e.setAttribute(`role`,`status`),e.setAttribute(`aria-live`,`polite`),e.setAttribute(`data-reorder-live`,``),document.body.append(e),e)}function d(e){let t=u();t.textContent=t.textContent===e?`${e}\u00a0`:e}function f(){return(f=e((()=>{i(),a(),c()})))()}export{f as n,l as t};