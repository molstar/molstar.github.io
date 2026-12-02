import{a as Ce}from"./chunk-Y5R7BXNA.js";import{a as Pe,c as p}from"./chunk-RGP5XL56.js";import{a as V,d as Ee,e as Y}from"./chunk-KC5WBJF7.js";import{a as ce}from"./chunk-OYO6QXS4.js";import{a as C}from"./chunk-BTGZXB74.js";import{a as Se}from"./chunk-ULCMDF2G.js";import{a as Te}from"./chunk-UIOKEQEI.js";import{a as $,b as Me}from"./chunk-GDGXUTAL.js";import{c as Le}from"./chunk-PXO3NYMB.js";import{b as K}from"./chunk-5QQVQ5ZU.js";import{B as J,H as _,M as se,O as X,aa as A,ba as L,da as F,g as ve,ga as we,ja as i,k as M,ka as k,l as ye,m as xe,n as z,p as O,s as R,y as ke}from"./chunk-FDD2WAGF.js";import{a as ie}from"./chunk-KHBNYRDQ.js";import{b as pe}from"./chunk-MSIBVCNX.js";import{l as E}from"./chunk-NL5DRFJJ.js";import{d as le}from"./chunk-LY7M3VIQ.js";import{f as q}from"./chunk-ILV4KC5L.js";import{j as he}from"./chunk-KUFGBPC7.js";import{h as ge}from"./chunk-YI3FAVTY.js";import{t as oe}from"./chunk-Z5QXMEAB.js";var S={custom:"msui-color-color-picker-custom",field:"msui-color-color-picker-field",greys:"msui-color-color-picker-greys",marker:"msui-color-color-picker-marker",palette:"msui-color-color-picker-palette",picker:"msui-color-color-picker-picker",preview:"msui-color-color-picker-preview",swatch:"msui-color-color-picker-swatch",text:"msui-color-color-picker-text"};we("components/color/color-picker.module.css",`@layer msui.components {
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
`);var ue=[15026253,16214805,16762173,4630360,1222036,37119,7231183,14041247];function Ve(e){let n=e>>16&255,t=e>>8&255,r=e&255,a=(Math.max(n,t,r)+Math.min(n,t,r))/510,o=Math.round(7*(1-a)),l=7-o,u=[];for(let m=o;m>0;m--)u.push(Q(e,.9*m/o));u.push(e);for(let m=1;m<=l;m++)u.push(Q(e,-.85*m/l));return u}function G(e){return oe.toHexStyle(e>>>0&16777215)}function j(e){return`${e>>16&255}, ${e>>8&255}, ${e&255}`}var N=(e,n,t)=>e<<16|n<<8|t,H=e=>Math.max(0,Math.min(255,Math.round(e)));function Ge(e){let n=e.trim().toLowerCase();if(!n)return;let t=/^0x([0-9a-f]{1,6})$/.exec(n);if(t)return Number.parseInt(t[1],16);let r=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/.exec(n);if(r){let l=r[1].length===3?r[1].replace(/./g,u=>u+u):r[1];return Number.parseInt(l,16)}let a=/^(rgba?|hsla?)?\s*\(?\s*([^()]*?)\s*\)?$/.exec(n);if(a){let l=a[2].split(/\s*[,;/\s]\s*/).filter(Boolean);if(l.length===3||l.length===4){let u=l.slice(0,3);if(u.every(m=>/^[+]?(\d+\.?\d*|\.\d+)%?$/.test(m))){if(a[1]?.startsWith("hsl"))return We(u);let m=u.some(s=>s.endsWith("%")),f=u.map(s=>Number.parseFloat(s)),x=!m&&f.every(s=>s<=1)&&u.some(s=>s.includes(".")),c=s=>m?s*255/100:x?s*255:s;return!m&&!x&&f.some(s=>s>255)?void 0:N(H(c(f[0])),H(c(f[1])),H(c(f[2])))}}}let o=n.replace(/[\s_-]/g,"");return Object.hasOwn(ie,o)?ie[o]:void 0}function We(e){let n=(Number.parseFloat(e[0])%360+360)%360/60,t=Math.min(1,Number.parseFloat(e[1])/100),r=Math.min(1,Number.parseFloat(e[2])/100),a=(1-Math.abs(2*r-1))*t,o=a*(1-Math.abs(n%2-1)),l=r-a/2,[u,m,f]=n<1?[a,o,0]:n<2?[o,a,0]:n<3?[0,a,o]:n<4?[0,o,a]:n<5?[o,0,a]:[a,0,o];return N(H((u+l)*255),H((m+l)*255),H((f+l)*255))}function Q(e,n){let t=n>0?255:0,r=Math.abs(n),a=o=>{let l=e>>o&255;return Math.round(l+(t-l)*r)<<o};return a(16)|a(8)|a(0)}var Z=.9;function Ke(e){let n=e*6%6,t=n-Math.floor(n),r=H(t*255),a=255-r;switch(Math.floor(n)){case 0:return N(255,r,0);case 1:return N(a,255,0);case 2:return N(0,255,r);case 3:return N(0,a,255);case 4:return N(r,0,255);default:return N(255,0,a)}}function je(e,n){let t=Ke(Math.max(0,Math.min(1,e))),r=Math.max(0,Math.min(1,n));return r<.5?Q(t,Z*(1-r/.5)):Q(t,-Z*((r-.5)/.5))}function Ue(e){let n=e>>16&255,t=e>>8&255,r=e&255,a=Math.max(n,t,r),o=Math.min(n,t,r);if(a-o<16)return{greys:!0,x:(n+t+r)/765,y:.5};let l=a-o,u=a===n?((t-r)/l+6)%6:a===t?(r-n)/l+2:(n-t)/l+4,m=(a+o)/510,f=m>=.5?.5*(1-(2*m-1)/Z):.5+.5*(1-2*m)/Z;return{greys:!1,x:u/6,y:Math.max(0,Math.min(1,f))}}var Fe=[0,1,2,3,4,5,6,7];function cn(e){let n=Me(e.value,0),t=E(n,Ue),r,a=$(0),o,l=E(a,Ve);ye(n,d=>{d!==o&&(o=void 0,a.set(d)),r&&X(r)!==r&&(r.value=j(d))});let u=d=>y=>{let P=W=>{let U=y.getBoundingClientRect();e.onChange(d((W.clientX-U.left)/U.width,(W.clientY-U.top)/U.height))};_(y,{start(W){if(W.button===0)return P(W),!0},move:P})},m=d=>{let y=d<.03?0:d>.97?255:H(d*255);return N(y,y,y)},f=i("span",{class:S.marker}),x=i("span",{class:S.marker,style:"top: 50%"}),c=i("span",{class:S.preview});M([t,n],()=>{let d=t.value;f.hidden=d.greys,x.hidden=!d.greys;let y=d.greys?x:f;F(y,"left",`${d.x*100}%`),d.greys||F(y,"top",`${d.y*100}%`),F(c,"background",G(n.value)),L(c,"data-tone",de(n.value))});let s=d=>e.onChange(ue[d]),g=ue.map((d,y)=>i("button",{type:"button",role:"radio",class:S.swatch,style:{background:G(d)},"data-tone":de(d),"aria-label":j(d),onClick:()=>s(y)})),v=ce({keys:ue,buttons:g,disabled:()=>!1,active:n,pick:s}),b=d=>{o=l.value[d],e.onChange(o)},h=Fe.map(d=>i("button",{type:"button",role:"radio",class:S.swatch,onClick:()=>b(d)}));M([l],()=>{let d=l.value;for(let y=0;y<h.length;y++){let P=h[y];F(P,"background",G(d[y])),L(P,"aria-label",j(d[y])),L(P,"data-tone",de(d[y]))}});let w=ce({keys:Fe,buttons:h,disabled:()=>!1,active:E([l,n],(d,y)=>{let P=d.indexOf(y);return P<0?void 0:P}),pick:b}),T=!1,I=d=>{let y=T?Ge(d.value):void 0;T=!1,y!==void 0&&y!==n.value&&e.onChange(y),d.value=j(y??n.value)};return k("div",{class:S.picker,children:[i("div",{class:S.field,"aria-hidden":"true",ref:u(je),children:f}),i("div",{class:S.greys,"aria-hidden":"true",ref:u(d=>m(d)),children:x}),i("div",{class:S.palette,role:"radiogroup","aria-label":"Palette",onKeyDown:d=>v(d),children:g}),i("div",{class:S.palette,role:"radiogroup","aria-label":"Weights",onKeyDown:d=>w(d),children:h}),k("div",{class:S.custom,children:[c,i("input",{ref:d=>{r=d,d.value=j(n.value)},type:"text",class:S.text,"aria-label":"Color",placeholder:"r, g, b \xB7 #hex \xB7 rgb() \xB7 name","data-tip":"r, g, b; hex, rgb(), hsl() or a name",spellcheck:!1,onInput:()=>{T=!0},onKeyDown:d=>{d.key==="Enter"&&!d.isComposing&&I(d.currentTarget)},onBlur:d=>I(d.currentTarget)})]})]})}function de(e){let n=oe.luminance(e);return n>.85||n<.02?"edge":void 0}var ee=4;function qe(e){let n=e.trim().replace(",",".");return n===""?Number.NaN:Number(n)}function $e(e){return e!==void 0&&e>0?le(e):void 0}function me(e,n={}){let t=q(e,$e(n.step)??ee);return n.min!==void 0&&t<n.min&&(t=n.min),n.max!==void 0&&t>n.max&&(t=n.max),t}function B(e,n){if(e===void 0||!Number.isFinite(e))return"";let t=$e(n);return t===void 0?String(q(e,ee)):e.toFixed(Math.max(t,Math.min(ee,le(q(e,ee)))))}function ne(e,n,t,r){let a=e.ownerDocument?.activeElement===e;D(e,r===void 0||a||n===void 0||!Number.isFinite(n)?B(n,t):n.toFixed(r))}function D(e,n){let t=n==null?"":String(n);e.value!==t&&(e.value=t)}function te(e){let n=!1,t=!1,r=o=>{t=!1;let l=typeof e.range=="function"?e.range():e.range,u=qe(o.value),m=e.current(),f=Number.isFinite(u)?me(u,l):m;f!==void 0&&Number.isFinite(f)&&!Object.is(f,m)&&e.commit(f),o.value=B(f,l?.step)},a=()=>(typeof e.range=="function"?e.range():e.range)?.step;return i("input",{class:e.class,type:"text",inputMode:"decimal","aria-label":e["aria-label"],"aria-labelledby":e["aria-labelledby"],"data-tip":e["data-tip"],onInput:()=>{n=!1,t=!0},onFocus:o=>{if(e.digits===void 0)return;let l=o.currentTarget,u=l.value.length>0&&l.selectionStart===0&&l.selectionEnd===l.value.length,m=l.selectionStart??l.value.length;ne(l,e.current(),a(),e.digits),u?l.select():l.setSelectionRange(Math.min(m,l.value.length),Math.min(m,l.value.length))},onBlur:o=>{e.digits!==void 0&&!t&&ne(o.currentTarget,e.current(),a(),e.digits)},onKeyDown:o=>{o.key!=="Enter"||o.isComposing||(n=!0,r(o.currentTarget))},onChange:o=>{if(n){n=!1;return}r(o.currentTarget)}})}function Ne(e,n){let t=!1,r=z(void 0,()=>!1);return xe(r,o=>{t&&(t=!1,n(o)||e(o))}),Object.assign(o=>{t=!0,r.offer(o)},{drop:()=>{t=!1}})}var Ie={advanced:"Advanced",presets:"Presets",presetsOf:e=>`${e} presets`,custom:"Custom",settingsOf:e=>`${e} settings`,about:e=>`About ${e}`,selectFile:"Select a file\u2026",selectFiles:"Select files\u2026",clearFile:"Clear",files:e=>e.length===1?e[0]:`${e.length} files \xB7 ${e.join(", ")}`,items:e=>e===1?"1 item":`${e} items`,addTo:e=>`Add to ${e}`,edit:"Edit",remove:"Remove",none:"None",all:"All",selectAll:"Select all",selectNone:"Select none",search:"Search",everyChosen:"All",someOf:(e,n)=>`${e} of ${n}`,others:e=>`+ ${e} other${e===1?"":"s"}`,identity:"Identity",matrix:"4 \xD7 4 matrix",matrixCell:(e,n,t)=>`${e}, row ${n}, column ${t}`,axis:(e,n)=>e?`${e} ${n}`:n,intervalEnd:(e,n)=>`${e?`${e} `:""}${n}`,back:"Back",backTo:e=>`Back to ${e}`,changed:e=>`${e} changed`,useDefault:"Use default",useDefaultOf:e=>`Use default for ${e}`,openWhereItLives:"Open where it lives",openWhereItLivesOf:e=>`Open where ${e} lives`,points:e=>`${e} points`,graphHint:"Drag a point \xB7 click to add \xB7 double-click to remove"};function Oe(e){let n=e.labels??Ie,t=$(!1),r=i(Te,{variant:"ghost",size:"xs",class:C.presets,icon:i(K,{name:"swatch-book"}),onClick:a=>{a.stopPropagation(),t.set(!t.value)},children:n.presets});return r.setAttribute("aria-label",n.presetsOf(e.label)),r.setAttribute("aria-haspopup","listbox"),M([t],()=>L(r,"aria-expanded",String(t.value))),k(O,{children:[r,i(ze,{open:t,anchor:r,label:n.presetsOf(e.label),presets:e.presets,current:e.current,onPick:e.onPick})]})}function ze(e){let{open:n}=e;return i(R,{when:n,children:()=>{let t=e.presets();return i(Y,{anchor:e.anchor,placement:"over",children:i(Ee,{"aria-label":e.label,options:t.map(([,r],a)=>[String(a),r]),value:E(e.current,r=>r===void 0?void 0:String(r)),onPick:r=>{n.set(!1);let a=t[Number(r)];a&&e.onPick(a[0])},onClose:()=>n.set(!1),floating:!0})})}})}var He=(e,n)=>JSON.stringify(e)===JSON.stringify(n);function Ae(e,n,t=!1){let r=e.findIndex(([a])=>t&&a&&typeof a=="object"&&n&&typeof n=="object"?Object.entries(a).every(([o,l])=>He(n[o],l)):He(a,n));return r<0?void 0:r}function fe(e){return k("div",{class:C.row,"data-field":"",children:[i("span",{class:C.label,children:e.head}),i("div",{class:C.control,children:e.children})]})}function be(e){let n=k("button",{type:"button",class:p.field,"aria-label":e.labelledBy?void 0:e.label,"aria-labelledby":e.labelledBy,"aria-haspopup":e.popup,onClick:()=>e.open.set(!e.open.value),children:[i("span",{class:p.fieldContent,children:e.children}),i(K,{name:"chevron-down",class:p.chevron})]});return e.ref?.(n),M([e.open],()=>L(n,"aria-expanded",String(e.open.value))),n}var re=e=>e?`${e} ${e}-value`:void 0,ae=e=>e?`${e}-value`:void 0;function De(e){let n=$(!1),t;return k(O,{children:[i(fe,{head:e.head,children:i(be,{open:n,label:e.label,labelledBy:e.labelledBy,popup:"dialog",ref:r=>t=r,children:e.field})}),i(R,{when:n,children:()=>i(Ce,{anchor:t,align:"start","aria-label":e.label,onClose:r=>{n.set(!1),r&&t.focus()},children:i("div",{class:p.panel,children:e.panel(()=>n.set(!1))})})})]})}function Je(e){let n,t=()=>[...n.querySelectorAll('[role="option"]')],r=a=>{let o=t();o[Math.max(0,Math.min(o.length-1,a))]?.focus()};return Le({layer:()=>n,anchor:e.anchor,close:()=>e.onClose(),refocus:()=>e.anchor,tab:!0}),i(Y,{anchor:e.anchor,placement:"over",children:i(Se,{class:V.list,contentClass:V.listContent,role:"listbox","aria-label":e.label,"aria-multiselectable":e.multiple?"true":void 0,ref:a=>n=a,onKeyDown:a=>{let o=t(),l=o.indexOf(X(n));if(a.key==="ArrowDown")r(l+1);else if(a.key==="ArrowUp")r(l-1);else if(a.key==="Home")r(0);else if(a.key==="End")r(o.length-1);else return;a.preventDefault(),a.stopPropagation()},children:e.children})})}function Un(e){let{param:n,binding:t,labels:r}=e,a=n.options,o=$(!1),l=document.createTextNode(""),u=()=>t.value.value??[],m,f=$(void 0),x=o.subscribe(c=>{c&&!f.value&&import("./multi-select-dialog-KKLT5QU4.js").then(s=>f.set(s))});return ve(()=>x.unsubscribe()),M([t.value],()=>{let c=u(),s=a.filter(([b])=>c.includes(b)).map(([,b])=>b),g={none:n.emptyValue??r.none,all:r.everyChosen,some:r.someOf},v=c.filter(b=>!a.some(([h])=>h===b)).length;A(l,Pe(s,a.length,g,v,r.others))}),k(O,{children:[i(fe,{head:e.head,children:i(be,{open:o,label:e.label,labelledBy:re(e.labelId),popup:"dialog",ref:c=>m=c,children:i("span",{class:p.value,id:ae(e.labelId),"data-tip-overflow":"",children:l})})}),i(R,{when:E([o,f],(c,s)=>c&&s?s:void 0),children:c=>i(c.MultiSelectDialog,{label:e.label,param:n,binding:t,labels:r,...e.disabled?{disabled:e.disabled}:{},open:o,anchor:m})})]})}var _e=2;function qn(e){let{param:n,binding:t}=e,r=n.step===void 0?_e:void 0,a=["x","y","z"].map((o,l)=>i(te,{digits:r,class:C.number,"aria-label":e.labels.axis(e.label,o),"data-tip":e.labels.axis(void 0,o),range:n,current:()=>t.value.value?.[l],commit:u=>{let m=[...t.value.value??[0,0,0]];m[l]=u,t.set(m)}}));return M([t.value],()=>{let o=t.value.value;for(let l=0;l<a.length;l++)ne(a[l],o?.[l],n.step,r)}),i("div",{class:p.vec,children:a})}function Xe(e){for(let n=0;n<16;n++)if(e[n]!==(n%5===0?1:0))return!1;return!0}function zn(e){let{binding:n,labelId:t}=e,r=document.createTextNode("");return M([n.value],()=>{let a=n.value.value;A(r,a&&Xe(a)?e.labels.identity:e.labels.matrix)}),i(De,{head:e.head,label:e.label,labelledBy:re(t),field:i("span",{class:p.value,id:ae(t),"data-tip-overflow":"",children:r}),panel:()=>{let a=Array.from({length:16},(l,u)=>{let m=u%4*4+Math.floor(u/4);return i(te,{class:C.number,"aria-label":e.labels.matrixCell(e.label,Math.floor(u/4)+1,u%4+1),current:()=>n.value.value?.[m],commit:f=>{let x=Array.from(n.value.value);x[m]=f,n.set(x)}})}),o=i("div",{class:p.matrix,children:a});return M([n.value],()=>{let l=n.value.value;for(let u=0;u<16;u++)D(a[u],B(l?.[u%4*4+Math.floor(u/4)]))}),o}})}function Jn(e){let{param:n,binding:t}=e,r=b=>e.labels.intervalEnd(e.label,b===0?"from":"to"),a=()=>t.value.value;if(n.min===void 0||n.max===void 0){let b=[()=>({min:n.min,max:a()?.[1]??n.max,step:n.step}),()=>({min:a()?.[0]??n.min,max:n.max,step:n.step})],h=[0,1].map(w=>i(te,{class:C.number,"aria-label":r(w),range:b[w],current:()=>a()?.[w],commit:T=>{let I=[...a()??n.defaultValue];I[w]=T,t.set(I)}}));return M([t.value],()=>{let w=a();for(let T of[0,1])D(h[T],B(w?.[T],n.step))}),i("div",{class:p.pair,children:h})}let o=n.min,l=n.max,u=n.step??(l-o)/100,m=b=>`${100*(b-o)/(l-o||1)}%`,f=[],x,c=document.createTextNode(""),s=Ne(b=>t.set(b),b=>{let h=a();return!!h&&h[0]===b[0]&&h[1]===b[1]}),g=b=>i("input",{class:p.intervalRange,type:"range",min:String(o),max:String(l),step:String(u),"aria-label":r(b),ref:h=>f[b]=h,onInput:h=>{let w=me(Number(h.currentTarget.value),n),T=Number(f[1-b].value),I=b===0?[Math.min(w,T),T]:[T,Math.max(w,T)];s(I),h.currentTarget.value=String(I[b])}}),v=k("div",{class:p.interval,children:[k("div",{class:p.intervalTrack,ref:b=>x=b,children:[g(0),g(1)]}),i("span",{class:p.intervalValue,children:c})]});return M([t.value],()=>{let b=a(),h=b?.[0]??o,w=b?.[1]??l;D(f[0],String(h)),D(f[1],String(w)),F(x,"--msui-params-from",m(h)),F(x,"--msui-params-to",m(w)),A(c,`${B(h,u)}\u2013${B(w,u)}`)}),v}function Be(e){let n=e?.colors??[];if(!n.length)return"none";let t=n.map((r,a)=>Array.isArray(r)?{color:G(r[0]),at:r[1]}:{color:G(r),at:n.length===1?0:a/(n.length-1)});if(e?.kind==="set"){let r=t.length;return`linear-gradient(90deg, ${t.map((a,o)=>`${a.color} ${100*o/r}% ${100*(o+1)/r}%`).join(", ")})`}return`linear-gradient(90deg, ${t.map(r=>`${r.color} ${100*r.at}%`).join(", ")})`}var Ye=Object.entries(he);function _n(e){let{param:n,binding:t}=e,r=n.presetKind??"all",a=Ye.filter(([,s])=>r==="all"?!0:r==="set"?s.type==="qualitative":s.type!=="qualitative"),o=s=>a.find(([,g])=>JSON.stringify(g.list)===JSON.stringify(s?.colors))?.[1].label??e.labels.custom,l=$(!1),u,m,f=document.createTextNode(""),x=E(t.value,o),c=k(O,{children:[i(fe,{head:e.head,children:k(be,{open:l,label:e.label,labelledBy:re(e.labelId),popup:"listbox",ref:s=>m=s,children:[i("span",{class:p.strip,ref:s=>u=s}),i("span",{class:p.value,id:ae(e.labelId),"data-tip-overflow":"",children:f})]})}),i(R,{when:l,children:()=>{let s=new pe(x);return i(Je,{anchor:m,label:e.label,onClose:()=>l.set(!1),children:a.map(([,g])=>{let v={kind:g.type==="qualitative"?"set":"interpolate",colors:g.list},b=k("button",{type:"button",role:"option",class:V.option,onClick:()=>{t.set({kind:v.kind,colors:[...v.colors]}),l.set(!1)},children:[k("span",{class:p.optionContent,children:[i("span",{class:p.strip,style:{background:Be(v)}}),i("span",{class:V.optionLabel,children:g.label})]}),i(K,{name:"check",class:V.check})]}),h=s.key(g.label);return M([h],()=>L(b,"aria-selected",String(h.value))),b})})}})]});return M([t.value],()=>{F(u,"background",Be(t.value.value)),A(f,x.value)}),c}function Xn(e){let{binding:n}=e,t=i("input",{class:C.input,"aria-labelledby":e.labelId,placeholder:"https://\u2026",onChange:r=>n.set(ge.Url(r.currentTarget.value))});return M([n.value],()=>D(t,n.value.value?.url??"")),t}function Re(e,n,t){return(e??[]).map(([r,a],o)=>`${o?"L":"M"}${(r*n).toFixed(1)} ${((1-a)*t).toFixed(1)}`).join(" ")}function Yn(e){let{binding:n}=e,t,r=document.createTextNode(""),a=i(De,{head:e.head,label:e.label,labelledBy:re(e.labelId),field:k(O,{children:[i("svg",{class:p.spark,viewBox:"0 0 48 12",preserveAspectRatio:"none","aria-hidden":"true",children:i("path",{ref:o=>t=o})}),i("span",{class:p.value,id:ae(e.labelId),"data-tip-overflow":"",children:r})]}),panel:()=>i(Qe,{param:e.param,binding:n,label:e.label,labels:e.labels})});return M([n.value],()=>{let o=n.value.value;L(t,"d",Re(o,48,12)),A(r,e.labels.points(o?.length??0))}),a}function Qe(e){let{binding:n}=e,t=240,r=96,a=z(""),o=document.createTextNode(""),l=n.value,u=e.param.getPresets,m,f=k("svg",{class:p.graph,viewBox:`0 0 ${t} ${r}`,preserveAspectRatio:"none",children:[[.25,.5,.75].map(c=>i("line",{class:p.grid,x1:String(c*t),x2:String(c*t),y1:"0",y2:String(r)})),[.25,.5,.75].map(c=>i("line",{class:p.grid,y1:String(c*r),y2:String(c*r),x1:"0",x2:String(t)})),i("path",{class:p.curve,ref:c=>m=c}),i(ke,{each:E(l,c=>(c??[]).map((s,g)=>g)),children:c=>{let s=E(l,v=>v?.[c]),g=i("circle",{class:p.point,r:"4","data-index":String(c)});return M([s],()=>{L(g,"cx",String((s.value?.[0]??0)*t)),L(g,"cy",String((1-(s.value?.[1]??0))*r))}),g}})]});M([l],()=>L(m,"d",Re(l.value,t,r))),M([a],()=>A(o,a.value));let x=c=>{let s=f.getBoundingClientRect(),g=Math.min(1,Math.max(0,(c.clientX-s.left)/s.width)),v=Math.min(1,Math.max(0,1-(c.clientY-s.top)/s.height));return[Math.round(g*1e3)/1e3,Math.round(v*1e3)/1e3]};return _(f,{start(c){let s=se(c);if(s.tagName==="circle")return Number(s.dataset.index);let g=[...l.value??[]],v=x(c),b=g.findIndex(([h])=>h>v[0]);g.splice(b<0?g.length:b,0,v),n.set(g)},move(c,s){let g=x(c),v=[...l.value??[]],b=s>0?v[s-1][0]:0,h=s<v.length-1?v[s+1][0]:1;v[s]=[Math.min(h,Math.max(b,g[0])),g[1]],n.set(v)}}),J(f,"pointermove",c=>{let s=x(c);a.offer(`${s[0].toFixed(2)}, ${s[1].toFixed(2)}`)}),J(f,"dblclick",c=>{let s=se(c);if(s.tagName!=="circle")return;let g=Number(s.dataset.index),v=[...l.value??[]];v.length<=2||(v.splice(g,1),n.set(v))}),J(f,"pointerleave",()=>a.offer("")),k("div",{class:p.graphEditor,children:[k("div",{class:p.graphArea,children:[f,i("span",{class:p.graphAt,children:o})]}),k("div",{class:p.graphFoot,children:[i("p",{class:p.graphHint,children:e.labels.graphHint}),u?i(Oe,{label:e.label,labels:e.labels,presets:u,current:E(l,c=>Ae(u(),c)),onPick:c=>n.set(c)}):null]})]})}export{Ie as a,G as b,j as c,cn as d,me as e,B as f,D as g,te as h,Ne as i,Oe as j,ze as k,Ae as l,fe as m,De as n,Un as o,qn as p,zn as q,Jn as r,_n as s,Xn as t,Yn as u};
