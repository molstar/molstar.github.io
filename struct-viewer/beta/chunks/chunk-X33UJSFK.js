import{a as w,b as k}from"./chunk-GDGXUTAL.js";import{H as S,ba as V,ga as A,ja as l,k as v,ka as x,m as b,n as y}from"./chunk-FDD2WAGF.js";import{l as p}from"./chunk-NL5DRFJJ.js";import{b as g}from"./chunk-Z5QXMEAB.js";var u={axis:"msui-histogram-axis",bars:"msui-histogram-bars",control:"msui-histogram-control",head:"msui-histogram-head",layer:"msui-histogram-layer",mean:"msui-histogram-mean",plot:"msui-histogram-plot",title:"msui-histogram-title",tools:"msui-histogram-tools",unit:"msui-histogram-unit",units:"msui-histogram-units"};A("components/histogram/histogram.module.css",`@layer msui.components {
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
`);function L(t,e){return t===e?!0:!t||!e?!1:t.min===e.min&&t.max===e.max&&t.mean===e.mean&&t.sigma===e.sigma}function N(t){return p(k(t,void 0),e=>e,L)}function T(t){let{min:e,max:i}=t,n=i-e||1;return{min:e,max:i,span:n,at:o=>g((o-e)/n,0,1),valueAt:o=>e+n*g(o,0,1),clamp:o=>g(o,e,i)}}function H(t,e){return(t-e.mean)/(e.sigma||1)}function X(t,e){return e.mean+t*(e.sigma||1)}var P=t=>t.replace("-","\u2212");function U(t,e,i){return P(t==="sigma"?H(e,i).toFixed(2):String(Number(e.toPrecision(3))))}function $(t,e,i){return t==="sigma"?`${U(t,e,i)} \u03C3`:U(t,e,i)}function j(t,e,i){return Number(t==="sigma"?H(e,i).toFixed(2):e.toPrecision(3))}function R(t,e){if(!t||!t.counts.length)return"";let i=t.counts.length,n=0;for(let r=0;r<i;r++)n=Math.max(n,t.counts[r]);let o=n>0?1/Math.log1p(n):0,a=(t.max-t.min)/i,m=[`M${e.at(t.min).toFixed(4)} 1`];for(let r=0;r<i;r++){let d=(1-Math.log1p(t.counts[r])*o).toFixed(4),s=e.at(t.min+r*a).toFixed(4),c=e.at(t.min+(r+1)*a).toFixed(4);m.push(`L${s} ${d}L${c} ${d}`)}return m.push(`L${e.at(t.max).toFixed(4)} 1Z`),m.join("")}function B(t){return t??w("sigma")}var h={sigma:["\u03C3","\u03C3 from the mean"],absolute:["abs","Absolute values"]};function Y(t){let{unit:e}=t,i=["sigma","absolute"],n=i.map(a=>l("button",{type:"button",role:"radio",class:u.unit,"aria-label":h[a][1],"data-tip":h[a][1],onClick:()=>e.set(a),children:h[a][0]}));v([e],()=>{i.forEach((a,m)=>{let r=e.value===a;V(n[m],"aria-checked",String(r)),n[m].tabIndex=r?0:-1})});let o=a=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(a.key))return;a.preventDefault();let m=a.key==="Home"?0:a.key==="End"?1:(i.indexOf(e.value)+1)%2;e.set(i[m]),n[m].focus()};return l("span",{class:u.units,role:"radiogroup","aria-label":"Unit",onKeyDown:o,children:n})}function O(t){return x("div",{class:u.head,children:[l("span",{class:u.title,children:t.title}),l("span",{class:u.tools,children:t.children})]})}function G(t){let{axis:e}=t;return x("div",{class:t.class?`${u.plot} ${t.class}`:u.plot,style:t.height?{"--msui-plot-height":`${t.height}px`}:void 0,"data-tip":t["data-tip"],ref:t.ref,children:[l("svg",{class:u.layer,viewBox:"0 0 1 1",preserveAspectRatio:"none","aria-hidden":"true",children:l("path",{class:u.bars,d:p(t.histogram,i=>R(i,e))})}),l("span",{class:u.mean,style:{transform:`translateX(${e.at(t.stats.mean)*100}%)`},"aria-hidden":"true"}),t.children]})}function I(t){let{stats:e,unit:i}=t;return x("div",{class:u.axis,"aria-hidden":"true",children:[l("span",{children:p(i,n=>$(n,e.min,e))}),l("span",{children:p(i,n=>$(n,e.max,e))})]})}var Z=u.control;function q(t,e,i={}){let n=0,o=0,a,m=0,r=y(0),d=()=>{let s=t.getBoundingClientRect();return{x:(n-s.left)/(s.width||1),y:1-(o-s.top)/(s.height||1)}};b(r,()=>{a!==void 0&&e.move(a,d())}),S(t,{start:s=>{if(s.button!==0)return;n=s.clientX,o=s.clientY;let c=e.start(s,d());if(c!==void 0)return s.preventDefault(),a=c,i.snap&&e.move(c,d()),c},move:s=>{n=s.clientX,o=s.clientY,r.offer(++m)},end:(s,c,f)=>{c==="up"&&f&&(n=f.clientX,o=f.clientY,e.move(s,d())),a=void 0,c==="cancel"&&f?.type==="pointercancel"&&e.cancel?e.cancel():e.end()}})}function J(t){let e=!1;return{stepped:()=>{e=!0},up:()=>{e&&(e=!1,t())}}}export{N as a,T as b,H as c,X as d,$ as e,j as f,B as g,Y as h,O as i,G as j,I as k,Z as l,q as m,J as n};
