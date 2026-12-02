import{a as z}from"./chunk-OYO6QXS4.js";import{b as L}from"./chunk-GDGXUTAL.js";import{b as k}from"./chunk-5QQVQ5ZU.js";import{B as M,C as S,Z as C,c as T,da as E,ga as f,ja as l,ka as c}from"./chunk-FDD2WAGF.js";import{i as h,l as x,s as w}from"./chunk-NL5DRFJJ.js";var g={caption:"msui-caption-caption",label:"msui-caption-label",value:"msui-caption-value"};f("components/caption/caption.module.css",`@layer msui.components {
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
`);function H(e){return c("div",{class:e.class?`${g.caption} ${e.class}`:g.caption,children:[l("span",{class:g.label,id:e.id,children:e.label}),l("span",{class:g.value,"data-tip-overflow":"",children:e.value})]})}function I(e,i,a,r){let s=()=>{let t=0;for(let d of i){let p=d.firstElementChild;if(!p)continue;let v=getComputedStyle(d),b=Number.parseFloat(v.paddingInlineStart)+Number.parseFloat(v.paddingInlineEnd);t=Math.max(t,Math.ceil(p.getBoundingClientRect().width+(b||0)))}t>0&&E(e,a,`${t}px`),r?.(e)};S(e,s);let m=typeof document<"u"?document.fonts:void 0;m&&M(m,"loadingdone",s)}var u={content:"msui-segmented-content",segment:"msui-segmented-segment",segmented:"msui-segmented-segmented",well:"msui-segmented-well"};f("components/segmented/segmented.module.css",`@layer msui.components {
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
`);function N(e){let i=e.children.length,a=getComputedStyle(e),r=e.firstElementChild,s=Math.max(Number.parseFloat(e.style.getPropertyValue("--msui-segmented-min"))||0,r?.getBoundingClientRect().height??0);if(!i||!(s>0))return;let m=Number.parseFloat(a.paddingInlineStart)+Number.parseFloat(a.paddingInlineEnd),t=i*s+m,d=e.hasAttribute("data-wrap");!d&&e.clientWidth+1<t?e.setAttribute("data-wrap",""):d&&e.clientWidth>=t+1&&e.removeAttribute("data-wrap")}function Y(e){let{options:i,iconOnly:a}=e,r=e.value instanceof h?e.value:!w(e.value)&&!T(e.value)?new h(e.value):void 0,s=r??L(e.value,void 0),m=e.label?C("msui-segmented"):void 0,t=[],d=n=>{let o=i[n];!o||o.disabled||(r?.set(o.value),e.onChange?.(o.value))},p=(n,o)=>{let R=typeof n.disabled=="string"?n.disabled:void 0,y=l("button",{type:"button",role:"radio",class:u.segment,"aria-label":a?n.label:void 0,"aria-disabled":n.disabled?"true":void 0,"data-tip":R??(a?n.label:void 0),onClick:()=>d(o),children:c("span",{class:u.content,children:[n.icon?l(k,{name:n.icon}):null,a?null:n.label]})});return t.push(y),y},v=l("div",{ref:n=>I(n,t,"--msui-segmented-min",N),class:u.well,role:"radiogroup","aria-labelledby":m,"aria-label":m?void 0:e["aria-label"],"data-icons":a?"":void 0,onKeyDown:n=>b(n),children:i.map(p)}),b=z({keys:i.map(n=>n.value),buttons:t,disabled:n=>!!i[n].disabled,active:s,pick:d});return c("div",{class:e.class?`${u.segmented} ${e.class}`:u.segmented,"data-size":e.size??"md","data-strip":"",children:[e.label?l(H,{label:e.label,id:m,value:e.valueLabel!==void 0?e.valueLabel:x(s,n=>i.find(o=>Object.is(o.value,n))?.label??"")}):null,v]})}export{H as a,I as b,Y as c};
