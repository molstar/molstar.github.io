import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./model-BxDlfbum.js";import{t as r}from"./reactive-CC9dIcdU.js";import{B as i,H as a,J as o,n as s,r as c,s as l}from"./registry-CwTs2_wf.js";import{n as u,t as d}from"./icon-BU2fdh5s.js";import{n as f,r as p,t as m}from"./jsx-runtime-DeFC4CPr.js";var h;function g(){return(g=e((()=>{c(),h={bar:`msui-legend-bar`,caption:`msui-legend-caption`,dot:`msui-legend-dot`,ends:`msui-legend-ends`,fold:`msui-legend-fold`,item:`msui-legend-item`,label:`msui-legend-label`,legend:`msui-legend-legend`,line:`msui-legend-line`,mark:`msui-legend-mark`,none:`msui-legend-none`,ramp:`msui-legend-ramp`,slot:`msui-legend-slot`,swatch:`msui-legend-swatch`,title:`msui-legend-title`,titleText:`msui-legend-titleText`},s(`components/legend/legend.module.css`,`@layer msui.components {
.msui-legend-legend {
  gap: var(--msui-space-1);
  min-width: 0;
  color: var(--msui-text);
  font: var(--msui-text-sm) / var(--msui-leading-sm) var(--msui-font-sans);
  flex-direction: column;
  display: flex;
}

.msui-legend-title {
  color: var(--msui-text-muted);
  font: inherit;
  font-weight: var(--msui-weight-strong);
  text-align: start;
  cursor: pointer;
  pointer-events: auto;
  align-self: start;
  align-items: center;
  gap: var(--msui-space-1);
  background: none;
  border: 0;
  min-width: 0;
  max-width: 100%;
  padding: 0;
  display: inline-flex;
}

.msui-legend-titleText {
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  overflow: hidden;
}

.msui-legend-fold {
  --msui-icon-size: var(--msui-icon-sm);
  color: var(--msui-text-subtle);
  transition: transform var(--msui-motion-fast) var(--msui-ease);
  flex: none;

  [aria-expanded="true"] > & {
    transform: rotate(90deg);
  }
}

.msui-legend-item {
  grid-template-columns: var(--msui-icon-slot) minmax(0, 1fr);
  column-gap: var(--msui-icon-gap);
  align-items: center;
  min-width: 0;
  display: grid;
}

.msui-legend-slot {
  width: var(--msui-icon-slot);
  height: var(--msui-icon);
  place-items: center;
  display: grid;
}

.msui-legend-label {
  white-space: nowrap;
  min-width: 0;
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;
}

.msui-legend-mark {
  background: var(--msui-legend-color, transparent);
}

.msui-legend-swatch {
  border-radius: var(--msui-radius-sm);
  width: 12px;
  height: 12px;
}

.msui-legend-dot {
  border-radius: 50%;
  width: 8px;
  height: 8px;
}

.msui-legend-line {
  width: var(--msui-icon);
  border-radius: var(--msui-radius-sm);
  height: 4px;
}

.msui-legend-none {
  background: color-mix(in oklab, currentColor, transparent 85%);
}

.msui-legend-ramp {
  gap: var(--msui-space-1);
  flex-direction: column;
  display: flex;
}

.msui-legend-caption {
  color: var(--msui-text-muted);
}

.msui-legend-bar {
  border-radius: var(--msui-radius-sm);
  height: 8px;
  display: block;
}

.msui-legend-ends {
  justify-content: space-between;
  gap: var(--msui-space-3);
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  font-variant-numeric: tabular-nums;
  display: flex;
}
}
`)})))()}function _(e){return`linear-gradient(to right, ${(e.stops.length>0?e.stops:[{t:0,color:`transparent`}]).map(e=>`${e.color} ${(Math.min(1,Math.max(0,e.t))*100).toFixed(1)}%`).join(`, `)})`}function v(e){let r=e.folded??new n(!1),s=t(r,e=>!e),c=e.items??[],l=e.ramps??[];return p(`div`,{class:e.class?`${h.legend} ${e.class}`:h.legend,role:`group`,"aria-label":`Legend`,"data-folded":t(r,e=>e?``:void 0),children:[f(a,{when:e.title,children:e=>p(`button`,{type:`button`,class:h.title,"aria-expanded":t(s,e=>String(e)),onClick:()=>r.set(!r.value),children:[f(`span`,{class:h.titleText,"data-tip-overflow":``,children:e}),f(d,{name:`chevron-right`,class:h.fold})]})}),f(a,{when:s,children:()=>p(o,{children:[f(i,{each:c,children:e=>p(`div`,{class:h.item,children:[f(`span`,{class:h.slot,"aria-hidden":`true`,children:f(`span`,{class:`${h.mark} ${h[e.glyph??`swatch`]}`,classList:{[h.none]:e.color===null},style:{"--msui-legend-color":e.color??void 0}})}),f(`span`,{class:h.label,children:e.label})]})}),f(i,{each:l,children:e=>p(`div`,{class:h.ramp,children:[e.caption?f(`span`,{class:h.caption,children:e.caption}):null,f(`span`,{class:h.bar,style:{background:_(e)},role:`img`,"aria-label":`${e.lo} to ${e.hi}`}),p(`span`,{class:h.ends,children:[f(`span`,{children:e.lo}),f(`span`,{children:e.hi})]})]})})]})})]})}function y(){return(y=e((()=>{r(),l(),u(),g(),m()})))()}export{y as n,v as t};