import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./misc-CS39yoQZ.js";import{l as n}from"./model-BxDlfbum.js";import{t as r}from"./reactive-CC9dIcdU.js";import{O as i,et as a,it as o,n as s,nt as c,r as l,s as u}from"./registry-CwTs2_wf.js";import{n as d}from"./writes-DYas6y14.js";import{n as f,r as p,t as m}from"./state-C4ROSwJx.js";import{n as h,r as g,t as _}from"./jsx-runtime-DeFC4CPr.js";var v;function y(){return(y=e((()=>{l(),v={axis:`msui-histogram-axis`,bars:`msui-histogram-bars`,control:`msui-histogram-control`,head:`msui-histogram-head`,layer:`msui-histogram-layer`,mean:`msui-histogram-mean`,plot:`msui-histogram-plot`,title:`msui-histogram-title`,tools:`msui-histogram-tools`,unit:`msui-histogram-unit`,units:`msui-histogram-units`},s(`components/histogram/histogram.module.css`,`@layer msui.components {
.msui-histogram-control {
  padding-inline: var(--msui-inner);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  grid-template-columns: minmax(0, 1fr);
  display: grid;
}

.msui-histogram-head {
  justify-content: space-between;
  align-items: center;
  gap: var(--msui-space-2);
  height: var(--msui-row);
  display: flex;
}

.msui-histogram-title {
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  font-weight: var(--msui-weight-strong);
  white-space: nowrap;
}

.msui-histogram-tools {
  align-items: center;
  gap: var(--msui-space-1);
  display: flex;
}

.msui-histogram-units {
  gap: var(--msui-space-1);
  display: flex;
}

.msui-histogram-unit {
  min-width: var(--msui-control-height);
  height: var(--msui-control-height);
  padding: 0 var(--msui-space-1);
  border-radius: var(--msui-radius-md);
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  white-space: nowrap;
  transition: background var(--msui-motion-fast) var(--msui-ease),
    color var(--msui-motion-fast) var(--msui-ease);
  justify-content: center;
  align-items: center;
  display: inline-flex;

  &:hover {
    background: var(--msui-control-hover);
    color: var(--msui-text);
  }

  &[aria-checked="true"] {
    background: var(--msui-control-active);
    color: var(--msui-text);
    box-shadow: inset 0 0 0 1px var(--msui-selected-edge);
  }

  &:focus-visible {
    outline: 1px solid var(--msui-focus);
  }
}

.msui-histogram-plot {
  height: var(--msui-plot-height, 48px);
  border-radius: var(--msui-radius-sm);
  background: var(--msui-surface-sunken);
  touch-action: none;
  contain: strict;
  position: relative;
  overflow: hidden;
}

.msui-histogram-layer {
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  overflow: visible;
}

.msui-histogram-bars {
  fill: color-mix(in oklab, var(--msui-text-muted), transparent 70%);
}

.msui-histogram-mean {
  pointer-events: none;
  position: absolute;
  inset: 0;

  &:before {
    content: "";
    border-left: 1px dashed color-mix(in oklab, var(--msui-text-subtle), transparent 30%);
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
  }
}

