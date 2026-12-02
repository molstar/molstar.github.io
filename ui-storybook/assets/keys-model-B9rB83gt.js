import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./model-BxDlfbum.js";import{n as r,t as i}from"./reactive-CC9dIcdU.js";import{o as a}from"./match-DONPvtOV.js";import{c as o,i as s,n as c,r as l,s as u}from"./keys-CtsZbzPh.js";import{B as d,H as f,I as p,J as m,n as h,r as g,s as _}from"./registry-CwTs2_wf.js";import{n as v,t as y}from"./icon-BU2fdh5s.js";import{i as b,n as x}from"./button-DQVqugRL.js";import{n as S,r as C,t as w}from"./jsx-runtime-DeFC4CPr.js";import{a as T,r as E}from"./select-4A6YXplx.js";import{a as D,f as O,l as k,m as A}from"./view-frame-i1yurYjp.js";var j;function M(){return(M=e((()=>{g(),j={action:`msui-commands-help-view-action`,area:`msui-commands-help-view-area`,areaTitle:`msui-commands-help-view-areaTitle`,conflict:`msui-commands-help-view-conflict`,conflicts:`msui-commands-help-view-conflicts`,edit:`msui-commands-help-view-edit`,editBar:`msui-commands-help-view-editBar`,group:`msui-commands-help-view-group`,headingRow:`msui-commands-help-view-headingRow`,help:`msui-commands-help-view-help`,input:`msui-commands-help-view-input`,key:`msui-commands-help-view-key`,keys:`msui-commands-help-view-keys`,list:`msui-commands-help-view-list`,or:`msui-commands-help-view-or`,recorder:`msui-commands-help-view-recorder`,row:`msui-commands-help-view-row`,srOnly:`msui-commands-help-view-srOnly`,table:`msui-commands-help-view-table`},h(`commands/help-view.module.css`,`@layer msui.components {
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
`)})))()}function N(e,t){if(e.matches(t.title))return t;let n=t.bindings.filter(t=>e.matches(U(t)));return n.length?{title:t.title,bindings:n}:void 0}function P(e,t){if(e.matches(t.title))return t;let n=t.rows.filter(n=>e.matches(`${n.input.join(` `)} ${n.actions.map((e,n)=>e?`${t.modes[n]} ${e}`:``).join(` `)}`));return n.length?{...t,rows:n}:void 0}function F(e){let n={...V,...e.labels},i=e.keys,a=t([i.conflicts,i.shadows],(e,t)=>e.length||t.length?{conflicts:e,shadows:t}:void 0),o=new r(i.recording),c=t([i.recording,i.keyless],(e,t)=>e&&t.some(t=>t.id===e)?e:``),l=W(e.tables),u=W(e.bindings),p=t([i.query,...l?[l]:[]],()=>(l?.value??e.tables??[]).map(e=>P(i,e)).filter(e=>!!e)),m=t([i.query,...u?[u]:[]],()=>(u?.value??e.bindings??[]).map(e=>N(i,e)).filter(e=>!!e)),h=t(i.query,()=>N(i,{title:n.everywhere,bindings:e.global??H(n)})),g=e.introMatches??t(i.query,e=>!e.trim()),_=t(i.query,e=>e.trim().length>0),v=t([i.areas,_,i.editing],(e,t,n)=>e.length>0||!t||n),b=t([_,i.areas,p,m,h,g],(e,t,n,r,i,a)=>e&&!t.length&&!n.length&&!r.length&&!i&&!a);return C(O,{class:j.help,children:[S(f,{when:a,children:e=>C(`section`,{class:j.conflicts,"aria-label":n.conflicts,children:[S(y,{name:`triangle-alert`}),C(`div`,{children:[e.conflicts.map(e=>C(`p`,{class:j.conflict,children:[S(B,{input:s(e.chord)}),n.conflict(e.commands.map(e=>e.title),e.scope===`global`?void 0:e.scope)]})),e.shadows.map(e=>C(`p`,{class:`${j.conflict} ${j.or}`,"data-help-shadow":``,children:[S(B,{input:s(e.chord)}),n.shadow(e.runs.title,n.scope(e.scope)??e.scope,e.shadowed.map(e=>e.title))]}))]})]})}),S(f,{when:t(b,e=>e?!0:void 0),children:()=>S(D,{action:S(x,{size:`sm`,onClick:()=>i.query.set(``),children:n.clearSearch}),children:n.noMatch})}),e.intro?S(`div`,{hidden:t(g,e=>!e),children:e.intro()}):null,S(d,{each:p,by:e=>e,children:e=>S(z,{table:e,input:n.input})}),S(d,{each:m,by:e=>e,children:e=>S(R,{title:e.title,bindings:e.bindings,or:n.or})}),S(f,{when:h,children:e=>S(R,{title:e.title,bindings:e.bindings,or:n.or})}),C(`section`,{class:j.group,"aria-label":n.commands,hidden:t(v,e=>!e),children:[C(`div`,{class:j.headingRow,children:[S(k,{children:n.commands}),S(x,{size:`xs`,variant:`ghost`,pressed:i.editing,onClick:()=>i.setEditing(!i.editing.value),children:n.changeKeys})]}),S(d,{each:i.areas,by:e=>e.id,children:e=>S(I,{model:i,area:e,recording:o,labels:n})}),S(f,{when:t(i.editing,e=>e?!0:void 0),children:()=>C(`div`,{class:j.editBar,children:[S(f,{when:t(i.keyless,e=>e.length?e:void 0),children:e=>S(E,{size:`sm`,"aria-label":n.giveKey,options:[[``,n.giveKeyPlaceholder],...e.map(e=>[e.id,e.title])],value:c,onChange:e=>e&&i.record(e)})}),S(x,{size:`xs`,variant:`ghost`,onClick:()=>void i.resetAll(),children:n.resetAll})]})}),S(`span`,{class:j.srOnly,role:`status`,"aria-live":`polite`,children:i.said})]})]})}function I(e){let{area:t,labels:n}=e,r=n.scope(t.scope);return C(`div`,{class:j.area,"data-help-area":t.id,children:[C(`p`,{class:j.areaTitle,children:[t.title,r?S(`span`,{class:j.or,children:` · ${r}`}):null]}),S(`dl`,{class:j.list,children:t.commands.map(t=>S(L,{model:e.model,command:t,recording:e.recording.key(t.id),labels:n}))})]})}function L(e){let{model:n,command:r,labels:i}=e,a=n.manager.keymap,o=t([a.layers,n.remapped],(e,t)=>({chords:n.manager.shortcuts(r),remapped:t.has(r.id)})),s=t(o,e=>e.chords.length?e.chords:void 0);return C(`div`,{class:`msui-row msui-row-plain ${j.row}`,"data-help-command":r.id,children:[S(`dt`,{class:j.action,children:r.title}),C(`dd`,{class:j.input,children:[S(f,{when:t(e.recording,e=>e?!0:void 0),fallback:()=>S(f,{when:s,fallback:()=>S(`span`,{class:j.or,children:i.noKey}),children:e=>S(ee,{chords:e,or:i.or})}),children:()=>S(te,{model:n,command:r,labels:i})}),S(f,{when:t(n.editing,e=>e?!0:void 0),children:()=>C(`span`,{class:j.edit,children:[S(x,{size:`xs`,variant:`ghost`,title:i.changeTip(r.title),onClick:()=>n.record(r.id),children:i.change}),S(f,{when:t(o,e=>e.chords.length?!0:void 0),children:()=>C(m,{children:[S(x,{size:`xs`,variant:`ghost`,title:i.addTip(r.title),onClick:()=>n.record(r.id,`add`),children:i.add}),S(x,{size:`xs`,variant:`ghost`,title:i.clearTip(r.title),onClick:()=>void n.clear(r.id),children:i.clear})]})}),S(f,{when:t(o,e=>e.remapped?!0:void 0),children:()=>S(x,{size:`xs`,variant:`ghost`,title:i.resetTip(r.title),onClick:()=>void n.reset(r.id),children:i.reset})})]})})]})]})}function ee(e){return S(m,{children:e.chords.map((t,n)=>C(m,{children:[n>0?S(`span`,{class:j.or,children:e.or}):null,S(B,{input:s(t)})]}))})}function te(e){let{model:t,command:n,labels:r}=e,i=S(`span`,{class:j.recorder,tabIndex:0,role:`button`,"aria-label":r.recorder(n.title),onBlur:()=>t.cancel(),onKeyDown:e=>{if(e.key===`Tab`)return;if(e.preventDefault(),e.stopPropagation(),e.key===`Escape`)return t.cancel();let r=c(e);r&&t.recorded(r,n.id)},children:r.recorderText});return p(()=>i.isConnected&&i.focus(),0),i}function R(e){return C(`section`,{class:j.group,"aria-label":e.title,children:[S(k,{children:e.title}),S(`dl`,{class:j.list,children:e.bindings.map(t=>C(`div`,{class:`msui-row msui-row-plain ${j.row}`,children:[S(`dt`,{class:j.action,children:t.action}),C(`dd`,{class:j.input,children:[S(B,{input:t.input}),t.or?C(m,{children:[S(`span`,{class:j.or,children:e.or}),S(B,{input:t.or})]}):null]})]}))})]})}function z(e){let t=e.table;return C(`section`,{class:j.group,"aria-label":t.title,children:[S(k,{children:t.title}),C(`table`,{class:j.table,children:[S(`thead`,{children:C(`tr`,{children:[S(`th`,{scope:`col`,children:e.input}),t.modes.map(e=>S(`th`,{scope:`col`,children:e}))]})}),S(`tbody`,{children:t.rows.map(e=>C(`tr`,{children:[S(`th`,{scope:`row`,children:S(B,{input:e.input})}),e.actions.map(e=>S(`td`,{class:e?void 0:j.or,children:e??`–`}))]}))})]})]})}function B(e){return S(`kbd`,{class:j.keys,children:e.input.map(e=>S(`kbd`,{class:j.key,children:e}))})}var V,H,U,W;function G(){return(G=e((()=>{i(),b(),v(),T(),_(),A(),M(),o(),w(),V={conflicts:`Shortcut conflicts`,conflict:(e,t)=>` is used by ${e.join(` and `)}${t?` (in ${t})`:``}: ${e[0]} runs, as only the first that can run takes it.`,shadow:(e,t,n)=>` runs ${e} ${t}, ${n.join(` and `)} elsewhere.`,scope:e=>e===`global`?void 0:e===`canvas`?`on the canvas`:`in ${e.replace(/^panel:/,``)}`,input:`Input`,noMatch:`No key or command matches.`,clearSearch:`Clear the search`,everywhere:`Everywhere`,commands:`Commands`,changeKeys:`Change keys`,giveKey:`Give a key to a command`,giveKeyPlaceholder:`Give a key to…`,resetAll:`Reset all`,noKey:`no key`,or:`or`,change:`Change`,changeTip:e=>`Change the key of ${e}`,add:`Add`,addTip:e=>`Add another key to ${e}`,clear:`Clear`,clearTip:e=>`Remove the key of ${e}`,reset:`Reset`,resetTip:e=>`Back to the default key of ${e}`,recorder:e=>`Press the new keys for ${e}; Escape cancels`,recorderText:`Press keys…`,closeAction:`Close a menu, a card or a dialog`,nextControl:`Next control`},H=e=>[{action:e.closeAction,input:[`Esc`]},{action:e.nextControl,input:[`Tab`],or:[`Shift`,`Tab`]}],U=e=>`${e.action} ${e.input.join(` `)} ${(e.or??[]).join(` `)}`,W=e=>e===void 0||Array.isArray(e)?void 0:e})))()}function K(e){return{remapped:t(e.layers,e=>new Set(Object.keys(e.user))),remap:(t,n)=>e.remap(t,n===null?null:n.length===1?n[0]:n),reset:t=>e.reset(t),resetAll:()=>e.resetAll()}}function q(e,t){let n=e.alias===void 0?``:typeof e.alias==`string`?e.alias:e.alias.join(` `),r=t.flatMap(e=>[u(e,!0),s(e,!0).join(` `),u(e,!1)]);return`${e.title} ${n} ${e.category} ${r.join(` `)}`}function J(e,t){if(e&&typeof e.then==`function`)return e.then(t);t()}function Y(e,t){return e.length===t.length&&e.every((e,n)=>e.scope===t[n].scope&&l(e.chord)===l(t[n].chord)&&e.commands.length===t[n].commands.length&&e.commands.every((e,r)=>e===t[n].commands[r]))}var X,Z,Q;function $(){return($=e((()=>{i(),o(),X={recorded:(e,t,n)=>`${e}: ${t}${n.length?`, also used by ${n.join(` and `)}`:``}.`,cleared:e=>`${e}: no key.`,reset:(e,t)=>`${e}: ${t??`no key`} again.`,resetAll:`Every key is back to its default.`,reserved:e=>`${e} is the browser’s: pick another key.`},Z=[`mod+w`,`mod+t`,`mod+n`,`mod+q`,`mod+r`,`mod+l`,`mod+shift+w`,`mod+shift+t`,`mod+shift+n`],Q=class{#e;#t;#n;#r;#i;#a;#o;#s;constructor(e,r={}){this.#a=new n(!1),this.#o=new n(void 0),this.#s=new n(``),this.query=new n(``),this.#e=e,this.#t={...X,...r.labels};let i=e.keymap,o=r.edits??K(i);this.#n=o,this.#r=new Set(r.reserved??Z),this.#i=r.reachable??{},this.recording=t(this.#o,e=>e?.id),this.recordMode=t(this.#o,e=>e?.mode),this.listed=t([e.commands,i.layers,o.remapped,this.recording],(t,n,r,i)=>t.filter(t=>e.shortcuts(t).length>0||r.has(t.id)||t.id===i)),this.areas=t([this.listed,this.query,this.recording],(t,n,r)=>{let i=new Map;for(let s of t){if(s.id!==r&&!a(q(s,e.shortcuts(s)),n))continue;let t=o.scopeOf?.(s.id)??(s.scope&&s.scope!==`global`?s.scope:`global`),c=`${s.category} ${t}`,l=i.get(c);l?l.commands.push(s):i.set(c,{id:c,title:s.category,scope:t,commands:[s]})}return[...i.values()]}),this.conflicts=o.conflicts?o.conflicts:t([e.commands,i.layers],e=>i.conflicts(e),Y),this.shadows=o.shadows?o.shadows:t([e.commands,i.layers],e=>i.shadows(e)),this.keyless=t([e.commands,i.layers],t=>t.filter(t=>e.shortcuts(t).length===0).sort((e,t)=>e.title.localeCompare(t.title)))}get manager(){return this.#e}get editing(){return this.#a.asReadonly}get remapped(){return this.#n.remapped}get said(){return this.#s.asReadonly}matches(e){return a(e,this.query.value)}setEditing(e){this.#a.set(e),this.#o.set(void 0)}record(e,t=`change`){this.#e.get(e)&&this.#o.set({id:e,mode:t})}cancel(){this.#o.set(void 0)}recorded(e,t=this.#o.value?.id){let n=this.#o.value?.id===t?this.#o.value?.mode??`change`:`change`,r=t?this.#e.get(t):void 0;if(r&&this.#r.has(l(e))){this.#l(this.#t.reserved(u(e)));return}if(this.#o.set(void 0),!r)return;let i=l(e),a=n===`add`?[...this.#e.shortcuts(r).filter(e=>l(e)!==i),e]:[e];return J(this.#n.remap(r.id,a),()=>{let t=this.#e.keymap.sharing(r.id,e,this.#e.commands.value);this.#l(this.#t.recorded(r.title,this.#e.shortcuts(r).map(e=>u(e)).join(`, `)||u(e),t.map(e=>e.title))+this.#c(t.map(e=>e.id)))})}#c(e){let t=e.map(e=>this.#i[e]).filter(e=>!!e);return t.length?` ${t.join(` `)}`:``}clear(e){let t=this.#e.get(e);if(t)return J(this.#n.remap(e,null),()=>this.#l(this.#t.cleared(t.title)+this.#c([e])))}reset(e){let t=this.#e.get(e);if(t)return J(this.#n.reset(e),()=>{let e=this.#e.shortcuts(t);this.#l(this.#t.reset(t.title,e.length?e.map(e=>u(e)).join(`, `):void 0))})}resetAll(){return J(this.#n.resetAll(),()=>this.#l(this.#t.resetAll))}#l(e){this.#s.set(e===this.#s.value?`${e} `:e)}}})))()}export{G as i,$ as n,F as r,Q as t};