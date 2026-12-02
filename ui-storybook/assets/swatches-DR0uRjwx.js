import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,p as n,s as r}from"./model-BxDlfbum.js";import{t as i}from"./reactive-CC9dIcdU.js";import{H as a,N as o,S as s,ft as c,n as l,r as u,s as d}from"./registry-CwTs2_wf.js";import{a as f}from"./writes-DYas6y14.js";import{n as p,t as m}from"./state-C4ROSwJx.js";import{n as h,r as g,t as _}from"./jsx-runtime-DeFC4CPr.js";import{n as v,t as y}from"./radio-group-tuP9sKrt.js";import{i as b,n as x,t as S}from"./color-picker-CU52cS14.js";import{n as C,t as w}from"./popover-ChT0StYN.js";import{n as T,t as E}from"./caption-CeBKG85L.js";var D;function O(){return(O=e((()=>{u(),D={colorTile:`msui-swatches-colorTile`,picker:`msui-swatches-picker`,strip:`msui-swatches-strip`,swatches:`msui-swatches-swatches`,tile:`msui-swatches-tile`},l(`components/swatches/swatches.module.css`,`@layer msui.components {
.msui-swatches-swatches {
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  display: grid;
}

.msui-swatches-strip {
  grid-template-columns: repeat(var(--msui-swatches-columns, auto-fill), minmax(var(--msui-row), var(--msui-header)));
  justify-content: start;
  gap: var(--msui-space-2);
  padding-block: var(--msui-space-1);
  display: grid;
}

.msui-swatches-tile {
  width: 100%;
  min-width: 0;
  height: var(--msui-row);
  border-radius: var(--msui-radius-md);
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--msui-text), transparent 88%);
  cursor: pointer;
  transition: outline-color var(--msui-motion-fast) var(--msui-ease);
  border: 0;
  flex: none;
  padding: 0;

  &[aria-checked="true"], &:focus-visible {
    outline: var(--msui-picked-ring);
    outline-offset: var(--msui-picked-offset);
  }

  &[aria-disabled="true"] {
    opacity: .4;
    cursor: default;
  }
}

.msui-swatches-picker {
  display: grid;
}

.msui-swatches-colorTile {
  width: var(--msui-icon-size, var(--msui-control-height));
  height: var(--msui-icon-size, var(--msui-control-height));
  border-radius: var(--msui-radius-sm);
  background: none;
  border: 0;
  flex: none;
  place-items: center;
  padding: 0;
  display: inline-grid;

  &:before {
    content: "";
    width: var(--msui-icon-sm);
    height: var(--msui-icon-sm);
    border-radius: var(--msui-radius-sm);
    background: var(--msui-tile-paint, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--msui-text), transparent 88%);
  }

  &:is(button) {
    cursor: pointer;
  }

  &:focus-visible {
    outline: var(--msui-picked-ring);
    outline-offset: 0;
  }
}
}
`)})))()}function k(e){let t=e.colors.length,n=e.bands?e.colors.map((e,n)=>`${e} ${N(n*100/t)} ${N((n+1)*100/t)}`):e.colors,r=t>1?`linear-gradient(90deg, ${n.join(`, `)})`:e.colors[0]??`transparent`;return e.dot?`radial-gradient(circle, var(--msui-surface) 0 3px, transparent 3.5px), ${r}`:r}function A(e,t,n,r){if(e<=1||!(t>0)||!(n>0))return Math.max(e,1);let i=Math.max(1,Math.floor((t+r)/(n+r)));return e<=i?e:Math.ceil(e/Math.ceil(e/i))}function j(e){let{options:i}=e,l=e.value instanceof r?e.value:!n(e.value)&&!c(e.value)?new r(e.value):void 0,u=l??m(e.value,void 0),d=e.label?s(`msui-swatches`):void 0,p=[],_=e.color,y=new r(void 0),b=t=>{let n=i[t];n&&!n.disabled&&(l?.set(n.value),e.onChange?.(n.value))},C=i.map((e,n)=>{let r=typeof e.disabled==`string`?e.disabled:void 0,i=!!(e.dot&&_),a=h(`button`,{type:`button`,role:`radio`,class:D.tile,"aria-label":e.label,"aria-disabled":e.disabled?`true`:void 0,"aria-haspopup":i?`dialog`:void 0,"aria-expanded":i?t(y,e=>String(e===n)):void 0,"data-tip":r?`${e.label}: ${r}`:e.label,style:i?t(m(_.value,0),e=>`background: ${k({colors:[x(e)],dot:!0})};`):{background:k(e)},onClick:()=>{let t=Object.is(u.value,e.value);b(n),i&&!e.disabled&&t&&y.set(y.value===n?void 0:n)}});return p.push(a),a}),T=v({keys:i.map(e=>e.value),buttons:p,disabled:e=>!!i[e].disabled,active:u,pick:b});return g(`div`,{class:e.class?`${D.swatches} ${e.class}`:D.swatches,"data-strip":``,children:[e.label?h(E,{label:e.label,id:d,value:e.valueLabel===void 0?t(u,e=>i.find(t=>Object.is(t.value,e))?.label??``):e.valueLabel}):null,h(`div`,{ref:e=>{o(e,()=>{let t=p[0],n=t?t.getBoundingClientRect().height:0,r=Number.parseFloat(getComputedStyle(e).columnGap)||0;f(e,`--msui-swatches-columns`,String(A(p.length,e.clientWidth,n,r)))})},class:D.strip,style:{"--msui-swatches-columns":String(Math.max(i.length,1))},role:`radiogroup`,"aria-labelledby":d,"aria-label":d?void 0:e[`aria-label`],onKeyDown:e=>T(e),children:C}),_?h(a,{when:t(y,e=>e===void 0?void 0:p[e]),children:e=>h(w,{anchor:e,align:`start`,column:_.column?.(),title:i.find(e=>e.dot)?.label,onClose:t=>{y.set(void 0),t&&e.focus()},children:h(`div`,{class:`msui-block ${D.picker}`,children:h(S,{value:_.value,onChange:e=>_.onChange(e)})})})}):null]})}function M(e){let n=t(m(e.colors,[]),e=>`--msui-tile-paint: ${k({colors:e})};`),r=m(e.label,``),i=e.class?`${D.colorTile} ${e.class}`:D.colorTile;return e.onClick?h(`button`,{type:`button`,class:i,"aria-label":r,"data-tip":r,"aria-haspopup":`dialog`,"aria-expanded":e.expanded===void 0?void 0:t(m(e.expanded,!1),String),style:n,onClick:t=>e.onClick?.(t)}):h(`span`,{class:i,role:`img`,"aria-label":r,"data-tip":r,style:n})}var N;function P(){return(P=e((()=>{i(),d(),p(),T(),y(),b(),C(),O(),_(),N=e=>`${Math.round(e*100)/100}%`})))()}export{j as n,P as r,M as t};