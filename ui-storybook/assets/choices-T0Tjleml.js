import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{S as t,n,r,s as i}from"./registry-CwTs2_wf.js";import{a}from"./writes-DYas6y14.js";import{n as o,t as s}from"./icon-BU2fdh5s.js";import{n as c,r as l,t as u}from"./jsx-runtime-DeFC4CPr.js";import{n as d,t as f}from"./radio-group-tuP9sKrt.js";import{n as p,t as m}from"./even-columns-BjYCLekZ.js";var h;function g(){return(g=e((()=>{r(),h={choice:`msui-choices-choice`,choices:`msui-choices-choices`,content:`msui-choices-content`,label:`msui-choices-label`,row:`msui-choices-row`},n(`components/choices/choices.module.css`,`@layer msui.components {
.msui-choices-choices {
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  display: grid;
}

.msui-choices-choices[data-labelled] {
  grid-template-columns: var(--msui-label) minmax(0, 1fr);
  column-gap: var(--msui-space-3);
}

.msui-form > .msui-choices-choices {
  grid-column: 1 / -1;
  grid-template-columns: subgrid;

  &:not([data-labelled]) > .msui-choices-row {
    grid-column: 2;
  }
}

.msui-choices-label {
  min-width: 0;
  height: var(--msui-row);
  color: var(--msui-text-muted);
  white-space: nowrap;
  align-self: start;
  align-items: center;
  display: flex;
  overflow: hidden;
}

.msui-choices-row {
  --msui-choices-min: 64px;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--msui-choices-min), 100%), 1fr));
  grid-auto-rows: var(--msui-row);
  align-items: center;
  column-gap: var(--msui-space-1);
  min-width: 0;
  display: grid;

  &[data-icons] {
    --msui-choices-min: calc(var(--msui-control-height) + 2 * var(--msui-space-1));
  }

  &[data-columns] {
    grid-template-columns: repeat(var(--msui-choices-columns), minmax(0, 1fr));
  }
}

.msui-choices-choice {
  --msui-icon-size: var(--msui-icon-sm);
  min-width: 0;
  height: var(--msui-control-height);
  padding: 0 var(--msui-control-inset);
  border-radius: var(--msui-radius-md);
  background: var(--msui-control);
  color: var(--msui-text);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  white-space: nowrap;
  justify-content: center;
  align-items: center;
  display: flex;

  &:hover:not([aria-disabled="true"]) {
    background: var(--msui-control-hover);
  }

  &:active:not([aria-disabled="true"]) {
    background: var(--msui-control-active);
  }

  &[aria-checked="true"] {
    background: color-mix(in oklab, var(--msui-accent), transparent 84%);
    color: var(--msui-accent-strong);
    box-shadow: inset 0 0 0 1px var(--msui-selected-edge);

    &:hover {
      background: color-mix(in oklab, var(--msui-accent), transparent 76%);
    }
  }

  &[aria-disabled="true"] {
    color: var(--msui-text-subtle);
    cursor: default;
  }

  [data-icons] > & {
    padding: 0;
  }
}

.msui-choices-content {
  align-items: center;
  gap: var(--msui-icon-gap);
  flex: none;
  display: inline-flex;
}
}
`)})))()}function _(e,t){if(typeof e==`number`)return e;let n=e[0]?.[1]??1;for(let[r,i]of e)t>=r&&(n=i);return n}function v(e){let{active:n,choices:r,iconOnly:i}=e,o=n!==void 0,u=e.label?t(`msui-choices`):void 0,f=[],p=t=>{let n=r[t];n&&!n.disabled&&e.onPick(n.id)},g=c(`div`,{ref:t=>m(t,f,`--msui-choices-min`,()=>{e.columns!==void 0&&typeof e.columns!=`number`&&a(t,`--msui-choices-columns`,String(_(e.columns,t.clientWidth)))}),class:h.row,role:o?`radiogroup`:`group`,"aria-labelledby":u,"aria-label":u?void 0:e[`aria-label`],"data-icons":i?``:void 0,"data-columns":e.columns?``:void 0,style:e.columns?{"--msui-choices-columns":String(_(e.columns,0))}:void 0,onKeyDown:o?e=>v?.(e):void 0,children:r.map((e,t)=>{let n=(typeof e.disabled==`string`?e.disabled:void 0)??e.title??(i?e.label:void 0),r=c(`button`,{type:`button`,class:h.choice,role:o?`radio`:void 0,"aria-label":i?e.label:void 0,"aria-disabled":e.disabled?`true`:void 0,"data-tip":n,onClick:()=>p(t),children:l(`span`,{class:h.content,children:[e.icon?c(s,{name:e.icon}):null,i?null:e.label]})});return f.push(r),r})}),v=o?d({keys:r.map(e=>e.id),buttons:f,disabled:e=>!!r[e].disabled,active:n,pick:p}):void 0;return l(`div`,{class:e.class?`${h.choices} ${e.class}`:h.choices,"data-labelled":e.label?``:void 0,children:[e.label?c(`span`,{class:h.label,id:u,children:e.label}):null,g]})}function y(){return(y=e((()=>{i(),o(),g(),p(),f(),u()})))()}export{y as n,v as t};