import{a as ce,b as W,c as me,d as Ie,e as we,f as Z,g as z,h as Pe,i as Ee,j as ee,k as He,l as ue,m as $,n as $e,o as Be,p as Ne,q as Ae,r as je,s as We,t as ze,u as qe}from"./chunk-ZVEXWDIR.js";import{c as ye,d as De,e as Oe}from"./chunk-KC5WBJF7.js";import{a as m}from"./chunk-BTGZXB74.js";import{a as j}from"./chunk-UIOKEQEI.js";import{a as G}from"./chunk-GDGXUTAL.js";import{b as L}from"./chunk-5QQVQ5ZU.js";import{K as Me,Z as H,aa as C,ba as F,da as Y,g as Q,ga as de,ja as i,k as y,ka as h,m as Te,p as S,s as w,y as X}from"./chunk-FDD2WAGF.js";import{e as Ce,f as Le}from"./chunk-OPEVGBLO.js";import{d as E}from"./chunk-5IBWDFPZ.js";import{a as se}from"./chunk-2YUVE5YA.js";import{i as oe,l as g}from"./chunk-NL5DRFJJ.js";import{h as ve}from"./chunk-YI3FAVTY.js";var B=(e,n,t=!1)=>({...e,path:n,level:t?e.level+1:e.level}),Ge=(e,n)=>({...B(e,e.path,n),depth:n?e.depth+1:e.depth});function N(e){return i("div",{class:m.fields,style:{"--msui-params-level":String(e.level)},children:e.children})}function V(e){return Object.keys(e).some(n=>!e[n].isHidden&&e[n].type!=="value")}function pe(e){return e&&g(e,n=>n.length>0)}function K(e,n){return n.label||se(e)}var ne=(e,n)=>`${e}-disabled-${n.replace(/\W/g,"_")}`;function fe(e,n,t){if(!n)return;let a=(e.getAttribute("aria-describedby")??"").split(/\s+/).filter(r=>r&&r!==n);t&&a.push(n),a.length?e.setAttribute("aria-describedby",a.join(" ")):e.removeAttribute("aria-describedby")}var te=e=>{let n=e.options.choiceWhen;return n&&(t=>n(e.path.slice(1),t))},ae=e=>e.form.choicesDisabled(e.path.slice(1));function Ve(e,n,t={}){let a=n.trim().toLowerCase().replace(/\s+/g," ");if(!a)return;let r=t.scope===void 0?a:E(t.scope,a),l=new Map,o=xe(e,r,t.values,"",l);return{query:r,rows:l,any:o}}var Ue=new WeakMap;function fn(e,n){let t=Ue.get(e);t||Ue.set(e,t=new Map);let a=t.get(n);return a||t.set(n,a=e.map(n)),a}function xe(e,n,t,a,r){let l=!1;for(let o of Object.keys(e)){let p=e[o];p.isHidden||p.type==="value"||t&&p.hideIf?.(t)||Ke(o,p,n,t?t[o]:void 0,!!t,`${a}/${o}`,r)&&(l=!0)}return l}function Ke(e,n,t,a,r,l,o){let p=n.type==="converted"?{...n.converted,label:n.converted.label??K(e,n)}:n,s=t&&E(p.description??"",E(K(e,p),t)),d=!s;if(p.type==="group")xe(p.params,s,r?a??{}:void 0,l,o)&&(d=!0);else if(p.type==="mapped"){s&&p.select.options.some(([c,u])=>!E(u,s)||!E(c,s))&&(d=!0);let b=r?a?.name!==void 0?[a.name]:[]:p.select.options.map(c=>c[0]);for(let c of b){let u=fn(p,c),f=`${l}:${c}`;(u.type==="group"?xe(u.params,s,r?a?.params??{}:void 0,f,o):Ke(c,u,s,a?.params,r,f,o))&&(d=!0)}}return o.set(l,d),d}function bn(e,n,t){return g([n,e.values],(a,r)=>Ve(e.params,a,{values:r,...t!==void 0?{scope:t}:{}}))}function gn(e,n){let t=0;for(let a of Object.values(e))a.isHidden||n&&a.hideIf?.(n)||t++;return t}function q(e,n){return e.gesture?{...n,gesture:e.gesture}:n}function ie(e,n){return q(e,{value:g(e.value,t=>t?.[n]),set:t=>e.set({...e.value.value,[n]:t})})}var T={bar:"msui-legend-bar",caption:"msui-legend-caption",dot:"msui-legend-dot",ends:"msui-legend-ends",fold:"msui-legend-fold",item:"msui-legend-item",label:"msui-legend-label",legend:"msui-legend-legend",line:"msui-legend-line",mark:"msui-legend-mark",none:"msui-legend-none",ramp:"msui-legend-ramp",slot:"msui-legend-slot",swatch:"msui-legend-swatch",title:"msui-legend-title",titleText:"msui-legend-titleText"};de("components/legend/legend.module.css",`@layer msui.components {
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
`);function hn(e){return`linear-gradient(to right, ${(e.stops.length>0?e.stops:[{t:0,color:"transparent"}]).map(a=>`${a.color} ${(Math.min(1,Math.max(0,a.t))*100).toFixed(1)}%`).join(", ")})`}function Se(e){let n=e.folded??new oe(!1),t=g(n,l=>!l),a=e.items??[],r=e.ramps??[];return h("div",{class:e.class?`${T.legend} ${e.class}`:T.legend,role:"group","aria-label":"Legend","data-folded":g(n,l=>l?"":void 0),children:[i(w,{when:e.title,children:l=>h("button",{type:"button",class:T.title,"aria-expanded":g(t,o=>String(o)),onClick:()=>n.set(!n.value),children:[i("span",{class:T.titleText,"data-tip-overflow":"",children:l}),i(L,{name:"chevron-right",class:T.fold})]})}),i(w,{when:t,children:()=>h(S,{children:[i(X,{each:a,children:l=>h("div",{class:T.item,children:[i("span",{class:T.slot,"aria-hidden":"true",children:i("span",{class:`${T.mark} ${T[l.glyph??"swatch"]}`,classList:{[T.none]:l.color===null},style:{"--msui-legend-color":l.color??void 0}})}),i("span",{class:T.label,children:l.label})]})}),i(X,{each:r,children:l=>h("div",{class:T.ramp,children:[l.caption?i("span",{class:T.caption,children:l.caption}):null,i("span",{class:T.bar,style:{background:hn(l)},role:"img","aria-label":`${l.lo} to ${l.hi}`}),h("span",{class:T.ends,children:[i("span",{children:l.lo}),i("span",{children:l.hi})]})]})})]})})]})}var U={description:"msui-params-help-description",help:"msui-params-help-help",table:"msui-params-help-table",text:"msui-params-help-text",toggle:"msui-params-help-toggle"};de("components/params/help.module.css",`@layer msui.components {
.msui-params-help-text {
  white-space: nowrap;
  min-width: 0;
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;

  &[data-help] {
    text-decoration: underline dotted color-mix(in oklab, currentColor, transparent 45%);
    text-underline-offset: 3px;
    cursor: help;
    text-decoration-thickness: 1px;
  }
}

.msui-params-help-toggle {
  --msui-icon-size: var(--msui-icon-sm);
  width: var(--msui-icon-slot);
  height: var(--msui-leading-sm);
  color: var(--msui-text-subtle);
  opacity: 0;
  border-radius: 50%;
  flex: none;
  justify-content: center;
  align-items: center;
  margin-inline-start: var(--msui-space-1);
  display: inline-flex;
  position: relative;

  &:after {
    content: "";
    width: max(var(--msui-row), var(--msui-touch-target, 0px));
    height: max(var(--msui-row), var(--msui-touch-target, 0px));
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  :where([data-field]:hover) &, &[aria-expanded="true"], &:focus-visible {
    opacity: 1;
  }

  &:hover, &[aria-expanded="true"] {
    color: var(--msui-text);
  }
}

.msui-params-help-help {
  grid-template-columns: subgrid;
  row-gap: var(--msui-space-2);
  margin-block: 0 var(--msui-space-1);
  margin-inline: calc(var(--msui-params-level, 0) * var(--msui-form-indent)) 0;
  padding: var(--msui-space-1) var(--msui-control-inset);
  border-radius: var(--msui-radius-md);
  background: color-mix(in oklab, var(--msui-control), transparent 40%);
  display: grid;
}

.msui-params-help-description {
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  margin: 0;

  & code {
    padding: 0 var(--msui-space-1);
    border-radius: var(--msui-radius-sm);
    background: var(--msui-control);
    font-family: var(--msui-font-mono);
    line-height: 1;
  }
}

.msui-params-help-help > * {
  grid-column: 1 / -1;
}

.msui-params-help-help > .msui-params-help-table {
  grid-template-columns: subgrid;
  gap: var(--msui-space-1) normal;
  display: grid;

  & > :nth-child(2n) {
    padding-inline-start: var(--msui-control-inset);
  }
}
}
`);function Je(e,n,t){let a=o=>o&&(o.description||o.legend||o.more)?o:void 0,r=(o,p)=>o?.description===p?.description&&o?.more===p?.more&&(o?.legend===p?.legend||JSON.stringify(o?.legend)===JSON.stringify(p?.legend));if(t)return g(t(n),a,r);if(e.help){let o=e.help;return g(n,p=>{try{return a(o(p))}catch{return}},r)}let l=a({description:e.description,legend:e.legend});return l?new oe(l):void 0}function _e(e,n,t,a){if(!n)return{head:i("span",{class:U.text,id:t,"data-tip-overflow":"",children:e}),block:null};let r=G(!1),l=g(n,s=>!!s),o=i("span",{class:U.text,id:t,"data-tip-overflow":"",onClick:s=>{l.value&&(s.stopPropagation(),r.set(!r.value))},children:e}),p=h(S,{children:[o,i(w,{when:l,children:()=>{let s=i("button",{type:"button",class:U.toggle,"aria-label":a(e),"data-tip":a(e),onClick:d=>{d.stopPropagation(),r.set(!r.value)},children:i(L,{name:"circle-help"})});return y([r],()=>F(s,"aria-expanded",String(r.value))),s}})]});return y([l],()=>F(o,"data-help",l.value)),{head:p,block:i(vn,{help:n,open:r})}}function vn(e){return i(w,{when:e.open,reveal:!0,children:()=>i(w,{when:e.help,children:n=>h("div",{class:U.help,children:[n.description?i("p",{class:U.description,children:yn(n.description)}):null,n.legend?i(wn,{legend:n.legend}):null,n.more?n.more():null]})})})}function yn(e){return e.split(/(`[^`]+`)/).map(n=>n.startsWith("`")&&n.endsWith("`")&&n.length>1?i("code",{children:n.slice(1,-1)}):n)}function wn(e){let{legend:n}=e;if(n.kind==="table-legend"){let t=n.table.map(([a,r])=>({label:a,color:W(r)}));return i(Se,{class:U.table,items:t})}return i(Se,{ramps:[Pn(n.minLabel,n.maxLabel,n.colors)]})}function Pn(e,n,t){let a=t.length;return{lo:e,hi:n,stops:t.map((r,l)=>Array.isArray(r)?{t:r[1],color:W(r[0])}:{t:a===1?0:l/(a-1),color:W(r)})}}function Qe(e){let{place:n,label:t}=e,a=n.path.slice(1);return i(w,{when:n.form.isChanged(a),children:()=>i("button",{type:"button",class:m.changedMark,"aria-label":n.labels.useDefaultOf(t),"data-tip":n.labels.useDefault,onClick:r=>{r.stopPropagation(),n.form.disabledBy(a).value||n.form.useDefault(a)}})})}function Ye(e){let{binding:n,labelId:t}=e,a=i("span",{class:m.swatch}),r=document.createTextNode("");return y([n.value],()=>{let l=n.value.value;Y(a,"background",W(l)),C(r,me(l))}),i($e,{head:e.head,label:e.label,labelledBy:`${t} ${t}-value`,field:h(S,{children:[a,i("span",{class:m.channels,id:`${t}-value`,children:r})]}),panel:()=>i(Ie,{value:n.value,onChange:l=>n.set(l)})})}function xn(e){let n=e.labels,{param:t,binding:a,labelId:r}=e,l=t.type==="file-list",o=u=>{u.length&&a.set(l?u.map(f=>ve.File(f)):ve.File(u[0]))},p=i("input",{type:"file",hidden:!0,multiple:l,accept:t.accept,onChange:u=>{o([...u.currentTarget.files??[]]),u.currentTarget.value=""}}),s=g(a.value,u=>(u?Array.isArray(u)?u:[u]:[]).map(f=>f.name)),d=document.createTextNode(""),b=i("span",{class:m.fileNames,id:r?`${r}-value`:void 0,children:d}),c=h("div",{class:m.file,children:[i("button",{type:"button",class:m.filePick,"aria-labelledby":r?`${r} ${r}-value`:void 0,onClick:()=>p.click(),children:b}),i(w,{when:g(s,u=>u.length>0),children:()=>i("button",{type:"button",class:m.fileClear,"aria-label":n.clearFile,"data-tip":n.clearFile,onClick:()=>a.set(null),children:i(L,{name:"x"})})}),p]});return Me(c,{onDrop:o}),y([s],()=>{let u=s.value;F(b,"data-empty",u.length===0),C(d,u.length===0?l?n.selectFiles:n.selectFile:n.files(u))}),c}function Ze(e,n,t,a,r,l){switch(e.type){case"boolean":return i(Fe,{binding:n,labelId:t});case"number":return i(Rn,{param:e,binding:n,labelId:t,unit:l});case"text":return i(Fn,{binding:n,labelId:t,placeholder:e.placeholder,multiline:e.multiline});case"file":case"file-list":return i(xn,{param:e,binding:n,labelId:t,labels:r});case"vec3":return i(Ne,{param:e,binding:n,label:a,labels:r});case"interval":return i(je,{param:e,binding:n,label:a,labels:r});case"url":return i(ze,{binding:n,labelId:t});default:return null}}function Sn(e){if(e==null)return"";if(Array.isArray(e))return`${e.length} ${e.length===1?"item":"items"}`;if(typeof e=="object")try{return JSON.stringify(e)}catch{return String(e)}return String(e)}function en(e){let n=document.createTextNode("");return y([e.binding.value],()=>C(n,Sn(e.binding.value.value))),h(S,{children:[i("span",{class:m.count,id:`${e.labelId}-value`,"data-tip-overflow":"",children:n}),e.open?i(j,{variant:"ghost",size:"sm","aria-label":e.labels.openWhereItLivesOf(e.label),onClick:e.open,children:e.labels.openWhereItLives}):null]})}function Fn(e){let{binding:n}=e,t=e.multiline?i("textarea",{class:m.textarea,rows:6,"aria-labelledby":e.labelId,placeholder:e.placeholder,onChange:a=>n.set(a.currentTarget.value)}):i("input",{class:m.input,"aria-labelledby":e.labelId,placeholder:e.placeholder,onChange:a=>n.set(a.currentTarget.value)});return y([n.value],()=>z(t,n.value.value)),t}function Fe(e){let{binding:n}=e,t=i("button",{type:"button",role:"switch",class:m.switch,"aria-labelledby":e.labelId,onClick:()=>n.set(!n.value.value),children:i("span",{class:m.knob})});return y([n.value],()=>F(t,"aria-checked",String(!!n.value.value))),t}var Xe=new Set(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"]);function Rn(e){let{param:n,binding:t,labelId:a,unit:r}=e,l=()=>r?i("span",{class:m.unit,"aria-hidden":"true",children:r}):null,o=v=>i(Pe,{class:v,"aria-labelledby":a,range:n,current:()=>t.value.value,commit:M=>t.set(M)});if(n.min===void 0||n.max===void 0){let v=o(`${m.input} ${m.numeric}`);return y([t.value],()=>z(v,Z(t.value.value,n.step))),r?h("div",{class:m.numberWithUnit,children:[v,l()]}):v}let p=n.min,s=n.max,d=n.step??(s-p)/100,b=Ee(v=>t.set(v),v=>Object.is(v,t.value.value)),c=t.gesture,u,f=v=>{u||(u=v,c?.begin())},P=()=>{if(!u)return;u=void 0,b.drop();let v=we(Number(x.value),n);Object.is(v,t.value.value)||t.set(v),c?.commit()},R=()=>{u&&(u=void 0,b.drop(),c?.cancel())};c&&Q(R);let x=i("input",{class:m.range,type:"range","aria-labelledby":a,min:String(p),max:String(s),step:String(d),onPointerDown:()=>f("pointer"),onPointerUp:P,onPointerCancel:R,onKeyDown:v=>{v.key==="Escape"?(u&&v.preventDefault(),R()):Xe.has(v.key)&&f("key")},onKeyUp:v=>{u==="key"&&Xe.has(v.key)&&P()},onBlur:P,onInput:v=>b(we(Number(v.currentTarget.value),n)),onChange:()=>{u==="pointer"&&P()}}),I=o(m.number);return y([t.value],()=>{let v=t.value.value;z(x,v),Y(x,"--msui-params-progress",`${100*(v-p)/(s-p||1)}%`),z(I,Z(v,n.step)),r&&F(x,"aria-valuetext",`${Z(v,n.step)} ${r}`)}),h("div",{class:m.slider,"data-unit":r?"":void 0,children:[x,I,l()]})}function le(e){let{options:n,binding:t,available:a}=e,r=G(!1),l=g(t.value,b=>String(n.findIndex(c=>c[0]===b))),o=n.map(([,b,c],u)=>[String(u),b,c]),p=document.createTextNode(""),{labelId:s}=e,d=i(ye,{size:"sm",open:r,"aria-label":s?void 0:e.label,label:s?i("span",{id:`${s}-value`,children:p}):p});return s&&F(d,"aria-labelledby",`${s} ${s}-value`),y([l],()=>C(p,o[Number(l.value)]?.[1]??"")),h(S,{children:[h($,{head:e.head,children:[d,e.after]}),i(w,{when:r,children:()=>i(Oe,{anchor:d,placement:"over",children:i(De,{options:a?o.filter((b,c)=>a(n[c])):o,disabled:e.disabled&&g(e.disabled,b=>kn(n,b)),value:l,onPick:b=>{r.set(!1),t.set(n[Number(b)][0])},onClose:()=>r.set(!1),floating:!0,"aria-label":e.label,...e.search?{search:e.search}:{}})})})]})}function kn(e,n){if(!n?.size)return;let t={};for(let a=0;a<e.length;a++){let r=n.get(e[a][0]);r!==void 0&&(t[a]=r)}return t}function nn(e){let n=e.labels,t=G(!1),a=document.createTextNode(""),r=i(ye,{size:"sm",open:t,"aria-label":n.presetsOf(e.label),label:a});return y([e.current],()=>{let l=e.current.value;C(a,l===void 0?n.custom:e.presets[l][1])}),h(S,{children:[i($,{head:i("span",{class:m.labelText,"data-tip-overflow":"",children:n.presets}),children:r}),i(He,{open:t,anchor:r,label:n.presetsOf(e.label),presets:()=>e.presets,current:e.current,onPick:e.onPick})]})}var Cn=[["mol-script","MolScript"],["pymol","PyMOL"],["vmd","VMD"],["jmol","Jmol"]];function tn(e){let{binding:n}=e,t=ie(n,"language"),a=ie(n,"expression"),r=H("msui-field"),l=i("textarea",{class:m.textarea,"aria-labelledby":r,rows:3,spellcheck:!1,onChange:o=>a.set(o.currentTarget.value)});return y([a.value],()=>z(l,a.value.value)),h(S,{children:[i(le,{label:e.label,labelId:e.labelId,head:e.head,options:Cn,binding:t}),i(N,{level:e.place.level+1,children:i($,{head:i("span",{class:m.labelText,id:r,"data-tip-overflow":"",children:"Expression"}),children:l})})]})}function Re(e){let n=i(j,{variant:"ghost",size:"sm",class:m.expand,title:e.label,icon:i(L,{name:"sliders-horizontal"}),onClick:e.onClick});return y([e.open],()=>F(n,"aria-expanded",String(e.open.value))),n}function J(e){let n=e.state,t=e.force?g([n,e.force],(o,p)=>o||p):n,a=e.meta,r=document.createTextNode(""),l=h("button",{type:"button",class:m.foldHeader,onClick:()=>n.set(!n.value),children:[i("span",{class:m.labelText,"data-tip-overflow":"",children:e.title}),i(L,{name:"chevron-right",class:m.chevron})]});return y(a?[t,a]:[t],()=>{F(l,"aria-expanded",String(t.value)),a&&C(r,a.value)}),h("div",{class:m.fold,children:[h("div",{class:m.row,children:[i("span",{class:m.label,children:l}),a||e.action?h("div",{class:m.control,children:[a?i("span",{class:m.meta,children:r}):null,e.action]}):null]}),i(w,{when:t,reveal:!0,children:()=>i(N,{level:e.level+1,children:e.children()})})]})}function an(e){let n=document.createTextNode(""),{meta:t}=e;return t&&y([t],()=>C(n,t.value)),i("div",{class:m.fold,children:h("div",{class:m.row,children:[i("span",{class:m.label,children:h("button",{type:"button",class:m.foldHeader,"aria-haspopup":"true","data-page-path":e.path,onClick:e.onOpen,children:[i("span",{class:m.labelText,"data-tip-overflow":"",children:e.title}),i(L,{name:"chevron-right",class:m.chevron})]})}),t||e.action?h("div",{class:m.control,children:[t?i("span",{class:m.meta,children:n}):null,e.action]}):null]})})}function ln(e){let{param:n,binding:t,place:a}=e,r=n.presets,l=g(t.value,s=>s??[]),o=(s,d)=>{let b=[...t.value.value??[]];b[s]=d,t.set(b)},p=document.createTextNode("");return y([l],()=>{let s=l.value.length;C(p,a.labels.items(s))}),h(S,{children:[h($,{head:e.head,children:[i("span",{class:m.count,children:p}),i(j,{variant:"ghost",size:"sm",title:a.labels.addTo(e.label),icon:i(L,{name:"plus"}),onClick:()=>t.set([...t.value.value??[],n.ctor()])}),r?i(ee,{label:e.label,labels:a.labels,presets:()=>r,current:g(t.value,s=>ue(r,s)),onPick:s=>t.set(s)}):null]}),i(N,{level:a.level+1,children:i(X,{each:g(l,s=>s.map((d,b)=>b)),children:s=>i(Mn,{param:n,binding:t,index:s,replace:o,level:a.level+1,labels:a.labels,options:a.options})})})]})}function rn(e){for(let[n,t]of Object.entries(e))if(t.type==="color")return n}var Ln=/^(0x|#)[0-9a-f]{6}$/i;function Tn(e,n){if(n===void 0)return{label:""};let t=e.getLabel(n),a=rn(e.element),r=a?n[a]:void 0;return typeof r!="number"?{label:t}:{label:Ln.test(t.trim())?me(r):t,color:r}}function Mn(e){let{param:n,binding:t,index:a}=e,r=G(!1),l=g(t.value,c=>c?.[a]),o=document.createTextNode(""),p=rn(n.element)?i("span",{class:m.swatch}):null,s=i(j,{variant:"ghost",size:"sm",class:m.itemAction,title:e.labels.edit,icon:i(L,{name:"sliders-horizontal"}),onClick:c=>{c.stopPropagation(),r.set(!r.value)}}),d=h("div",{class:m.item,children:[h("div",{class:m.itemRow,onClick:()=>r.set(!r.value),children:[p,i("span",{class:m.itemLabel,children:o}),s,i(j,{variant:"ghost",size:"sm",class:m.itemAction,title:e.labels.remove,icon:i(L,{name:"x"}),onClick:c=>{c.stopPropagation(),t.set((t.value.value??[]).filter((u,f)=>f!==a))}})]}),i(w,{when:r,reveal:!0,children:()=>{let c=l.value,u=new Ce(n.element,c,{onChange:f=>{c=f,e.replace(a,f)}});return Te(l,f=>{f===c||f===void 0||(c=f,u.load(f))}),i(N,{level:e.level+1,children:i(be,{form:u,level:e.level+1,labels:e.labels,options:{...e.options,formId:H("msui-form")}})})}})]}),b=g(l,c=>Tn(n,c),(c,u)=>c.label===u.label&&c.color===u.color);return y([b,r],()=>{C(o,b.value.label),p&&b.value.color!==void 0&&Y(p,"background",W(b.value.color)),F(d,"data-open",r.value),F(s,"aria-expanded",String(r.value))}),d}function on(e,n){try{return e(n)}catch(t){console.warn(`The editor of '${n.path}' failed; its generic control is drawn.`,t);return}}function ge(e,n,t=!0){let a=n.path.slice(1),r=n.form.disabledBy(a),l=n.options.formId,o,p,s,d;Q(()=>d?.disconnect());let b=()=>{let c=r.value,u=c&&ne(l,c.path);for(let f of e.querySelectorAll(`.${m.control} :is(button, input, textarea, select), .${m.changedMark}`))f.disabled=!!c,fe(f,s,!1),fe(f,u,!0);s=u};return y([r],()=>{let c=r.value,u=c&&c.path===a?c:void 0;u&&!o&&(p=document.createTextNode(""),o=i("div",{class:m.fieldNote,id:ne(l,a),children:p}),e.firstElementChild?.after(o)),o&&p&&(C(p,u?.reason??""),F(o,"hidden",!u)),F(e,"data-disabled",!!c),t&&(b(),c&&!d&&typeof MutationObserver<"u"?(d=new MutationObserver(b),d.observe(e,{childList:!0,subtree:!0})):!c&&d&&(d.disconnect(),d=void 0))}),e}function ke(e,n,t){let a=n.form.error(n.path.slice(1)),r,l,o,p=()=>{let s=a.value;for(let d of e.querySelectorAll(`[aria-labelledby~="${t}"]`))F(d,"aria-invalid",s?"true":void 0),fe(d,r?.id,!!s)};return Q(()=>o?.disconnect()),y([a],()=>{let s=a.value;s&&!r&&(l=document.createTextNode(""),r=i("div",{class:m.fieldError,id:`${t}-error`,children:l}),e.firstElementChild?.after(r)),!(!r||!l)&&(C(l,s??""),F(r,"hidden",!s),p(),s&&!o&&typeof MutationObserver<"u"?(o=new MutationObserver(p),o.observe(e,{childList:!0,subtree:!0})):!s&&o&&(o.disconnect(),o=void 0))}),e}function be(e){let{form:n}=e;return i(cn,{params:n.params,field:t=>({value:n.field(t),set:a=>n.set(t,a),gesture:n.gesture(t)}),visible:t=>n.params[t].hideIf?n.visible(t):void 0,filter:e.filter,place:{form:n,path:"",level:e.level,depth:0,search:e.search,labels:e.labels,options:e.options}})}function cn(e){let{params:n,filter:t,place:a}=e,{essentials:r,advanced:l}=Le(n),o=pe(t),p=new Map,s=f=>(p.has(f)||p.set(f,e.visible(f)),p.get(f)),d=a.search,b=(f,P)=>{if(!d&&P.some(x=>!s(x)))return f;let R=[];for(let x of P){let I=s(x);I&&R.push(I)}return d&&R.push(d),y(R,()=>{let x=d?.value;F(f,"hidden",!P.some(I=>s(I)?.value!==!1&&(!x||x.rows.get(`${a.path}/${I}`)===!0)))}),f},c=(f,P)=>i(he,{name:f,param:n[f],binding:e.field(f),visible:s(f),filter:t,place:B(P,`${a.path}/${f}`)}),u=(f,P,R)=>f.flatMap(x=>{if(!x.category)return x.names.map(v=>c(v,R));let I=B(R,R.path,!0);return[b(i("div",{class:m.fields,children:i(J,{title:x.category,state:a.form.fold(`${a.path}#${P}${x.category}`),force:o,level:R.level,children:()=>x.names.map(v=>c(v,I))})}),x.names)]});return!r.length||!l.length?i(S,{children:u(r.length?r:l,"",a)}):h(S,{children:[u(r,"",a),b(i("div",{class:m.fields,children:i(J,{title:a.labels.advanced,state:a.form.fold(`${a.path}#advanced`),force:o,level:a.level,children:()=>u(l,"advanced/",B(a,a.path,!0))})}),l.flatMap(f=>f.names))]})}function he(e){let{name:n,param:t,binding:a,filter:r,place:l,visible:o}=e;if(t.type==="value")return null;if(t.type==="converted"){let k=q(a,{value:g(a.value,O=>t.fromValue(O)),set:O=>a.set(t.toValue(O))}),A={...t.converted,label:t.converted.label??K(n,t)};return i(he,{name:n,param:A,binding:k,visible:o,filter:r,place:l})}let p=t.type==="select"?t.options:t.type==="conditioned"||t.type==="mapped"&&!dn(t)?t.select.options:void 0,s=te(l);if(p&&s&&!p.some(k=>s(k)))return null;let d=K(n,t),b=l.search,c=[];o&&c.push(o),b&&c.push(b);let u=(...k)=>{let A=i("div",{class:m.field,children:k});return c.length&&y(c,()=>{let O=b?.value;F(A,"hidden",!((o?.value??!0)&&(!O||O.rows.get(l.path)===!0)))}),A},f=(k,A)=>{let O=l.options.help?.(l.path.slice(1),t),{head:_,block:pn}=_e(k,Je(t,a.value,O),A,l.labels.about);return{head:l.options.changes?h(S,{children:[_,i(Qe,{place:l,label:k})]}):_,block:pn}},P=l.path.slice(1),x=l.options.editors?.find({type:t.type,...l.options.describe?.(P,t)});if(x){let k=H("msui-field"),{head:A,block:O}=f(d,k),_=on(x,{name:n,path:P,label:d,labelId:k,param:t,binding:a,labels:l.labels});if(_!=null)return ge(ke(u(i($,{head:A,children:_}),O),l,k),l)}let I=r&&g(r,k=>E(t.description??"",E(d,k)));if(t.type==="group")return ge(u(i(In,{label:d,param:t,binding:a,filter:I,force:pe(r),place:l})),l,!1);let v=H("msui-field"),{head:M,block:un}=f(d,v),D=k=>ge(ke(u(k,un),l,v),l);switch(t.type){case"mapped":return D(dn(t)?i(Dn,{label:d,labelId:v,head:M,param:t,binding:a,place:l}):i(On,{label:d,labelId:v,head:M,param:t,binding:a,filter:I,force:pe(r),place:l}));case"select":return D(i(le,{label:d,labelId:v,search:l.labels.search,head:M,options:t.options,available:te(l),disabled:ae(l),binding:a}));case"color":return D(i(Ye,{label:d,labelId:v,head:M,binding:a}));case"multi-select":return D(i(Be,{head:M,label:d,labelId:v,param:t,binding:a,labels:l.labels,disabled:ae(l)}));case"mat4":return D(i(Ae,{head:M,label:d,labelId:v,param:t,binding:a,labels:l.labels}));case"line-graph":return D(i(qe,{head:M,label:d,labelId:v,param:t,binding:a,labels:l.labels}));case"color-list":return D(i(We,{head:M,label:d,labelId:v,param:t,binding:a,labels:l.labels}));case"object-list":return D(i(ln,{head:M,label:d,param:t,binding:a,place:l}));case"conditioned":return D(i(En,{head:M,label:d,labelId:v,param:t,binding:a,place:l}));case"script":return D(i(tn,{head:M,label:d,labelId:v,binding:a,place:l}));default:return D(i($,{head:M,children:Ze(t,a,v,d,l.labels,l.options.units?.[n])??i(en,{label:d,labelId:v,binding:a,open:l.options.elsewhere?.(l.path.slice(1),t),labels:l.labels})}))}}function In(e){let{param:n,binding:t,filter:a,place:r}=e;if(!V(n.params))return null;let l=n.presets,o=(f,P)=>i(re,{params:f,binding:t,filter:a,place:Ge(r,P)}),p=r.form.fold(`${r.path}#open`,!!n.isExpanded),s=f=>t.set({...t.value.value??{},...f}),d=l?g(t.value,f=>ue(l,f,!0)):void 0;if(n.isFlat)return h(S,{children:[l&&d?i(nn,{label:e.label,presets:l,current:d,onPick:s,labels:r.labels}):null,o(n.params,!1)]});let b=r.options.changes?g(r.form.changedCount(r.path.slice(1)),f=>f?r.labels.changed(f):""):void 0,c=l&&d?g(d,f=>f===void 0?r.labels.custom:l[f][1]):void 0;if(r.depth>=2){let f=r.path.slice(1);return i(an,{title:e.label,path:f,onOpen:()=>r.form.openPage(f),meta:sn(c,b),action:l&&d?i(ee,{label:e.label,labels:r.labels,presets:()=>l,current:d,onPick:s}):void 0})}let u=typeof n.pivot=="string"&&n.params[n.pivot]?n.pivot:void 0;if(u&&(!l||!d)){let{[u]:f,...P}=n.params;return h(S,{children:[o({[u]:f},!1),V(P)?i(J,{title:e.label,state:p,force:e.force,level:r.level,meta:b,children:()=>o(P,!0)}):null]})}return!l||!d?i(J,{title:e.label,state:p,force:e.force,level:r.level,meta:b,children:()=>o(n.params,!0)}):i(J,{title:e.label,state:p,force:e.force,level:r.level,meta:sn(c,b),action:i(ee,{label:e.label,labels:r.labels,presets:()=>l,current:d,onPick:f=>{s(f),p.set(!0)}}),children:()=>o(n.params,!0)})}function sn(e,n){return!e||!n?e??n:g([e,n],(t,a)=>a?`${t} \xB7 ${a}`:t)}function dn(e){let n=e.select.options.map(t=>t[0]).sort();return n.length===2&&n[0]==="off"&&n[1]==="on"}function Dn(e){let{param:n,binding:t,place:a}=e,r=g(t.value,b=>b?.name==="on"),l=a.form.fold(`${a.path}#params`),o=q(t,{value:r,set:b=>{t.set({name:b?"on":"off",params:n.map(b?"on":"off").defaultValue}),b||l.set(!1)}}),p=n.map("on"),s=p.type==="group"&&V(p.params),d=q(t,{value:g(t.value,b=>b?.params),set:b=>t.set({name:"on",params:b})});return h(S,{children:[h($,{head:e.head,children:[i(Fe,{binding:o,labelId:e.labelId}),s?i(w,{when:r,children:()=>i(Re,{open:l,label:a.labels.settingsOf(e.label),onClick:()=>l.set(!l.value)})}):null]}),s?i(w,{when:g([r,l],(b,c)=>b&&c),reveal:!0,children:()=>i(re,{params:p.params,binding:d,place:B(a,`${a.path}:on`,!0)})}):null]})}function On(e){let{param:n,binding:t,place:a}=e,r=g(t.value,c=>c?.name),l=q(t,{value:r,set:c=>t.set({name:c,params:n.map(c).defaultValue})}),p=g(r,c=>{if(c===void 0)return!1;let u=n.map(c);return u.type==="group"&&!u.isFlat&&V(u.params)}),s=a.form.fold(`${a.path}#params`),d=e.force?g([s,e.force],(c,u)=>c||u):s,b=i(w,{when:p,children:()=>i(Re,{open:d,label:a.labels.settingsOf(e.label),onClick:()=>s.set(!s.value)})});return h(S,{children:[i(le,{label:e.label,labelId:e.labelId,search:a.labels.search,head:e.head,options:n.select.options,available:te(a),disabled:ae(a),binding:l,after:b}),i(w,{when:r,children:c=>{let u=n.map(c),f=q(t,{value:g(t.value,R=>R?.params),set:R=>t.set({name:c,params:R})}),P=`${a.path}:${c}`;return u.type==="group"?u.isFlat?i(re,{params:u.params,binding:f,filter:e.filter,place:B(a,P)}):V(u.params)?i(w,{when:d,reveal:!0,children:()=>i(re,{params:u.params,binding:f,filter:e.filter,place:B(a,P,!0)})}):null:i(N,{level:a.level+1,children:i(he,{name:c,param:u,binding:f,filter:e.filter,place:B(a,P,!0)})})}})]})}function re(e){let{params:n,binding:t}=e;return i(N,{level:e.place.level,children:i(cn,{params:n,field:a=>ie(t,a),visible:a=>{let r=n[a].hideIf;if(r)return g(t.value,l=>!r(l??{}))},filter:e.filter,place:e.place})})}function En(e){let{param:n,binding:t,place:a}=e,r=g(t.value,o=>String(n.conditionForValue(o))),l=q(t,{value:r,set:o=>t.set(n.conditionedValue(t.value.value,o))});return h(S,{children:[i(le,{label:e.label,labelId:e.labelId,search:a.labels.search,head:e.head,options:n.select.options,available:te(a),disabled:ae(a),binding:l}),i(w,{when:r,children:o=>i(N,{level:a.level+1,children:i(he,{name:o,param:n.conditionParams[o],binding:t,place:B(a,`${a.path}:${o}`,!0)})})})]})}function mn(e){let{path:n,place:t}=e,{form:a}=t,r=a.param(n);if(r?.type!=="group")return queueMicrotask(()=>a.back()),null;let l=a.pages.value,o=l.length>1?a.param(l[l.length-2]):void 0,p=(d,b)=>b?.label||se(d.split(/[/:]/).pop()??d),s={value:a.valueOf(n),set:d=>a.setAt(n,d),gesture:a.gesture(n)};return h("div",{class:m.page,children:[i("div",{class:m.row,children:i("span",{class:m.label,children:h("button",{type:"button",class:m.foldHeader,ref:d=>queueMicrotask(()=>d.focus()),onClick:d=>{let b=d.currentTarget.closest(`.${m.form}`);a.back(),queueMicrotask(()=>b?.querySelector(`[data-page-path="${n}"]`)?.focus())},children:[i(L,{name:"chevron-left",class:m.chevron}),i("span",{class:m.labelText,"data-tip-overflow":"",children:o?t.labels.backTo(p(l[l.length-2],o)):t.labels.back})]})})}),i("div",{class:m.pageTitle,role:"heading","aria-level":"3",children:p(n,r)}),i(re,{params:r.params,binding:s,place:{...t,path:`/${n}`,level:0,depth:0}})]})}function Ua(e){return i("div",{class:m.group,children:e.children})}function Va(e){let n=Object.fromEntries(Object.entries(e.data??{}).map(([t,a])=>[`data-${t}`,a]));return i("section",{class:m.part,"aria-label":e.label,hidden:e.hidden,...n,children:e.children})}function Ka(e){let n=e.labels?{...ce,...e.labels}:ce,t={units:e.units,editors:e.editors,describe:e.describe,elsewhere:e.elsewhere,changes:e.changes,choiceWhen:e.choiceWhen,help:e.help,formId:H("msui-form")},a=e.search,r=a&&g(a,l=>l?.query??"");return h("div",{class:m.form,children:[i(Hn,{form:e.form,formId:t.formId}),i(w,{when:g(e.form.pages,l=>l.length===0),children:()=>i(be,{form:e.form,filter:r,search:a,level:0,labels:n,options:t})}),i(w,{when:g(e.form.pages,l=>l.at(-1)),children:l=>i(mn,{path:l,place:{form:e.form,path:"",level:0,depth:0,labels:n,options:t,search:a}})})]})}function Hn(e){let n=g(e.form.disabledBy(""),t=>t?.reason);return i(w,{when:n,children:t=>i("div",{class:m.formNote,id:ne(e.formId,""),children:t})})}export{Se as a,Ve as b,bn as c,gn as d,Ua as e,Va as f,Ka as g};
