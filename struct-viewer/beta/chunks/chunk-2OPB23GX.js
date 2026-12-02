import{b as i}from"./chunk-GDGXUTAL.js";import{a as p}from"./chunk-PXO3NYMB.js";import{ba as o,ga as m,ja as v,k as l}from"./chunk-FDD2WAGF.js";var u={input:"msui-text-input-input"};m("components/text-input/text-input.module.css",`@layer msui.components {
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
`);function I(e){let r=i(e.value,""),c=i(e.placeholder,""),d=i(e.disabled,!1),a=v("input",{type:e.type??"text",class:e.class?`${u.input} ${e.class}`:u.input,"data-size":e.size??"md","data-tip":e.title,"aria-label":e["aria-label"],spellcheck:!1,onInput:t=>{n(),e.onInput?.(t.currentTarget.value)},onKeyDown:t=>{let s=t.currentTarget;t.isComposing||(t.key==="Enter"?e.onSubmit?.(s.value):t.key==="Escape"&&e.search&&s.value&&(s.value="",n(),e.onInput?.(""),t.preventDefault(),t.stopPropagation()))}});function n(){e.search&&o(a,p,a.value?"own":!1)}return l([r],()=>{let t=r.value??"";a.value!==t&&(a.value=t),n()}),l([c,d],()=>{o(a,"placeholder",c.value||void 0),a.disabled=!!d.value}),a}export{I as a};
