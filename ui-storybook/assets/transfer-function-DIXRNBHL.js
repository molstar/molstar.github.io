import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./misc-CS39yoQZ.js";import{l as n}from"./model-BxDlfbum.js";import{t as r}from"./reactive-CC9dIcdU.js";import{a as i,t as a}from"./color-D0cyPC7Z.js";import{B as o,H as s,S as c,it as l,n as u,r as d,s as f}from"./registry-CwTs2_wf.js";import{a as p,n as m,r as ee}from"./writes-DYas6y14.js";import{n as h,r as g,t as _}from"./state-C4ROSwJx.js";import{n as v,t as te}from"./icon-BU2fdh5s.js";import{i as y,n as b}from"./button-DQVqugRL.js";import{n as x,r as S,t as C}from"./jsx-runtime-DeFC4CPr.js";import{r as w,t as ne}from"./presets-Bsc8t44m.js";import{i as T,n as E,t as D}from"./color-picker-CU52cS14.js";import{n as O,t as k}from"./popover-ChT0StYN.js";import{a as re,c as ie,d as A,f as ae,h as j,i as oe,l as se,m as M,n as ce,p as le,r as ue,s as N,t as de}from"./histogram-DKNIEKD6.js";var P;function F(){return(F=e((()=>{d(),P={area:`msui-transfer-function-area`,bar:`msui-transfer-function-bar`,colors:`msui-transfer-function-colors`,curve:`msui-transfer-function-curve`,foot:`msui-transfer-function-foot`,handle:`msui-transfer-function-handle`,handleTrack:`msui-transfer-function-handleTrack`,help:`msui-transfer-function-help`,on:`msui-transfer-function-on`,palette:`msui-transfer-function-palette`,palettes:`msui-transfer-function-palettes`,panel:`msui-transfer-function-panel`,plot:`msui-transfer-function-plot`,point:`msui-transfer-function-point`,svg:`msui-transfer-function-svg`,swatch:`msui-transfer-function-swatch`,swatches:`msui-transfer-function-swatches`,track:`msui-transfer-function-track`},u(`components/transfer-function/transfer-function.module.css`,`@layer msui.components {
.msui-transfer-function-plot {
  border-radius: var(--msui-radius-sm) var(--msui-radius-sm) 0 0;
  cursor: crosshair;
}

.msui-transfer-function-svg {
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  overflow: visible;
}

.msui-transfer-function-area {
  opacity: .72;
}