.msui-histogram-axis {
  justify-content: space-between;
  gap: var(--msui-space-2);
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  font-variant-numeric: tabular-nums;
  display: flex;
}
}
`)})))()}function b(e,t){return e===t?!0:!e||!t?!1:e.min===t.min&&e.max===t.max&&e.mean===t.mean&&e.sigma===t.sigma}function x(e){return n(m(e,void 0),e=>e,b)}function S(e){let{min:n,max:r}=e,i=r-n||1;return{min:n,max:r,span:i,at:e=>t((e-n)/i,0,1),valueAt:e=>n+i*t(e,0,1),clamp:e=>t(e,n,r)}}function C(e,t){return(e-t.mean)/(t.sigma||1)}function w(e,t){return t.mean+e*(t.sigma||1)}function T(e,t,n){return I(e===`sigma`?C(t,n).toFixed(2):String(Number(t.toPrecision(3))))}function E(e,t,n){return e===`sigma`?`${T(e,t,n)} σ`:T(e,t,n)}function D(e,t,n){return Number(e===`sigma`?C(t,n).toFixed(2):t.toPrecision(3))}function O(e,t){if(!e||!e.counts.length)return``;let n=e.counts.length,r=0;for(let t=0;t<n;t++)r=Math.max(r,e.counts[t]);let i=r>0?1/Math.log1p(r):0,a=(e.max-e.min)/n,o=[`M${t.at(e.min).toFixed(4)} 1`];for(let r=0;r<n;r++){let n=(1-Math.log1p(e.counts[r])*i).toFixed(4),s=t.at(e.min+r*a).toFixed(4),c=t.at(e.min+(r+1)*a).toFixed(4);o.push(`L${s} ${n}L${c} ${n}`)}return o.push(`L${t.at(e.max).toFixed(4)} 1Z`),o.join(``)}function k(e){return e??p(`sigma`)}function A(e){let{unit:t}=e,n=[`sigma`,`absolute`],r=n.map(e=>h(`button`,{type:`button`,role:`radio`,class:v.unit,"aria-label":L[e][1],"data-tip":L[e][1],onClick:()=>t.set(e),children:L[e][0]}));return o([t],()=>{n.forEach((e,n)=>{let i=t.value===e;d(r[n],`aria-checked`,String(i)),r[n].tabIndex=i?0:-1})}),h(`span`,{class:v.units,role:`radiogroup`,"aria-label":`Unit`,onKeyDown:e=>{if(![`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key))return;e.preventDefault();let i=e.key===`Home`?0:e.key===`End`?1:(n.indexOf(t.value)+1)%2;t.set(n[i]),r[i].focus()},children:r})}function j(e){return g(`div`,{class:v.head,children:[h(`span`,{class:v.title,children:e.title}),h(`span`,{class:v.tools,children:e.children})]})}function M(e){let{axis:t}=e;return g(`div`,{class:e.class?`${v.plot} ${e.class}`:v.plot,style:e.height?{"--msui-plot-height":`${e.height}px`}:void 0,"data-tip":e[`data-tip`],ref:e.ref,children:[h(`svg`,{class:v.layer,viewBox:`0 0 1 1`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:h(`path`,{class:v.bars,d:n(e.histogram,e=>O(e,t))})}),h(`span`,{class:v.mean,style:{transform:`translateX(${t.at(e.stats.mean)*100}%)`},"aria-hidden":`true`}),e.children]})}function N(e){let{stats:t,unit:r}=e;return g(`div`,{class:v.axis,"aria-hidden":`true`,children:[h(`span`,{children:n(r,e=>E(e,t.min,t))}),h(`span`,{children:n(r,e=>E(e,t.max,t))})]})}function P(e,t,n={}){let r=0,o=0,s,l=0,u=c(0),d=()=>{let t=e.getBoundingClientRect();return{x:(r-t.left)/(t.width||1),y:1-(o-t.top)/(t.height||1)}};a(u,()=>{s!==void 0&&t.move(s,d())}),i(e,{start:e=>{if(e.button!==0)return;r=e.clientX,o=e.clientY;let i=t.start(e,d());if(i!==void 0)return e.preventDefault(),s=i,n.snap&&t.move(i,d()),i},move:e=>{r=e.clientX,o=e.clientY,u.offer(++l)},end:(e,n,i)=>{n===`up`&&i&&(r=i.clientX,o=i.clientY,t.move(e,d())),s=void 0,n===`cancel`&&i?.type===`pointercancel`&&t.cancel?t.cancel():t.end()}})}function F(e){let t=!1;return{stepped:()=>{t=!0},up:()=>{t&&(t=!1,e())}}}var I,L,R;function z(){return(z=e((()=>{r(),u(),f(),y(),_(),I=e=>e.replace(`-`,`−`),L={sigma:[`σ`,`σ from the mean`],absolute:[`abs`,`Absolute values`]},R=v.control})))()}export{R as a,F as c,x as d,k as f,E as h,A as i,P as l,D as m,M as n,w as o,S as p,j as r,z as s,N as t,C as u};