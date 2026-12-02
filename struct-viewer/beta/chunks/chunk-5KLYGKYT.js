import{b as L,d as E}from"./chunk-ZVEXWDIR.js";import{a as H}from"./chunk-Y5R7BXNA.js";import{a as O}from"./chunk-QSFQVNQX.js";import{a as P}from"./chunk-OYO6QXS4.js";import{b}from"./chunk-GDGXUTAL.js";import{C as S,Z as C,c as k,da as M,ga as $,ja as l,ka as R,s as T}from"./chunk-FDD2WAGF.js";import{i as p,l as d,s as x}from"./chunk-NL5DRFJJ.js";var c={colorTile:"msui-swatches-colorTile",picker:"msui-swatches-picker",strip:"msui-swatches-strip",swatches:"msui-swatches-swatches",tile:"msui-swatches-tile"};$("components/swatches/swatches.module.css",`@layer msui.components {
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
`);function w(e){let t=e.colors.length,n=e.bands?e.colors.map((o,r)=>`${o} ${j(r*100/t)} ${j((r+1)*100/t)}`):e.colors,s=t>1?`linear-gradient(90deg, ${n.join(", ")})`:e.colors[0]??"transparent";return e.dot?`radial-gradient(circle, var(--msui-surface) 0 3px, transparent 3.5px), ${s}`:s}var j=e=>`${Math.round(e*100)/100}%`;function K(e,t,n,s){if(e<=1||!(t>0)||!(n>0))return Math.max(e,1);let o=Math.max(1,Math.floor((t+s)/(n+s)));return e<=o?e:Math.ceil(e/Math.ceil(e/o))}function U(e){let{options:t}=e,n=e.value instanceof p?e.value:!x(e.value)&&!k(e.value)?new p(e.value):void 0,s=n??b(e.value,void 0),o=e.label?C("msui-swatches"):void 0,r=[],u=e.color,v=new p(void 0),y=a=>{let i=t[a];!i||i.disabled||(n?.set(i.value),e.onChange?.(i.value))},z=t.map((a,i)=>{let h=typeof a.disabled=="string"?a.disabled:void 0,m=!!(a.dot&&u),g=l("button",{type:"button",role:"radio",class:c.tile,"aria-label":a.label,"aria-disabled":a.disabled?"true":void 0,"aria-haspopup":m?"dialog":void 0,"aria-expanded":m?d(v,f=>String(f===i)):void 0,"data-tip":h?`${a.label}: ${h}`:a.label,style:m?d(b(u.value,0),f=>`background: ${w({colors:[L(f)],dot:!0})};`):{background:w(a)},onClick:()=>{let f=Object.is(s.value,a.value);y(i),m&&!a.disabled&&f&&v.set(v.value===i?void 0:i)}});return r.push(g),g}),B=P({keys:t.map(a=>a.value),buttons:r,disabled:a=>!!t[a].disabled,active:s,pick:y});return R("div",{class:e.class?`${c.swatches} ${e.class}`:c.swatches,"data-strip":"",children:[e.label?l(O,{label:e.label,id:o,value:e.valueLabel!==void 0?e.valueLabel:d(s,a=>t.find(i=>Object.is(i.value,a))?.label??"")}):null,l("div",{ref:a=>{S(a,()=>{let h=r[0],m=h?h.getBoundingClientRect().height:0,g=Number.parseFloat(getComputedStyle(a).columnGap)||0;M(a,"--msui-swatches-columns",String(K(r.length,a.clientWidth,m,g)))})},class:c.strip,style:{"--msui-swatches-columns":String(Math.max(t.length,1))},role:"radiogroup","aria-labelledby":o,"aria-label":o?void 0:e["aria-label"],onKeyDown:a=>B(a),children:z}),u?l(T,{when:d(v,a=>a===void 0?void 0:r[a]),children:a=>l(H,{anchor:a,align:"start",column:u.column?.(),title:t.find(i=>i.dot)?.label,onClose:i=>{v.set(void 0),i&&a.focus()},children:l("div",{class:`msui-block ${c.picker}`,children:l(E,{value:u.value,onChange:i=>u.onChange(i)})})})}):null]})}function V(e){let t=d(b(e.colors,[]),o=>`--msui-tile-paint: ${w({colors:o})};`),n=b(e.label,""),s=e.class?`${c.colorTile} ${e.class}`:c.colorTile;return e.onClick?l("button",{type:"button",class:s,"aria-label":n,"data-tip":n,"aria-haspopup":"dialog","aria-expanded":e.expanded===void 0?void 0:d(b(e.expanded,!1),String),style:t,onClick:o=>e.onClick?.(o)}):l("span",{class:s,role:"img","aria-label":n,"data-tip":n,style:t})}export{U as a,V as b};
