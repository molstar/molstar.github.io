import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,p as n,s as r}from"./model-BxDlfbum.js";import{t as i}from"./reactive-CC9dIcdU.js";import{S as a,ft as o,n as s,r as c,s as l}from"./registry-CwTs2_wf.js";import{n as u,t as d}from"./state-C4ROSwJx.js";import{n as f,t as p}from"./icon-BU2fdh5s.js";import{n as m,r as h,t as g}from"./jsx-runtime-DeFC4CPr.js";import{n as _,t as v}from"./radio-group-tuP9sKrt.js";import{n as y,t as b}from"./caption-CeBKG85L.js";import{n as x,t as S}from"./even-columns-BjYCLekZ.js";var C;function w(){return(w=e((()=>{c(),C={content:`msui-segmented-content`,segment:`msui-segmented-segment`,segmented:`msui-segmented-segmented`,well:`msui-segmented-well`},s(`components/segmented/segmented.module.css`,`@layer msui.components {
.msui-segmented-segmented {
  --msui-segmented-height: var(--msui-row);
  --msui-segmented-pad: var(--msui-surface-pad);
  --msui-segmented-radius: var(--msui-radius-lg);
  --msui-segmented-icon: var(--msui-icon);
  gap: var(--msui-space-1);
  min-width: 0;
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  grid-template-columns: minmax(0, 1fr);
  display: grid;

  &[data-size="sm"] {
    --msui-segmented-height: var(--msui-control-height);
    --msui-segmented-pad: 2px;
    --msui-segmented-radius: var(--msui-radius-md);
    --msui-segmented-icon: var(--msui-icon-sm);
  }

  &[data-size="lg"] {
    --msui-segmented-height: var(--msui-strip-height);
    --msui-segmented-icon: var(--msui-strip-icon);
  }
}

.msui-segmented-well {
  --msui-segmented-min: 64px;
  --msui-segmented-column: max(var(--msui-segmented-height), var(--msui-segmented-min));
  grid-auto-flow: column;
  grid-auto-columns: minmax(var(--msui-segmented-column), 1fr);
  row-gap: var(--msui-space-1);
  padding: var(--msui-segmented-pad);
  border-radius: var(--msui-segmented-radius);
  background: var(--msui-surface-sunken);
  box-shadow: var(--msui-surface-edge);
  display: grid;

  &[data-icons] {
    --msui-segmented-min: var(--msui-segmented-height);
  }

  &[data-wrap]:not([role="toolbar"] > .msui-segmented-segmented > &) {
    grid-auto-columns: auto;
    grid-auto-flow: row;
    grid-template-columns: repeat(auto-fit, minmax(min(var(--msui-segmented-column), 100%), 1fr));
  }
}

.msui-segmented-content {
  align-items: center;
  gap: var(--msui-icon-gap);
  flex: none;
  display: inline-flex;
}

.msui-segmented-segment {
  --msui-icon-size: var(--msui-segmented-icon);
  min-width: 0;
  height: var(--msui-segmented-height);
  padding: 0 var(--msui-control-inset);
  border-radius: max(0px, calc(var(--msui-segmented-radius) - var(--msui-segmented-pad)));
  color: var(--msui-text-muted);
  white-space: nowrap;
  justify-content: center;
  align-items: center;
  display: flex;

  [data-icons] > & {
    padding: 0;
  }

  &:hover:not([aria-disabled="true"]) {
    color: var(--msui-text);
  }

  &[aria-checked="true"] {
    background: var(--msui-surface-raised);
    box-shadow: 0 0 0 1px var(--msui-line),
      inset 0 0 0 1px var(--msui-selected-edge);
    color: var(--msui-accent-strong);
  }

  &[aria-disabled="true"] {
    color: color-mix(in oklab, var(--msui-text-subtle), transparent 50%);
    cursor: default;
  }
}
}
`)})))()}function T(e){let t=e.children.length,n=getComputedStyle(e),r=e.firstElementChild,i=Math.max(Number.parseFloat(e.style.getPropertyValue(`--msui-segmented-min`))||0,r?.getBoundingClientRect().height??0);if(!t||!(i>0))return;let a=Number.parseFloat(n.paddingInlineStart)+Number.parseFloat(n.paddingInlineEnd),o=t*i+a,s=e.hasAttribute(`data-wrap`);!s&&e.clientWidth+1<o?e.setAttribute(`data-wrap`,``):s&&e.clientWidth>=o+1&&e.removeAttribute(`data-wrap`)}function E(e){let{options:i,iconOnly:s}=e,c=e.value instanceof r?e.value:!n(e.value)&&!o(e.value)?new r(e.value):void 0,l=c??d(e.value,void 0),u=e.label?a(`msui-segmented`):void 0,f=[],g=t=>{let n=i[t];n&&!n.disabled&&(c?.set(n.value),e.onChange?.(n.value))},v=m(`div`,{ref:e=>S(e,f,`--msui-segmented-min`,T),class:C.well,role:`radiogroup`,"aria-labelledby":u,"aria-label":u?void 0:e[`aria-label`],"data-icons":s?``:void 0,onKeyDown:e=>y(e),children:i.map((e,t)=>{let n=typeof e.disabled==`string`?e.disabled:void 0,r=m(`button`,{type:`button`,role:`radio`,class:C.segment,"aria-label":s?e.label:void 0,"aria-disabled":e.disabled?`true`:void 0,"data-tip":n??(s?e.label:void 0),onClick:()=>g(t),children:h(`span`,{class:C.content,children:[e.icon?m(p,{name:e.icon}):null,s?null:e.label]})});return f.push(r),r})}),y=_({keys:i.map(e=>e.value),buttons:f,disabled:e=>!!i[e].disabled,active:l,pick:g});return h(`div`,{class:e.class?`${C.segmented} ${e.class}`:C.segmented,"data-size":e.size??`md`,"data-strip":``,children:[e.label?m(b,{label:e.label,id:u,value:e.valueLabel===void 0?t(l,e=>i.find(t=>Object.is(t.value,e))?.label??``):e.valueLabel}):null,v]})}function D(){return(D=e((()=>{i(),l(),u(),y(),x(),v(),f(),w(),g()})))()}export{D as n,E as t};