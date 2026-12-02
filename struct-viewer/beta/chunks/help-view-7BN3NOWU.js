import{a as X}from"./chunk-B534VU27.js";import"./chunk-OAGFXDJS.js";import{b as W}from"./chunk-KC5WBJF7.js";import{a as N}from"./chunk-2OPB23GX.js";import{e as _,g as Z,h as J,i as Q,p as $}from"./chunk-LPUI5TJD.js";import"./chunk-BTGZXB74.js";import"./chunk-ULCMDF2G.js";import{a as k}from"./chunk-UIOKEQEI.js";import"./chunk-GDGXUTAL.js";import"./chunk-TY5RA73X.js";import"./chunk-PXO3NYMB.js";import{b as U}from"./chunk-5QQVQ5ZU.js";import{$ as F,F as V,g as O,ga as q,ja as o,k as z,ka as h,p as j,s as b,y as T}from"./chunk-FDD2WAGF.js";import"./chunk-WGQMR6XE.js";import"./chunk-ULMHBMOK.js";import{a as L,b as C,c as v,f as S,k as G}from"./chunk-OSPMCVET.js";import{e as E}from"./chunk-5IBWDFPZ.js";import"./chunk-CJHWMWLJ.js";import{b as D}from"./chunk-MSIBVCNX.js";import{i as R,l as u}from"./chunk-NL5DRFJJ.js";import"./chunk-KJQ3B2YU.js";import"./chunk-GDKFO5AO.js";import"./chunk-VC46IEJQ.js";var p={action:"msui-commands-help-view-action",area:"msui-commands-help-view-area",areaTitle:"msui-commands-help-view-areaTitle",conflict:"msui-commands-help-view-conflict",conflicts:"msui-commands-help-view-conflicts",edit:"msui-commands-help-view-edit",editBar:"msui-commands-help-view-editBar",group:"msui-commands-help-view-group",headingRow:"msui-commands-help-view-headingRow",help:"msui-commands-help-view-help",input:"msui-commands-help-view-input",key:"msui-commands-help-view-key",keys:"msui-commands-help-view-keys",list:"msui-commands-help-view-list",or:"msui-commands-help-view-or",recorder:"msui-commands-help-view-recorder",row:"msui-commands-help-view-row",srOnly:"msui-commands-help-view-srOnly",table:"msui-commands-help-view-table"};q("commands/help-view.module.css",`@layer msui.components {
.msui-commands-help-view-help {
  min-width: 0;
}

.msui-commands-help-view-group {
  gap: var(--msui-space-1);
  min-width: 0;
  display: grid;
}

.msui-commands-help-view-list {
  margin: 0;
  display: grid;
}

.msui-commands-help-view-row {
  height: auto;
  min-height: var(--msui-row);
  column-gap: var(--msui-space-3);

  &:hover {
    background: var(--msui-control-hover);
  }
}

.msui-commands-help-view-action {
  min-width: 0;
}

.msui-commands-help-view-input {
  justify-content: flex-end;
  align-items: center;
  gap: var(--msui-space-1) var(--msui-space-2);
  flex-wrap: wrap;
  margin: 0;
  display: flex;
}

.msui-commands-help-view-keys {
  gap: var(--msui-space-1);
  font: inherit;
  display: inline-flex;
}

.msui-commands-help-view-key {
  min-width: var(--msui-icon);
  padding: 0 var(--msui-space-1);
  border-radius: var(--msui-radius-sm);
  background: var(--msui-control);
  color: var(--msui-text);
  font: inherit;
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  text-align: center;
  white-space: nowrap;
}

.msui-commands-help-view-or {
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
}

.msui-commands-help-view-conflicts {
  --msui-icon-size: var(--msui-icon-sm);
  align-items: flex-start;
  gap: var(--msui-space-2);
  padding: var(--msui-space-2) var(--msui-inner);
  border-radius: var(--msui-radius-md);
  background: color-mix(in oklab, var(--msui-warning), transparent 85%);
  color: var(--msui-text);
  display: flex;

  & > svg {
    margin-top: var(--msui-space-1);
    color: var(--msui-warning);
    flex: none;
  }
}

.msui-commands-help-view-conflict {
  margin: 0;
}

.msui-commands-help-view-headingRow {
  justify-content: space-between;
  align-items: flex-end;
  gap: var(--msui-space-2);
  padding-inline-end: var(--msui-inner);
  display: flex;
}

.msui-commands-help-view-edit {
  gap: var(--msui-space-1);
  display: inline-flex;
}

.msui-commands-help-view-recorder {
  padding: 0 var(--msui-space-2);
  border-radius: var(--msui-radius-sm);
  outline: 1px solid var(--msui-accent);
  color: var(--msui-accent);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  white-space: nowrap;
}

.msui-commands-help-view-editBar {
  justify-content: space-between;
  align-items: center;
  gap: var(--msui-space-2);
  padding: var(--msui-space-1) var(--msui-inner) 0;
  display: flex;
}

.msui-commands-help-view-area {
  min-width: 0;
  display: grid;
}

.msui-commands-help-view-areaTitle {
  padding: var(--msui-space-1) var(--msui-inner) 0;
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-xs);
  overflow-wrap: anywhere;
  margin: 0;
}

.msui-commands-help-view-table {
  table-layout: fixed;
  border-collapse: collapse;
  width: 100%;
  font-size: var(--msui-text-sm);

  & th, & td {
    padding: var(--msui-space-1) var(--msui-space-2);
    text-align: start;
    vertical-align: top;
    overflow-wrap: anywhere;
    font-weight: normal;
  }

  & th:first-child {
    padding-inline-start: var(--msui-inner);
  }

  & td:last-child, & th:last-child {
    padding-inline-end: var(--msui-inner);
  }

  & thead th {
    color: var(--msui-text-muted);
    font-size: var(--msui-text-xs);
  }

  & .msui-commands-help-view-keys {
    max-width: 100%;
  }

  & .msui-commands-help-view-key {
    flex: none;
  }

  & .msui-commands-help-view-key:last-child {
    white-space: normal;
    flex: 0 auto;
    min-width: 0;
  }
}

.msui-commands-help-view-srOnly {
  clip-path: inset(50%);
  white-space: nowrap;
  width: 1px;
  height: 1px;
  position: absolute;
  overflow: hidden;
}
}
`);var ue={conflicts:"Shortcut conflicts",conflict:(t,e)=>` is used by ${t.join(" and ")}${e?` (in ${e})`:""}: ${t[0]} runs, as only the first that can run takes it.`,shadow:(t,e,n)=>` runs ${t} ${e}, ${n.join(" and ")} elsewhere.`,scope:t=>t==="global"?void 0:t==="canvas"?"on the canvas":`in ${t.replace(/^panel:/,"")}`,input:"Input",noMatch:"No key or command matches.",clearSearch:"Clear the search",everywhere:"Everywhere",commands:"Commands",changeKeys:"Change keys",giveKey:"Give a key to a command",giveKeyPlaceholder:"Give a key to\u2026",resetAll:"Reset all",noKey:"no key",or:"or",change:"Change",changeTip:t=>`Change the key of ${t}`,add:"Add",addTip:t=>`Add another key to ${t}`,clear:"Clear",clearTip:t=>`Remove the key of ${t}`,reset:"Reset",resetTip:t=>`Back to the default key of ${t}`,recorder:t=>`Press the new keys for ${t}; Escape cancels`,recorderText:"Press keys\u2026",closeAction:"Close a menu, a card or a dialog",nextControl:"Next control"},pe=t=>[{action:t.closeAction,input:["Esc"]},{action:t.nextControl,input:["Tab"],or:["Shift","Tab"]}],ye=t=>`${t.action} ${t.input.join(" ")} ${(t.or??[]).join(" ")}`;function Y(t,e){if(t.matches(e.title))return e;let n=e.bindings.filter(i=>t.matches(ye(i)));return n.length?{title:e.title,bindings:n}:void 0}function he(t,e){if(t.matches(e.title))return e;let n=e.rows.filter(i=>t.matches(`${i.input.join(" ")} ${i.actions.map((s,d)=>s?`${e.modes[d]} ${s}`:"").join(" ")}`));return n.length?{...e,rows:n}:void 0}var ee=t=>t===void 0||Array.isArray(t)?void 0:t;function te(t){let e={...ue,...t.labels},n=t.keys,i=u([n.conflicts,n.shadows],(r,g)=>r.length||g.length?{conflicts:r,shadows:g}:void 0),s=new D(n.recording),d=u([n.recording,n.keyless],(r,g)=>r&&g.some(x=>x.id===r)?r:""),c=ee(t.tables),a=ee(t.bindings),l=u([n.query,...c?[c]:[]],()=>(c?.value??t.tables??[]).map(r=>he(n,r)).filter(r=>!!r)),m=u([n.query,...a?[a]:[]],()=>(a?.value??t.bindings??[]).map(r=>Y(n,r)).filter(r=>!!r)),y=u(n.query,()=>Y(n,{title:e.everywhere,bindings:t.global??pe(e)})),f=t.introMatches??u(n.query,r=>!r.trim()),w=u(n.query,r=>r.trim().length>0),B=u([n.areas,w,n.editing],(r,g,x)=>r.length>0||!g||x),K=u([w,n.areas,l,m,y,f],(r,g,x,de,ce,me)=>r&&!g.length&&!x.length&&!de.length&&!ce&&!me);return h(Z,{class:p.help,children:[o(b,{when:i,children:r=>h("section",{class:p.conflicts,"aria-label":e.conflicts,children:[o(U,{name:"triangle-alert"}),h("div",{children:[r.conflicts.map(g=>h("p",{class:p.conflict,children:[o(I,{input:C(g.chord)}),e.conflict(g.commands.map(x=>x.title),g.scope==="global"?void 0:g.scope)]})),r.shadows.map(g=>h("p",{class:`${p.conflict} ${p.or}`,"data-help-shadow":"",children:[o(I,{input:C(g.chord)}),e.shadow(g.runs.title,e.scope(g.scope)??g.scope,g.shadowed.map(x=>x.title))]}))]})]})}),o(b,{when:u(K,r=>r?!0:void 0),children:()=>o(Q,{action:o(k,{size:"sm",onClick:()=>n.query.set(""),children:e.clearSearch}),children:e.noMatch})}),t.intro?o("div",{hidden:u(f,r=>!r),children:t.intro()}):null,o(T,{each:l,by:r=>r,children:r=>o(be,{table:r,input:e.input})}),o(T,{each:m,by:r=>r,children:r=>o(ne,{title:r.title,bindings:r.bindings,or:e.or})}),o(b,{when:y,children:r=>o(ne,{title:r.title,bindings:r.bindings,or:e.or})}),h("section",{class:p.group,"aria-label":e.commands,hidden:u(B,r=>!r),children:[h("div",{class:p.headingRow,children:[o($,{children:e.commands}),o(k,{size:"xs",variant:"ghost",pressed:n.editing,onClick:()=>n.setEditing(!n.editing.value),children:e.changeKeys})]}),o(T,{each:n.areas,by:r=>r.id,children:r=>o(ge,{model:n,area:r,recording:s,labels:e})}),o(b,{when:u(n.editing,r=>r?!0:void 0),children:()=>h("div",{class:p.editBar,children:[o(b,{when:u(n.keyless,r=>r.length?r:void 0),children:r=>o(W,{size:"sm","aria-label":e.giveKey,options:[["",e.giveKeyPlaceholder],...r.map(g=>[g.id,g.title])],value:d,onChange:g=>g&&n.record(g)})}),o(k,{size:"xs",variant:"ghost",onClick:()=>{n.resetAll()},children:e.resetAll})]})}),o("span",{class:p.srOnly,role:"status","aria-live":"polite",children:n.said})]})]})}function ge(t){let{area:e,labels:n}=t,i=n.scope(e.scope);return h("div",{class:p.area,"data-help-area":e.id,children:[h("p",{class:p.areaTitle,children:[e.title,i?o("span",{class:p.or,children:` \xB7 ${i}`}):null]}),o("dl",{class:p.list,children:e.commands.map(s=>o(fe,{model:t.model,command:s,recording:t.recording.key(s.id),labels:n}))})]})}function fe(t){let{model:e,command:n,labels:i}=t,s=e.manager.keymap,d=u([s.layers,e.remapped],(a,l)=>({chords:e.manager.shortcuts(n),remapped:l.has(n.id)})),c=u(d,a=>a.chords.length?a.chords:void 0);return h("div",{class:`msui-row msui-row-plain ${p.row}`,"data-help-command":n.id,children:[o("dt",{class:p.action,children:n.title}),h("dd",{class:p.input,children:[o(b,{when:u(t.recording,a=>a?!0:void 0),fallback:()=>o(b,{when:c,fallback:()=>o("span",{class:p.or,children:i.noKey}),children:a=>o(we,{chords:a,or:i.or})}),children:()=>o(ve,{model:e,command:n,labels:i})}),o(b,{when:u(e.editing,a=>a?!0:void 0),children:()=>h("span",{class:p.edit,children:[o(k,{size:"xs",variant:"ghost",title:i.changeTip(n.title),onClick:()=>e.record(n.id),children:i.change}),o(b,{when:u(d,a=>a.chords.length?!0:void 0),children:()=>h(j,{children:[o(k,{size:"xs",variant:"ghost",title:i.addTip(n.title),onClick:()=>e.record(n.id,"add"),children:i.add}),o(k,{size:"xs",variant:"ghost",title:i.clearTip(n.title),onClick:()=>{e.clear(n.id)},children:i.clear})]})}),o(b,{when:u(d,a=>a.remapped?!0:void 0),children:()=>o(k,{size:"xs",variant:"ghost",title:i.resetTip(n.title),onClick:()=>{e.reset(n.id)},children:i.reset})})]})})]})]})}function we(t){return o(j,{children:t.chords.map((e,n)=>h(j,{children:[n>0?o("span",{class:p.or,children:t.or}):null,o(I,{input:C(e)})]}))})}function ve(t){let{model:e,command:n,labels:i}=t,s=o("span",{class:p.recorder,tabIndex:0,role:"button","aria-label":i.recorder(n.title),onBlur:()=>e.cancel(),onKeyDown:d=>{if(d.key==="Tab")return;if(d.preventDefault(),d.stopPropagation(),d.key==="Escape")return e.cancel();let c=G(d);c&&e.recorded(c,n.id)},children:i.recorderText});return V(()=>s.isConnected&&s.focus(),0),s}function ne(t){return h("section",{class:p.group,"aria-label":t.title,children:[o($,{children:t.title}),o("dl",{class:p.list,children:t.bindings.map(e=>h("div",{class:`msui-row msui-row-plain ${p.row}`,children:[o("dt",{class:p.action,children:e.action}),h("dd",{class:p.input,children:[o(I,{input:e.input}),e.or?h(j,{children:[o("span",{class:p.or,children:t.or}),o(I,{input:e.or})]}):null]})]}))})]})}function be(t){let e=t.table;return h("section",{class:p.group,"aria-label":e.title,children:[o($,{children:e.title}),h("table",{class:p.table,children:[o("thead",{children:h("tr",{children:[o("th",{scope:"col",children:t.input}),e.modes.map(n=>o("th",{scope:"col",children:n}))]})}),o("tbody",{children:e.rows.map(n=>h("tr",{children:[o("th",{scope:"row",children:o(I,{input:n.input})}),n.actions.map(i=>o("td",{class:i?void 0:p.or,children:i??"\u2013"}))]}))})]})]})}function I(t){return o("kbd",{class:p.keys,children:t.input.map(e=>o("kbd",{class:p.key,children:e}))})}var se="core.behavior.keys";function oe(t){let e={};for(let[n,i]of Object.entries(t))e[n]=i?.length===1?i[0]:i;return{id:se,params:{table:e}}}var ie={};function ae(t){return t?.ids.includes("behaviors")?u(t.group("behaviors"),e=>{let n=e[se]?.params?.table;return n&&typeof n=="object"&&!Array.isArray(n)?n:ie}):new R(ie).asReadonly}var ke={recorded:(t,e,n)=>`${t}: ${e}${n.length?`, also used by ${n.join(" and ")}`:""}.`,cleared:t=>`${t}: no key.`,reset:(t,e)=>`${t}: ${e??"no key"} again.`,resetAll:"Every key is back to its default.",reserved:t=>`${t} is the browser\u2019s: pick another key.`};function xe(t){return{remapped:u(t.layers,e=>new Set(Object.keys(e.user))),remap:(e,n)=>t.remap(e,n===null?null:n.length===1?n[0]:n),reset:e=>t.reset(e),resetAll:()=>t.resetAll()}}var Ce=["mod+w","mod+t","mod+n","mod+q","mod+r","mod+l","mod+shift+w","mod+shift+t","mod+shift+n"];function Se(t,e){let n=t.alias===void 0?"":typeof t.alias=="string"?t.alias:t.alias.join(" "),i=e.flatMap(s=>[v(s,!0),C(s,!0).join(" "),v(s,!1)]);return`${t.title} ${n} ${t.category} ${i.join(" ")}`}var M=class{constructor(e,n={}){this.#l=new R(!1);this.#n=new R(void 0);this.#o=new R("");this.query=new R("");this.#e=e,this.#t={...ke,...n.labels};let i=e.keymap,s=n.edits??xe(i);this.#i=s,this.#a=new Set(n.reserved??Ce),this.#r=n.reachable??{},this.recording=u(this.#n,d=>d?.id),this.recordMode=u(this.#n,d=>d?.mode),this.listed=u([e.commands,i.layers,s.remapped,this.recording],(d,c,a,l)=>d.filter(m=>e.shortcuts(m).length>0||a.has(m.id)||m.id===l)),this.areas=u([this.listed,this.query,this.recording],(d,c,a)=>{let l=new Map;for(let m of d){if(m.id!==a&&!E(Se(m,e.shortcuts(m)),c))continue;let y=s.scopeOf?.(m.id)??(m.scope&&m.scope!=="global"?m.scope:"global"),f=`${m.category} ${y}`,w=l.get(f);w?w.commands.push(m):l.set(f,{id:f,title:m.category,scope:y,commands:[m]})}return[...l.values()]}),this.conflicts=s.conflicts?s.conflicts:u([e.commands,i.layers],d=>i.conflicts(d),Ke),this.shadows=s.shadows?s.shadows:u([e.commands,i.layers],d=>i.shadows(d)),this.keyless=u([e.commands,i.layers],d=>d.filter(c=>e.shortcuts(c).length===0).sort((c,a)=>c.title.localeCompare(a.title)))}#e;#t;#i;#a;#r;#l;#n;#o;get manager(){return this.#e}get editing(){return this.#l.asReadonly}get remapped(){return this.#i.remapped}get said(){return this.#o.asReadonly}matches(e){return E(e,this.query.value)}setEditing(e){this.#l.set(e),this.#n.set(void 0)}record(e,n="change"){this.#e.get(e)&&this.#n.set({id:e,mode:n})}cancel(){this.#n.set(void 0)}recorded(e,n=this.#n.value?.id){let i=this.#n.value?.id===n?this.#n.value?.mode??"change":"change",s=n?this.#e.get(n):void 0;if(s&&this.#a.has(S(e))){this.#s(this.#t.reserved(v(e)));return}if(this.#n.set(void 0),!s)return;let d=S(e),c=i==="add"?[...this.#e.shortcuts(s).filter(a=>S(a)!==d),e]:[e];return H(this.#i.remap(s.id,c),()=>{let a=this.#e.keymap.sharing(s.id,e,this.#e.commands.value);this.#s(this.#t.recorded(s.title,this.#e.shortcuts(s).map(l=>v(l)).join(", ")||v(e),a.map(l=>l.title))+this.#d(a.map(l=>l.id)))})}#d(e){let n=e.map(i=>this.#r[i]).filter(i=>!!i);return n.length?` ${n.join(" ")}`:""}clear(e){let n=this.#e.get(e);if(n)return H(this.#i.remap(e,null),()=>this.#s(this.#t.cleared(n.title)+this.#d([e])))}reset(e){let n=this.#e.get(e);if(n)return H(this.#i.reset(e),()=>{let i=this.#e.shortcuts(n);this.#s(this.#t.reset(n.title,i.length?i.map(s=>v(s)).join(", "):void 0))})}resetAll(){return H(this.#i.resetAll(),()=>this.#s(this.#t.resetAll))}#s(e){this.#o.set(e===this.#o.value?`${e}\xA0`:e)}};function H(t,e){if(t&&typeof t.then=="function")return t.then(e);e()}function Ke(t,e){return t.length===e.length&&t.every((n,i)=>n.scope===e[i].scope&&S(n.chord)===S(e[i].chord)&&n.commands.length===e[i].commands.length&&n.commands.every((s,d)=>s===e[i].commands[d]))}var Re=[{id:"load",title:"Load",text:"Open a structure from Home, or drop a file on the canvas.",alias:"open file pdb mmcif download fetch",action:{label:"Home",command:"view.open",args:{view:"core.tab.home"}}},{id:"select",title:"Select",text:"Turn on Select mode, then click: a click adds, a click on what is selected removes it, Shift+click adds a range.",alias:"pick",action:{label:"Select mode",command:"selection.set-mode",args:{mode:"select"}}},{id:"focus",title:"Focus",text:"Double-click what to look at: it and its surroundings show; in Interact mode a click focuses too.",alias:"zoom center surroundings"},{id:"color",title:"Color",text:"Select, then Color in the selection bar; a representation\u2019s theme is in Scene.",alias:"coloring colour theme",action:{label:"Scene",command:"view.open",args:{view:"core.tab.scene"}}},{id:"show-as",title:"Show as",text:"Select, then Show as in the selection bar (cartoon, sticks, surface); presets are in Home.",alias:"representation style preset hide"},{id:"image",title:"Image",text:"Export an image of the canvas at the size you choose.",alias:"screenshot picture png resolution",keys:["view.export"],action:{label:"Export image",command:"view.export",args:{section:"image"}}},{id:"commands",title:"Commands",text:"Everything here is a command: search them all.",alias:"palette menu search",keys:["view.open-commands"],action:{label:"Search commands",command:"view.open-commands"}},{id:"undo",title:"Undo",text:"Undo and redo your changes.",alias:"redo history",keys:["history.undo","history.redo"],action:{label:"Undo",command:"history.undo"}}],A=[["interact","Interact"],["select","Select"]],le={click:"Click","click-link":"Click a link",dblclick:"Double click","click-empty":"Click on nothing","dblclick-empty":"Double click on nothing",drag:"Drag"},re=Object.keys(le);function Be(t,e){let n=e(t);if(!n)return;let i=/^([^.+@]+)\.([a-z-]+)((?:\+[a-z]+)*)(?:@([a-z]+))?$/.exec(n);if(!(!i||i[1]!=="canvas"&&i[1]!=="*"))return{surface:i[1],gesture:i[2],mods:i[3].split("+").filter(Boolean),mode:i[4]}}function Te(t,e,n){let i={key:le[t]??t,...e.includes("mod")?{mod:!0}:{},...e.includes("alt")?{alt:!0}:{},...e.includes("shift")?{shift:!0}:{}};return C(i,n)}function $e(t,e,n,i=L()){let s=new Map;for(let a of t){let l=new Map;for(let m of a.lines){let y=Be(m.trigger,n);if(!y)continue;let f=`${y.gesture}+${y.mods.join("+")}`;s.has(f)||s.set(f,{gesture:y.gesture,mods:y.mods,cells:A.map(()=>[])});let w=(y.surface==="canvas"?0:2)+(y.mode?0:1);for(let[B]of A){if(y.mode&&y.mode!==B)continue;let K=`${f}@${B}`,r=l.get(K);(!r||w<r.rank)&&l.set(K,{rank:w,label:m.label})}}for(let[m,{label:y}]of l){let[f,w]=m.split("@"),B=A.findIndex(([g])=>g===w),K=s.get(f).cells[B],r=e(y);K.includes(r)||K.push(r)}}let d=a=>{let l=re.indexOf(a);return l<0?re.length:l},c=[...s.values()].sort((a,l)=>d(a.gesture)-d(l.gesture)||a.mods.length-l.mods.length||a.mods.join().localeCompare(l.mods.join()));return{title:"Clicks on the canvas",modes:A.map(([,a])=>a),rows:c.filter(a=>a.cells.some(l=>l.length)).map(a=>({input:Te(a.gesture,a.mods,i),actions:a.cells.map(l=>l.length?l.join("; "):void 0)}))}}function Ie(t,e,n,i){let s=[],d=t.modifiers;if(d?.control&&s.push(n?"\u2303":"Ctrl"),d?.alt&&s.push(n?"\u2325":"Alt"),d?.shift&&s.push(n?"\u21E7":"Shift"),d?.meta&&s.push(n?"\u2318":"Meta"),t.code!==void 0){let a=t.code;if(a.startsWith("Gamepad"))return;let l=/^Key([A-Z])$/.exec(a)?.[1]??/^Digit([0-9])$/.exec(a)?.[1],m={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192"};return s.push(l??m[a]??a.replace(/(Left|Right)$/,"")),s}let c=t.buttons;if(c!==void 0){if(e)s.push("Wheel");else if(i.has(c,i.Flag.Primary))s.push("Drag");else if(i.has(c,i.Flag.Secondary))s.push("Right drag");else if(i.has(c,i.Flag.Auxilary))s.push("Middle drag");else if(i.has(c,i.Flag.Forth))s.push("Three-finger drag");else return;return s}}function je(t,e=t.trackball,n=L()){let i=[];for(let[s,d]of Object.entries(e)){if(!Array.isArray(d?.triggers))continue;let c=s.startsWith("scroll"),a=d.triggers.map(l=>Ie(l,c,n,t.buttons)).filter(l=>!!l&&l.length>0);a.length&&i.push({action:d.action,input:a[0],...a[1]?{or:a[1]}:{}})}return{title:"Camera",bindings:i}}function He(t,e,n){let{chordOfId:i}=n,s=t.models.keys,d=ae(t.models.settings),c=t.commands,a=l=>e("behavior.update",oe(l));return{remapped:u(d,l=>new Set(Object.keys(l))),remap:(l,m)=>a({[l]:m===null?null:m.map(S)}),reset:l=>a({[l]:void 0}),resetAll:()=>a(Object.fromEntries(Object.keys(d.value).map(l=>[l,void 0]))),scopeOf:l=>s.keymap.value.bindings.find(m=>m.command===l)?.scope,conflicts:u([s.keymap,c.commands],l=>l.conflicts.map(m=>({chord:i(m.key),scope:m.scope,commands:[m.runs,...m.shadowed].map(y=>c.get(y)).filter(y=>y!==void 0)})).filter(m=>m.commands.length>1)),shadows:u([s.keymap,c.commands],l=>l.shadows.flatMap(m=>{let y=c.get(m.runs),f=m.shadowed.map(w=>c.get(w)).filter(w=>w!==void 0);return y&&f.length?[{chord:i(m.key),scope:m.scope,runs:y,shadowed:f}]:[]}))}}var P=class{constructor(e,n,i){this.plugin=e;this.run=n;let s=e.commands,d={"help.show":"Help still opens from the command menu."};this.keys=new M(s,"keys"in e.models?{edits:He(e,n,i),reachable:d}:{reachable:d}),this.camera=je(i);let c=a=>s.get(a)?.title??a;this.clicks=u(e.models.behaviors,a=>{let l=a.filter(y=>y.state==="on"&&y.triggers.some(f=>"gesture"in f)).map(y=>({id:y.id,lines:e.behaviors.explain(y.id)??[]})),m=$e(l,c,i.canonicalBinding);return m.rows.length?[m]:[]}),this.basics=u([this.keys.query,s.keymap.layers],()=>Re.filter(a=>this.keys.matches(this.basicText(a))))}basicKeys(e){let n=this.keys.manager;return(e.keys??[]).flatMap(i=>{let s=n.get(i);return s?[...n.shortcuts(s)]:[]})}basicText(e){let n=this.basicKeys(e).flatMap(i=>[v(i,!0),v(i,!1)]);return`${e.title} ${e.text} ${e.alias??""} ${n.join(" ")}`}dispose(){this.keys.cancel()}};var Me=[{action:"Close what is on top: a field, the tool, a menu, a panel",input:["Esc"]},{action:"Next control",input:["Tab"],or:["Shift","Tab"]}];function Ae(t){let{model:e,basic:n}=t,i=u(e.keys.manager.keymap.layers,()=>e.basicKeys(n).map(s=>v(s)).join(", "));return h("div",{class:"msui-block","data-help-basic":n.id,style:"display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--msui-space-1) var(--msui-space-2); min-width: 0;",children:[h("div",{style:"flex: 1 1 12em; min-width: 0; overflow-wrap: anywhere;",children:[o("strong",{children:n.title})," ",n.text,o("span",{class:"msui-muted",hidden:u(i,s=>!s),children:u(i,s=>` (${s})`)})]}),n.action?o(k,{size:"xs",variant:"ghost",onClick:()=>{e.run(n.action.command,n.action.args??{})},children:n.action.label}):null]})}var yn=t=>F(({ctx:e})=>{let{plugin:n,viewer:i}=e,s=new P(n,(c,a)=>i.run(c,a??{}),t);O(()=>s.dispose());let d="";return z([s.keys.said],()=>{let c=s.keys.said.value;c&&c!==d&&i.status.post(c.trim()),d=c}),o("div",{style:"display: flex; flex-direction: column; height: 100%; min-height: 0;","data-help-panel":"",children:o(_,{header:o(J,{label:"Help",children:o(N,{search:!0,"aria-label":"Search keys and help",placeholder:"Search keys and help",value:s.keys.query,onInput:c=>s.keys.query.set(c)})}),children:o(te,{keys:s.keys,tables:s.clicks,bindings:[s.camera],global:Me,introMatches:u(s.basics,c=>c.length>0),intro:()=>h("section",{"aria-label":"Basics",children:[i.spec.badge?h("div",{class:"msui-block","data-help-badge":"",children:[o(X,{text:i.spec.badge})," Struct* is new and still being tested: feedback is welcome, and Mol*\u2019s v5 viewer stays available."]}):null,o($,{children:"Basics"}),o(T,{each:s.basics,by:c=>c.id,children:c=>o(Ae,{model:s,basic:c})})]})})})})});export{yn as helpPanel};