.msui-transfer-function-curve {
  fill: none;
  stroke: var(--msui-text);
  stroke-width: 1.5px;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.msui-transfer-function-track {
  pointer-events: none;
  will-change: transform;
  position: absolute;
  inset: 0;
}

.msui-transfer-function-point {
  top: calc(-1 * var(--msui-space-3) / 2);
  left: calc(-1 * var(--msui-space-3) / 2);
  width: var(--msui-space-3);
  height: var(--msui-space-3);
  pointer-events: auto;
  cursor: grab;
  outline: none;
  position: absolute;

  &:after {
    content: "";
    background: var(--msui-surface);
    box-shadow: inset 0 0 0 1.5px var(--msui-text);
    transition: transform var(--msui-motion-fast) var(--msui-ease);
    border-radius: 50%;
    position: absolute;
    inset: 2px;
  }

  &:hover:after, &:focus-visible:after {
    transform: scale(1.25);
  }

  &:focus-visible:after {
    box-shadow: inset 0 0 0 1.5px var(--msui-text),
      0 0 0 2px var(--msui-focus);
  }
}

.msui-transfer-function-on:after {
  background: var(--msui-accent);
  box-shadow: inset 0 0 0 1.5px var(--msui-accent);
}

.msui-transfer-function-colors {
  height: var(--msui-space-4);
  position: relative;
}

.msui-transfer-function-bar {
  height: var(--msui-space-2);
  border-radius: 0 0 var(--msui-radius-sm) var(--msui-radius-sm);
}

.msui-transfer-function-handleTrack {
  pointer-events: none;
  will-change: transform;
  position: absolute;
  inset: 0;
}

.msui-transfer-function-handle {
  top: 0;
  left: calc(-1 * var(--msui-space-4) / 2);
  width: var(--msui-space-4);
  height: var(--msui-space-4);
  pointer-events: auto;
  cursor: pointer;
  background: none;
  border: 0;
  outline: none;
  padding: 0;
  position: absolute;

  &:before {
    content: "";
    top: var(--msui-space-1);
    left: calc(50% - var(--msui-space-2) / 2);
    width: var(--msui-space-2);
    height: var(--msui-space-3);
    border-radius: var(--msui-radius-sm);
    background: var(--msui-stop, var(--msui-text-muted));
    box-shadow: 0 0 0 1px var(--msui-surface),
      0 0 0 2px color-mix(in oklab, var(--msui-text), transparent 60%);
    position: absolute;
  }

  &:hover:before {
    box-shadow: 0 0 0 1px var(--msui-surface),
      0 0 0 2px var(--msui-text);
  }

  &:focus-visible:before, &[aria-expanded="true"]:before {
    box-shadow: 0 0 0 1px var(--msui-surface),
      0 0 0 2px var(--msui-focus);
  }
}

.msui-transfer-function-palettes {
  display: grid;
}

.msui-transfer-function-palette {
  align-items: center;
  gap: var(--msui-space-2);
  height: var(--msui-row);
  padding-inline: var(--msui-inner);
  border-radius: var(--msui-radius-md);
  color: var(--msui-text);
  text-align: start;
  white-space: nowrap;
  display: flex;

  &:hover, &:focus-visible {
    background: var(--msui-control-hover);
    outline: none;
  }
}

.msui-transfer-function-swatches {
  width: calc(16 * var(--msui-unit));
  height: var(--msui-space-3);
  border-radius: var(--msui-radius-sm);
  box-shadow: inset 0 0 0 1px var(--msui-line);
  flex: none;
  display: flex;
  overflow: hidden;
}

.msui-transfer-function-swatch {
  flex: 1;
}

.msui-transfer-function-panel {
  gap: var(--msui-space-2);
  padding: var(--msui-space-1) var(--msui-inner) 0;
  display: grid;
}

.msui-transfer-function-foot {
  justify-content: flex-end;
  display: flex;
}

.msui-transfer-function-help {
  clip-path: inset(50%);
  white-space: nowrap;
  width: 1px;
  height: 1px;
  position: absolute;
  overflow: hidden;
}
}
`)})))()}function I(e,t){if(!e.length)return 8421504;if(t<=e[0].x)return e[0].color;for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n];if(t>i.x)continue;let o=i.x>r.x?(t-r.x)/(i.x-r.x):1;return a.interpolate(r.color,i.color,o)}return e[e.length-1].color}function L(e,n){if(e.length<2)return e[0]??8421504;let r=t(n,0,1)*(e.length-1),i=Math.min(e.length-2,Math.floor(r));return a.interpolate(e[i],e[i+1],r-i)}function fe(e,t,n){let{colors:r}=t;if(!r.length)return[...e];if(t.sequential)return e.map(e=>({...e,color:L(r,n.at(e.x))}));let i=[],a=-1,o=!1;for(let t of e)t.alpha>0?(o||a++,o=!0,i.push(a)):(o=!1,i.push(-1));let s=Math.max(0,a);for(let t=e.length-1;t>=0;t--)i[t]>=0?s=i[t]:i[t]=s;return e.map((e,t)=>({...e,color:r[i[t]%r.length]}))}function pe(e,t){return e.points.map(e=>({x:e.x,alpha:e.alpha,color:e.color??I(t,e.x)}))}function me(e,t,n){return e.length===t.length&&e.every((e,r)=>Math.abs(e.x-t[r].x)<n*.001&&Math.abs(e.alpha-t[r].alpha)<1e-4)}function R(e){let t=A(e.stats);return x(s,{when:t,children:t=>x(z,{...e,stats:t})})}function z(e){let{stats:r}=e,i=le(r),a=ae(e.unit),u=_(e.points,[]),d=_(e.histogram,void 0),f=e.title??`Transfer function`,h=()=>e.onCommit?.(),v=t=>e.onChange(t),y=e.logMin,C=y===void 0?0:Math.log10(y),w=e=>y===void 0?t(e,0,1):e<=y?0:B+.96*t((Math.log10(e)-C)/-C,0,1),T=e=>y===void 0?t(e,0,1):e<B?0:10**(C-C*t((e-B)/.96,0,1)),D=(e,t)=>`${j(t,e.x,r)}, opacity ${U(e.alpha)}`,O=g(void 0),A=g(!1),N,F=[],L=[],R=n(u,e=>Array.from({length:e.length},(e,t)=>t),(e,t)=>e.length===t.length),z=e=>{let t=u.value[e];return n(u,n=>t=n[e]??t)},W=(e,n,a,o=u.value)=>{let s=[...o];if(!s[e])return o;let c=e>0?s[e-1].x+H*i.span:r.min,l=e<s.length-1?s[e+1].x-H*i.span:r.max;return s[e]={...s[e],x:t(n,c,l),alpha:t(a,0,1)},v(s),s},G=e=>{let t=[...u.value];t.length<=2||!t[e]||(t.splice(e,1),O.value!==void 0&&O.set(void 0),v(t),h())},K,q,ge=e=>{let t=performance.now(),n=q?.index===e&&t-q.time<V;return q=n?void 0:{index:e,time:t},n},_e=e=>se(e,{start:(e,n)=>{let r=e.target.closest?.(`[data-point]`)?.dataset.point,a;if(r!==void 0){if(a=Number(r),ge(a)){G(a);return}K=u.value}else{let e=i.valueAt(n.x),r=[...u.value];a=r.findIndex(t=>t.x>e),a<0&&(a=r.length),r.splice(a,0,{x:e,alpha:T(t(n.y,0,1)),color:I(r,e)}),v(r),K=r}return L[a]?.focus({preventScroll:!0}),a},move:(e,n)=>{K=W(e,i.valueAt(n.x),T(t(n.y,0,1)),K)},end:()=>{K=void 0,h()}}),J=ie(h),ve=e=>t=>{let n=u.value[e];if(!n||t.altKey||t.ctrlKey||t.metaKey)return;if(t.key===`Delete`||t.key===`Backspace`){t.preventDefault(),e===u.value.length-1&&u.value.length>2&&L[e-1]?.focus(),G(e);return}if(t.key===`Enter`||t.key===` `){t.preventDefault(),O.set(e);return}let r=(t.shiftKey?.02:.005)*i.span,a=t.key===`ArrowLeft`?[n.x-r,n.alpha]:t.key===`ArrowRight`?[n.x+r,n.alpha]:t.key===`ArrowUp`?[n.x,(e=>y===void 0?e+(t.shiftKey?.1:.02):e<=0?y:e*(t.shiftKey?2:1.25))(n.alpha)]:t.key===`ArrowDown`?[n.x,(e=>y===void 0?e-(t.shiftKey?.1:.02):e<=y*1.01?0:e/(t.shiftKey?2:1.25))(n.alpha)]:void 0;a&&(t.preventDefault(),J.stepped(),W(e,a[0],a[1]))},Y=c(`msui-tf-keys`),X=c(`msui-tf`),Z=x(`linearGradient`,{id:X,gradientUnits:`userSpaceOnUse`,x1:`0`,x2:`1`,y1:`0`,y2:`0`}),ye=x(`path`,{class:P.area,fill:`url(#${X})`}),be=x(`path`,{class:P.curve}),xe=x(`div`,{class:P.bar});l([u],()=>{let e=u.value,t=e.map(e=>`${i.at(e.x).toFixed(4)} ${(1-w(e.alpha)).toFixed(4)}`);for(m(be,`d`,t.length?`M${t.join(`L`)}`:``),m(ye,`d`,t.length?`M${i.at(e[0].x).toFixed(4)} 1L${t.join(`L`)}L${i.at(e.at(-1).x).toFixed(4)} 1Z`:``);Z.childNodes.length>e.length;)Z.lastChild.remove();for(;Z.childNodes.length<e.length;)Z.append(document.createElementNS(`http://www.w3.org/2000/svg`,`stop`));e.forEach((e,t)=>{let n=Z.childNodes[t];m(n,`offset`,i.at(e.x).toFixed(4)),m(n,`stop-color`,E(e.color))}),p(xe,`background`,e.length?`linear-gradient(90deg, ${e.map(e=>`${E(e.color)} ${(i.at(e.x)*100).toFixed(2)}%`).join(`, `)})`:null)});let Se=e=>{let t=z(e),o=x(`span`,{class:P.point,"data-point":String(e),role:`slider`,tabIndex:0,"aria-label":`Point ${e+1}`,"aria-describedby":Y,onKeyDown:ve(e),onKeyUp:J.up});L[e]=o;let s=x(`span`,{class:P.track,children:o}),c=n(O,t=>t===e);return l([t,a,c],()=>{let e=t.value,n=a.value;p(s,`transform`,`translate(${i.at(e.x)*100}%, ${(1-w(e.alpha))*100}%)`),ee(o,P.on,c.value),m(o,`aria-valuemin`,M(n,r.min,r)),m(o,`aria-valuemax`,M(n,r.max,r)),m(o,`aria-valuenow`,M(n,e.x,r)),m(o,`aria-valuetext`,D(e,n))}),s},Ce=e=>{let t=z(e),o=x(`button`,{type:`button`,class:P.handle,"aria-haspopup":`dialog`,onClick:()=>O.set(O.value===e?void 0:e)});F[e]=o;let s=x(`span`,{class:P.handleTrack,children:o}),c=n(O,t=>t===e);return l([t,a,c],()=>{let e=t.value;p(s,`transform`,`translateX(${i.at(e.x)*100}%)`),p(o,`--msui-stop`,E(e.color)),m(o,`aria-label`,`Color at ${j(a.value,e.x,r)}`),m(o,`aria-expanded`,String(c.value))}),s},Q=e.presets,$=e.palettes;return S(`section`,{class:re,"aria-label":f,children:[S(ue,{title:f,children:[Q?.length?x(ne,{label:`Curve`,presets:()=>Q.map(e=>[e,e.label]),current:n(u,e=>{let t=Q.findIndex(t=>me(t.points,e,i.span));return t<0?void 0:t}),onPick:e=>{v(pe(e,u.value)),h()}}):null,$?.length?x(`span`,{ref:e=>N=e,style:`display: inline-flex;`,children:x(b,{variant:`ghost`,size:`xs`,icon:x(te,{name:`palette`}),title:`Colors`,pressed:A,onClick:()=>A.set(!A.value)})}):null,x(oe,{unit:a})]}),S(ce,{stats:r,axis:i,histogram:d,height:64,class:P.plot,"data-tip":`Drag a point · press to add one · double-click to remove it`,ref:_e,children:[S(`svg`,{class:P.svg,viewBox:`0 0 1 1`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[x(`defs`,{children:Z}),ye,be]}),x(o,{each:R,children:e=>Se(e)})]}),S(`div`,{class:P.colors,children:[xe,x(o,{each:R,children:e=>Ce(e)})]}),x(de,{stats:r,unit:a}),x(`span`,{id:Y,class:P.help,children:`Left and right move the point along the values, up and down change its opacity; Shift moves further; Enter opens its color; Delete removes it.`}),x(s,{when:n(O,e=>e===void 0?void 0:{i:e}),children:({i:e})=>x(he,{anchor:F[e],point:z(e),label:n([z(e),a],(e,t)=>`Color at ${j(t,e.x,r)}`),canRemove:n(u,e=>e.length>2),onColor:t=>{let n=[...u.value];n[e]&&(n[e]={...n[e],color:t},v(n))},onRemove:()=>{(F[e-1]??F[e])?.focus(),G(e)},onClose:t=>{O.set(void 0),h(),t&&F[e]?.focus()}})}),$?.length?x(s,{when:A,children:()=>x(k,{anchor:N,title:`Colors`,onClose:e=>{A.set(!1),e&&N.firstElementChild?.focus()},children:x(`div`,{class:P.palettes,children:$.map(e=>S(`button`,{type:`button`,class:P.palette,onClick:()=>{A.set(!1),v(fe(u.value,e,i)),h()},children:[x(`span`,{class:P.swatches,"aria-hidden":`true`,children:e.colors.map(e=>x(`span`,{class:P.swatch,style:{background:E(e)}}))}),e.label]}))})})}):null]})}function he(e){return x(k,{anchor:e.anchor,align:`start`,title:e.label,onClose:e.onClose,children:S(`div`,{class:P.panel,children:[x(D,{value:n(e.point,e=>e.color),onChange:e.onColor}),x(`div`,{class:P.foot,children:x(b,{variant:`ghost`,size:`sm`,icon:x(te,{name:`trash-2`}),disabled:n(e.canRemove,e=>!e),onClick:e.onRemove,children:`Remove point`})})]})})}var B,V,H,U;function W(){return(W=e((()=>{r(),i(),f(),h(),y(),T(),N(),v(),w(),O(),F(),C(),B=.04,V=350,H=.001,U=e=>e===0?`0`:e<.01?e.toPrecision(2):e.toFixed(3)})))()}export{W as n,R as t};