import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{t as r}from"./color-D0cyPC7Z.js";import{t as i}from"./color-CrphnAjI.js";import{n as a,t as o}from"./names-Cz39-B-l.js";import{$ as s,O as c,it as l,n as u,r as d,s as f}from"./registry-CwTs2_wf.js";import{t as p}from"./events-DzptR0HR.js";import{a as m,n as h}from"./writes-DYas6y14.js";import{n as g,r as _,t as v}from"./state-C4ROSwJx.js";import{n as y,r as b,t as x}from"./jsx-runtime-DeFC4CPr.js";import{n as S,t as C}from"./radio-group-tuP9sKrt.js";var w;function T(){return(T=e((()=>{d(),w={custom:`msui-color-color-picker-custom`,field:`msui-color-color-picker-field`,greys:`msui-color-color-picker-greys`,marker:`msui-color-color-picker-marker`,palette:`msui-color-color-picker-palette`,picker:`msui-color-color-picker-picker`,preview:`msui-color-color-picker-preview`,swatch:`msui-color-color-picker-swatch`,text:`msui-color-color-picker-text`},u(`components/color/color-picker.module.css`,`@layer msui.components {
.msui-color-color-picker-picker {
  gap: var(--msui-space-2);
  display: grid;
}

.msui-color-color-picker-field, .msui-color-color-picker-greys {
  border-radius: var(--msui-radius-sm);
  box-shadow: inset 0 0 0 1px var(--msui-field-edge);
  cursor: crosshair;
  touch-action: none;
  position: relative;
}

.msui-color-color-picker-field {
  background: linear-gradient(#ffffffe6, #fff0 50%, #0000 50%, #000000e6), linear-gradient(to right, red, #ff0, #0f0, #0ff, #00f, #f0f, red);
  height: 96px;
}

.msui-color-color-picker-greys {
  background: linear-gradient(to right, #000, #fff);
  height: 12px;
}

.msui-color-color-picker-marker {
  pointer-events: none;
  border-radius: 50%;
  width: 10px;
  height: 10px;
  position: absolute;
  translate: -50% -50%;
  box-shadow: 0 0 0 1.5px #fff, 0 0 0 2.5px #00000080;
}

.msui-color-color-picker-palette {
  gap: var(--msui-space-1);
  grid-template-columns: repeat(8, minmax(0, 1fr));
  display: grid;
}

.msui-color-color-picker-swatch {
  border-radius: var(--msui-radius-sm);
  min-width: 0;
  height: 16px;
  box-shadow: inset 0 0 0 1px var(--msui-field-edge);
  transition: transform var(--msui-motion-fast) var(--msui-ease);

  &[data-tone="edge"] {
    box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--msui-text), transparent 85%);
  }

  &:hover {
    transform: scale(1.08);
  }

  &[aria-checked="true"] {
    outline: 2px solid var(--msui-text-muted);
    outline-offset: 1px;
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: 2px;
  }
}

.msui-color-color-picker-custom {
  align-items: center;
  gap: var(--msui-space-1);
  display: flex;
}

.msui-color-color-picker-preview {
  width: var(--msui-control-height);
  height: var(--msui-control-height);
  border-radius: var(--msui-radius-sm);
  box-shadow: inset 0 0 0 1px var(--msui-field-edge);
  flex: none;

  &[data-tone="edge"] {
    box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--msui-text), transparent 85%);
  }
}

.msui-color-color-picker-text {
  min-width: 0;
  height: var(--msui-control-height);
  padding: 0 var(--msui-control-inset);
  border-radius: var(--msui-radius-md);
  background: var(--msui-control);
  box-shadow: inset 0 0 0 1px var(--msui-field-edge);
  color: var(--msui-text);
  font: inherit;
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  font-variant-numeric: tabular-nums;
  border: 0;
  flex: 1;
  margin: 0;

  &::placeholder {
    color: var(--msui-text-subtle);
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }
}
}
`)})))()}function E(e){let t=e>>16&255,n=e>>8&255,r=e&255,i=(Math.max(t,n,r)+Math.min(t,n,r))/510,a=Math.round(7*(1-i)),o=7-a,s=[];for(let t=a;t>0;t--)s.push(j(e,.9*t/a));s.push(e);for(let t=1;t<=o;t++)s.push(j(e,-.85*t/o));return s}function D(e){return r.toHexStyle(r(e>>>0&16777215))}function O(e){return`${e>>16&255}, ${e>>8&255}, ${e&255}`}function k(e){let t=e.trim().toLowerCase();if(!t)return;let n=/^0x([0-9a-f]{1,6})$/.exec(t);if(n)return Number.parseInt(n[1],16);let r=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/.exec(t);if(r){let e=r[1].length===3?r[1].replace(/./g,e=>e+e):r[1];return Number.parseInt(e,16)}let i=/^(rgba?|hsla?)?\s*\(?\s*([^()]*?)\s*\)?$/.exec(t);if(i){let e=i[2].split(/\s*[,;/\s]\s*/).filter(Boolean);if(e.length===3||e.length===4){let t=e.slice(0,3);if(t.every(e=>/^[+]?(\d+\.?\d*|\.\d+)%?$/.test(e))){if(i[1]?.startsWith(`hsl`))return A(t);let e=t.some(e=>e.endsWith(`%`)),n=t.map(e=>Number.parseFloat(e)),r=!e&&n.every(e=>e<=1)&&t.some(e=>e.includes(`.`)),a=t=>e?t*255/100:r?t*255:t;return!e&&!r&&n.some(e=>e>255)?void 0:R(z(a(n[0])),z(a(n[1])),z(a(n[2])))}}}let a=t.replace(/[\s_-]/g,``);return Object.hasOwn(o,a)?o[a]:void 0}function A(e){let t=(Number.parseFloat(e[0])%360+360)%360/60,n=Math.min(1,Number.parseFloat(e[1])/100),r=Math.min(1,Number.parseFloat(e[2])/100),i=(1-Math.abs(2*r-1))*n,a=i*(1-Math.abs(t%2-1)),o=r-i/2,[s,c,l]=t<1?[i,a,0]:t<2?[a,i,0]:t<3?[0,i,a]:t<4?[0,a,i]:t<5?[a,0,i]:[i,0,a];return R(z((s+o)*255),z((c+o)*255),z((l+o)*255))}function j(e,t){let n=t>0?255:0,r=Math.abs(t),i=t=>{let i=e>>t&255;return Math.round(i+(n-i)*r)<<t};return i(16)|i(8)|i(0)}function M(e){let t=e*6%6,n=t-Math.floor(t),r=z(n*255),i=255-r;switch(Math.floor(t)){case 0:return R(255,r,0);case 1:return R(i,255,0);case 2:return R(0,255,r);case 3:return R(0,i,255);case 4:return R(r,0,255);default:return R(255,0,i)}}function N(e,t){let n=M(Math.max(0,Math.min(1,e))),r=Math.max(0,Math.min(1,t));return r<.5?j(n,B*(1-r/.5)):j(n,-.9*((r-.5)/.5))}function P(e){let t=e>>16&255,n=e>>8&255,r=e&255,i=Math.max(t,n,r),a=Math.min(t,n,r);if(i-a<16)return{greys:!0,x:(t+n+r)/765,y:.5};let o=i-a,s=i===t?((n-r)/o+6)%6:i===n?(r-t)/o+2:(t-n)/o+4,c=(i+a)/510,l=c>=.5?.5*(1-(2*c-1)/B):.5+.5*(1-2*c)/B;return{greys:!1,x:s/6,y:Math.max(0,Math.min(1,l))}}function F(e){let n=v(e.value,0),r=t(n,P),i,a=_(0),o,u=t(a,E);s(n,e=>{e!==o&&(o=void 0,a.set(e)),i&&p(i)!==i&&(i.value=O(e))});let d=t=>n=>{let r=r=>{let i=n.getBoundingClientRect();e.onChange(t((r.clientX-i.left)/i.width,(r.clientY-i.top)/i.height))};c(n,{start(e){if(e.button===0)return r(e),!0},move:r})},f=e=>{let t=e<.03?0:e>.97?255:z(e*255);return R(t,t,t)},g=y(`span`,{class:w.marker}),x=y(`span`,{class:w.marker,style:`top: 50%`}),C=y(`span`,{class:w.preview});l([r,n],()=>{let e=r.value;g.hidden=e.greys,x.hidden=!e.greys;let t=e.greys?x:g;m(t,`left`,`${e.x*100}%`),e.greys||m(t,`top`,`${e.y*100}%`),m(C,`background`,D(n.value)),h(C,`data-tone`,I(n.value))});let T=t=>e.onChange(L[t]),A=L.map((e,t)=>y(`button`,{type:`button`,role:`radio`,class:w.swatch,style:{background:D(e)},"data-tone":I(e),"aria-label":O(e),onClick:()=>T(t)})),j=S({keys:L,buttons:A,disabled:()=>!1,active:n,pick:T}),M=t=>{o=u.value[t],e.onChange(o)},F=V.map(e=>y(`button`,{type:`button`,role:`radio`,class:w.swatch,onClick:()=>M(e)}));l([u],()=>{let e=u.value;for(let t=0;t<F.length;t++){let n=F[t];m(n,`background`,D(e[t])),h(n,`aria-label`,O(e[t])),h(n,`data-tone`,I(e[t]))}});let B=S({keys:V,buttons:F,disabled:()=>!1,active:t([u,n],(e,t)=>{let n=e.indexOf(t);return n<0?void 0:n}),pick:M}),H=!1,U=t=>{let r=H?k(t.value):void 0;H=!1,r!==void 0&&r!==n.value&&e.onChange(r),t.value=O(r??n.value)};return b(`div`,{class:w.picker,children:[y(`div`,{class:w.field,"aria-hidden":`true`,ref:d(N),children:g}),y(`div`,{class:w.greys,"aria-hidden":`true`,ref:d(e=>f(e)),children:x}),y(`div`,{class:w.palette,role:`radiogroup`,"aria-label":`Palette`,onKeyDown:e=>j(e),children:A}),y(`div`,{class:w.palette,role:`radiogroup`,"aria-label":`Weights`,onKeyDown:e=>B(e),children:F}),b(`div`,{class:w.custom,children:[C,y(`input`,{ref:e=>{i=e,e.value=O(n.value)},type:`text`,class:w.text,"aria-label":`Color`,placeholder:`r, g, b · #hex · rgb() · name`,"data-tip":`r, g, b; hex, rgb(), hsl() or a name`,spellcheck:!1,onInput:()=>{H=!0},onKeyDown:e=>{e.key===`Enter`&&!e.isComposing&&U(e.currentTarget)},onBlur:e=>U(e.currentTarget)})]})]})}function I(e){let t=r.luminance(r(e));return t>.85||t<.02?`edge`:void 0}var L,R,z,B,V;function H(){return(H=e((()=>{n(),i(),a(),f(),g(),C(),T(),x(),L=[15026253,16214805,16762173,4630360,1222036,37119,7231183,14041247],R=(e,t,n)=>e<<16|t<<8|n,z=e=>Math.max(0,Math.min(255,Math.round(e))),B=.9,V=[0,1,2,3,4,5,6,7]})))()}export{H as i,D as n,O as r,F as t};