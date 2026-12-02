import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{it as t,n,r,s as i}from"./registry-CwTs2_wf.js";import{n as a}from"./writes-DYas6y14.js";import{n as o,t as s}from"./state-C4ROSwJx.js";import{n as c,t as l}from"./jsx-runtime-DeFC4CPr.js";import{r as u,t as d}from"./dismiss-cUDMGVX5.js";var f;function p(){return(p=e((()=>{r(),f={input:`msui-text-input-input`},n(`components/text-input/text-input.module.css`,`@layer msui.components {
.msui-text-input-input {
  min-width: 0;
  height: var(--msui-row);
  padding: 0 var(--msui-control-inset);
  border-radius: var(--msui-radius-md);
  background: var(--msui-control);
  box-shadow: inset 0 0 0 1px var(--msui-field-edge);
  color: var(--msui-text);
  font: inherit;
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  border: 0;
  margin: 0;

  &[data-size="sm"] {
    height: var(--msui-control-height);
  }

  &:hover:not(:disabled) {
    background: var(--msui-control-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }

  &::placeholder, &:disabled {
    color: var(--msui-text-subtle);
  }
}
}
`)})))()}function m(e){let n=s(e.value,``),r=s(e.placeholder,``),i=s(e.disabled,!1),o=c(`input`,{type:e.type??`text`,class:e.class?`${f.input} ${e.class}`:f.input,"data-size":e.size??`md`,"data-tip":e.title,"aria-label":e[`aria-label`],spellcheck:!1,onInput:t=>{l(),e.onInput?.(t.currentTarget.value)},onKeyDown:t=>{let n=t.currentTarget;t.isComposing||(t.key===`Enter`?e.onSubmit?.(n.value):t.key===`Escape`&&e.search&&n.value&&(n.value=``,l(),e.onInput?.(``),t.preventDefault(),t.stopPropagation()))}});function l(){e.search&&a(o,d,o.value?`own`:!1)}return t([n],()=>{let e=n.value??``;o.value!==e&&(o.value=e),l()}),t([r,i],()=>{a(o,`placeholder`,r.value||void 0),o.disabled=!!i.value}),o}function h(){return(h=e((()=>{i(),o(),u(),p(),l()})))()}export{h as n,m as t};