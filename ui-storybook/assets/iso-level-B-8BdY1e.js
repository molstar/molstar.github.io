import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{B as r,H as i,J as a,it as o,n as s,r as c,s as l}from"./registry-CwTs2_wf.js";import{a as u,n as d,r as f}from"./writes-DYas6y14.js";import{n as p,t as m}from"./state-C4ROSwJx.js";import{n as h,r as g,t as _}from"./jsx-runtime-DeFC4CPr.js";import{i as v,n as y}from"./color-picker-CU52cS14.js";import{a as b,c as x,d as S,f as C,h as w,i as T,l as E,m as D,n as O,p as k,r as A,s as j,t as M}from"./histogram-DKNIEKD6.js";var N;function P(){return(P=e((()=>{c(),N={inside:`msui-iso-level-inside`,marker:`msui-iso-level-marker`,off:`msui-iso-level-off`,plot:`msui-iso-level-plot`,track:`msui-iso-level-track`},s(`components/iso-level/iso-level.module.css`,`@layer msui.components {
.msui-iso-level-plot {
  cursor: ew-resize;
}

.msui-iso-level-inside {
  background: color-mix(in oklab, var(--msui-level, var(--msui-text-muted)), transparent 82%);
  pointer-events: none;
  will-change: transform;
  position: absolute;
  inset: 0;
}

.msui-iso-level-track {
  pointer-events: none;
  will-change: transform;
  position: absolute;
  inset: 0;
}

.msui-iso-level-marker {
  top: 0;
  bottom: 0;
  left: calc(-1 * var(--msui-space-3) / 2);
  width: var(--msui-space-3);
  pointer-events: auto;
  cursor: ew-resize;
  outline: none;
  position: absolute;

  &:before {
    content: "";
    background: var(--msui-level, var(--msui-text));
    width: 2px;
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(50% - 1px);
  }

  &:after {
    content: "";
    top: var(--msui-space-1);
    left: calc(50% - var(--msui-space-1));
    width: var(--msui-space-2);
    height: var(--msui-space-2);
    background: var(--msui-level, var(--msui-text));
    box-shadow: 0 0 0 1px var(--msui-surface-sunken);
    transition: transform var(--msui-motion-fast) var(--msui-ease);
    border-radius: 50%;
    position: absolute;
  }

  &:hover:after, &:focus-visible:after {
    transform: scale(1.25);
  }

  &:focus-visible:after {
    box-shadow: 0 0 0 1px var(--msui-surface-sunken),
      0 0 0 2px var(--msui-focus);
  }
}

.msui-iso-level-off {
  opacity: .35;
}
}
`)})))()}function F(e){let t=S(e.stats);return h(i,{when:t,children:t=>h(I,{...e,stats:t})})}function I(e){let{stats:n}=e,i=k(n),s=C(e.unit),c=m(e.levels,[]),l=m(e.histogram,void 0),p=e.title??`Levels`,_=t(c,e=>e.map(e=>e.id),(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n])),v=e=>{let n=c.value.find(t=>t.id===e);return t(c,t=>n=t.find(t=>t.id===e)??n)},S=()=>e.onCommit?.(),j=t=>E(t,{start:(e,n)=>{let r=e.target.closest?.(`[data-level]`)?.dataset.level,a;for(let e of c.value)(!a||Math.abs(i.at(e.value)-n.x)<Math.abs(i.at(a.value)-n.x))&&(a=e);let o=r??a?.id;if(o!==void 0){for(let e of t.querySelectorAll(`[data-level]`))e.dataset.level===o&&e.focus({preventScroll:!0});return o}},move:(t,n)=>e.onChange(t,i.valueAt(n.x)),end:S,cancel:()=>e.onCancel?e.onCancel():S()},{snap:!0}),P=x(S),F=t=>r=>{let a=c.value.find(e=>e.id===t);if(!a||r.altKey||r.ctrlKey||r.metaKey)return;let o=(r.shiftKey?R:L)*(n.sigma||i.span/100),s=R*(n.sigma||i.span/10),l=r.key===`ArrowRight`||r.key===`ArrowUp`?a.value+o:r.key===`ArrowLeft`||r.key===`ArrowDown`?a.value-o:r.key===`PageUp`?a.value+s:r.key===`PageDown`?a.value-s:r.key===`Home`?n.min:r.key===`End`?n.max:void 0;l!==void 0&&(r.preventDefault(),P.stepped(),e.onChange(t,i.clamp(l)))},I=e=>{let t=v(e),r=h(`span`,{class:N.inside,"aria-hidden":`true`}),c=h(`span`,{class:N.marker,"data-level":e,role:`slider`,tabIndex:0,onKeyDown:F(e),onKeyUp:P.up}),l=h(`span`,{class:N.track,children:c});return o([t,s],()=>{let e=t.value,a=s.value,o=i.at(e.value),p=e.color===void 0?null:y(e.color);u(l,`transform`,`translateX(${o*100}%)`),u(r,`transform`,`translateX(${e.value>=n.mean?o*100:o*100-100}%)`),u(l,`--msui-level`,p),u(r,`--msui-level`,p),f(c,N.off,!!e.hidden),f(r,N.off,!!e.hidden),d(c,`aria-label`,`${e.label} iso value`),d(c,`aria-valuemin`,D(a,n.min,n)),d(c,`aria-valuemax`,D(a,n.max,n)),d(c,`aria-valuenow`,D(a,e.value,n)),d(c,`aria-valuetext`,w(a,e.value,n))}),g(a,{children:[r,l]})};return g(`section`,{class:b,"aria-label":p,children:[h(A,{title:p,children:h(T,{unit:s})}),h(O,{stats:n,axis:i,histogram:l,class:N.plot,"data-tip":`Drag to move a level`,ref:j,children:h(r,{each:_,children:e=>I(e)})}),h(M,{stats:n,unit:s})]})}var L,R;function z(){return(z=e((()=>{n(),l(),p(),v(),j(),P(),_(),L=.1,R=1})))()}export{z as n,F as t};