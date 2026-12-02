import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n}from"./registry-CwTs2_wf.js";import{n as r,r as i,t as a}from"./jsx-runtime-DeFC4CPr.js";var o;function s(){return(s=e((()=>{n(),o={caption:`msui-caption-caption`,label:`msui-caption-label`,value:`msui-caption-value`},t(`components/caption/caption.module.css`,`@layer msui.components {
.msui-caption-caption {
  column-gap: var(--msui-space-2);
  min-width: 0;
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  display: flex;
}

.msui-caption-label {
  color: var(--msui-text-muted);
  white-space: nowrap;
  flex: none;
}

.msui-caption-value {
  min-width: 0;
  color: var(--msui-text);
  font-weight: var(--msui-weight-strong);
  white-space: nowrap;
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  flex: 0 auto;
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;

  &:empty {
    display: none;
  }
}
}
`)})))()}function c(e){return i(`div`,{class:e.class?`${o.caption} ${e.class}`:o.caption,children:[r(`span`,{class:o.label,id:e.id,children:e.label}),r(`span`,{class:o.value,"data-tip-overflow":``,children:e.value})]})}function l(){return(l=e((()=>{s(),a()})))()}export{l as n,c as t};