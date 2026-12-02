import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./param-definition-BKZBiBLv.js";import{l as r,s as i}from"./model-BxDlfbum.js";import{t as a}from"./reactive-CC9dIcdU.js";import{n as ee,t as o}from"./manager-CBmiKIxC.js";import{c as te,l as ne,s as re}from"./keys-CtsZbzPh.js";import{B as ie,H as s,it as c,lt as l,s as u}from"./registry-CwTs2_wf.js";import{n as d}from"./writes-DYas6y14.js";import{n as f,r as p}from"./state-C4ROSwJx.js";import{n as ae,t as oe}from"./icon-BU2fdh5s.js";import{i as se,n as ce}from"./button-DQVqugRL.js";import{n as m,r as h,t as g}from"./jsx-runtime-DeFC4CPr.js";import{n as _,t as le}from"./tooltip-BbqNqSrv.js";import{r as ue,t as de}from"./command-menu-gdn1SeQ6.js";import{l as v,s as y}from"./support-CYVrEnc0.js";function b(e){let{manager:t}=e;l(t.want());let n=r(t.commands,()=>t.registered(e.command));return m(s,{when:n,children:n=>{let i=r([t.context,t.keymap.layers],()=>{let e=t.blocked(n),r=t.shortcut(n),i=n.title.replace(/…$/,``);return{blocked:e,tip:e??(r?`${i} (${re(r)})`:i),keys:r?fe(r,ne()):void 0}},(e,t)=>e.blocked===t.blocked&&e.tip===t.tip&&e.keys===t.keys),a=e.label===void 0?n.title.replace(/…$/,``):void 0;return m(ce,{...e.variant?{variant:e.variant}:{},...e.size?{size:e.size}:{},...e.block?{block:!0}:{},...e.class?{class:e.class}:{},...n.icon?{icon:m(oe,{name:n.icon})}:{},title:r(i,e=>e.tip),...a?{"aria-label":a}:{},"aria-description":r(i,e=>e.blocked),"aria-keyshortcuts":r(i,e=>e.keys),disabled:r(i,e=>!!e.blocked),onClick:()=>{let r=t.open(n.id,void 0,e.values);r.kind===`blocked`&&e.onBlocked?.(r.reason)},children:e.label===!0?n.title:e.label})}})}function fe(e,t){let n=[];e.mod&&n.push(t?`Meta`:`Control`),e.alt&&n.push(`Alt`),e.shift&&n.push(`Shift`);let r=e.key;return n.push(x[r.toLowerCase()]??(r.length===1?r.toUpperCase():r)),n.join(`+`)}var x;function S(){return(S=e((()=>{a(),te(),u(),ae(),se(),g(),x={" ":`Space`,esc:`Escape`}})))()}function pe(e){let t=t=>(e(t),{message:t}),r=e=>e.loaded?!0:`Load a structure first.`;return[{id:`file.open`,title:`Open a file…`,category:`File`,icon:`folder-open`,shortcut:{key:`o`,mod:!0},run:()=>t(`Opened.`)},{id:`file.download`,title:`Download structure…`,category:`File`,icon:`download`,alias:`fetch`,params:()=>({id:n.Text(``,{label:`PDB id`}),source:n.Select(`pdbe`,[[`pdbe`,`PDBe`],[`rcsb`,`RCSB PDB`],[`afdb`,`AlphaFold DB`]]),assembly:n.Optional(n.Text(`1`))}),fields:{source:{before:`from`},assembly:{before:`assembly`}},presets:()=>[{id:`afdb`,title:`from AlphaFold DB`,values:{source:`afdb`},keywords:[`alphafold`]}],action:`Download`,run:e=>t(`Downloaded ${e.id} from ${e.source}.`)},{id:`view.reset`,title:`Reset the camera`,category:`View`,icon:`rotate-ccw`,shortcut:{key:`r`},run:()=>t(`Camera reset.`)},{id:`view.focus`,title:`Focus on…`,category:`View`,icon:`focus`,shortcut:{key:`f`},when:r,params:()=>({target:n.Text(``)}),fields:{target:{format:`selection`}},action:`Focus`,run:e=>t(`Focused on ${e.target}.`)},{id:`look.show`,title:`Show as…`,category:`Look`,icon:`layers`,alias:`show`,when:r,params:()=>({what:n.Text(``),type:n.Select(`cartoon`,n.arrayToOptions([`cartoon`,`surface`,`ball-and-stick`,`spacefill`])),size:n.Optional(n.Numeric(1,{min:.1,max:4,step:.1})),quality:n.Select(`auto`,n.arrayToOptions([`auto`,`high`,`medium`,`low`])),opacity:n.Numeric(1,{min:0,max:1,step:.05},{isHidden:!1}),ignoreHydrogens:n.Boolean(!1,{isHidden:!0}),material:n.Group({metalness:n.Numeric(0,{min:0,max:1,step:.05}),roughness:n.Numeric(1,{min:0,max:1,step:.05})},{isFlat:!0}),tint:n.Color(4160704)}),fields:{what:{format:`selection`},type:{before:`as`},size:{before:`size`,presets:[.5,1,[2,`2 (large)`]]},quality:{before:`quality`},opacity:{before:`opacity`,presets:[[.4,`40%`],[.6,`60%`],[1,`opaque`]]}},action:`Show`,run:e=>t(`Shown ${e.what} as ${e.type}.`)},{id:`look.color`,title:`Color…`,category:`Look`,icon:`palette`,alias:`color`,when:r,params:()=>({what:n.Text(``),color:n.Text(``)}),fields:{what:{format:`selection`},color:{before:`in`,format:`color`}},assist:{instruction:`What to color and with which color.`},action:`Color`,run:e=>t(`Colored ${e.what} ${e.color}.`)},{id:`look.failing`,title:`Export image…`,category:`File`,icon:`camera`,params:()=>({width:n.Numeric(1920,{min:64,max:8192,step:1})}),fields:{width:{presets:[1280,1920,3840]}},view:{title:`Export › Image`,open:()=>e(`Opened Export › Image.`)},action:`Export`,run:()=>{throw Error(`The canvas is too small to render at that width.`)}},{id:`edit.remove`,title:`Remove everything`,category:`Edit`,icon:`trash-2`,when:e=>e.loaded?!0:`Nothing is loaded.`,run:()=>t(`Removed.`)},...[`Ligands`,`Water`,`Polymer`,`Chain A`,`Chain B`].map((e,n)=>({id:`select.${e.toLowerCase().replace(` `,`-`)}`,title:e,category:n<3?`Components`:`Chains`,icon:`crosshair`,group:`select`,preview:()=>e,count:async()=>`${[3,186,1204,640,564][n]} residues`,run:n=>t(`Selected ${e} (${n.mode}).`)}))]}function C(e={}){let t=new i([]),n=new i({loaded:e.loaded??!0,chains:[`A`,`B`],selection:``}),r=new o({context:n.asReadonly,formats:O,preview:{set:()=>{},clear:()=>{}}});return r.registerGroups([{id:`select`,title:`Select`,icon:`crosshair`,shared:{name:`mode`,title:`Mode`,options:[[`set`,`Replace`],[`add`,`Add`],[`remove`,`Subtract`]],default:`set`}}]),r.register(pe(e=>t.set([e,...t.value].slice(0,4)))),{manager:r,context:n,log:t}}function w(e=!0){return{ready:()=>e,propose:e=>{let t=T.find(([t])=>e.toLowerCase().includes(t));return t?{command:`look.color`,tail:`ligands in ${t[0]}`}:void 0},ask:()=>{},setup:()=>{}}}var T,E,D,O,k,A,j;function M(){return(M=e((()=>{a(),t(),ee(),u(),g(),T=[[`red`,`#d1495b`],[`orange`,`#ed8a3f`],[`yellow`,`#edae49`],[`green`,`#3a9e6b`],[`teal`,`#2a9d8f`],[`blue`,`#3f7cc0`],[`purple`,`#7b5ea7`],[`grey`,`#8a8f98`]],E={hint:e=>`A chain (${e.chains.join(`, `)}), a range (A 10-20), or ligands, water`,check:(e,t)=>{let n=e.trim();if(/^(ligands|water|all)$/i.test(n))return{ok:!0,value:n.toLowerCase()};let r=/^([A-Za-z])(?:\s+(\d+)(?:-(\d+))?)?$/.exec(n);return r&&t.chains.includes(r[1].toUpperCase())?{ok:!0,value:n.toUpperCase()}:{ok:!1,message:`“${n}” is not a selection.`,hint:`Try “A 10-20”.`,unreadable:!0}},complete:(e,t)=>{let n=[...t.chains.map(e=>({value:e,label:`Chain ${e}`,detail:`chain`})),{value:`ligands`,label:`Ligands`,detail:`3 residues`},{value:`water`,label:`Water`,detail:`186 residues`},{value:`A 10-20`,label:`A 10-20`,detail:`an example to edit`,fill:!0}],r=e.trim().toLowerCase();return n.filter(e=>!r||e.label.toLowerCase().includes(r)||e.value.toLowerCase().startsWith(r))}},D={hint:()=>`A color name or #rrggbb`,check:e=>{let t=e.trim().toLowerCase();return T.some(([e])=>e===t)||/^#[0-9a-f]{6}$/.test(t)?{ok:!0,value:t}:{ok:!1,message:`“${e}” is not a color.`}},complete:e=>T.filter(([t])=>t.startsWith(e.trim().toLowerCase())).map(([e,t])=>({value:e,label:e,detail:t}))},O={get:e=>({selection:E,color:D})[e]},k=[{char:`@`,title:`Scene`,placeholder:`A node of the scene`,items:e=>[`1cbs › Polymer`,`1cbs › Ligands`,`1cbs › Water`,`Measurements`].filter(t=>t.toLowerCase().includes(e.toLowerCase())).map(e=>({id:e,label:e,icon:`box`,detail:`scene`,run:()=>{}}))},{char:`#`,title:`Snapshots`,placeholder:`A saved snapshot`,items:()=>[{id:`s1`,label:`Overview`,detail:`snapshot 1`,icon:`camera`,run:()=>{}}]}],A={render:e=>{let t=[],n=()=>String(e.invocation.state.value.values[e.field]??``),r=m(`div`,{role:`group`,"aria-label":`Colors`,style:`display: grid; grid-template-columns: repeat(8, 24px); gap: var(--msui-space-1); padding-inline-start: calc(var(--msui-icon-slot) + var(--msui-icon-gap));`,children:T.map(([n,r])=>m(`button`,{type:`button`,tabIndex:-1,"data-tip":n,"aria-label":n,ref:e=>t.push(e),style:`width: 24px; height: 24px; border-radius: var(--msui-radius-md); background: ${r};`,onClick:()=>e.set(n)}))});return c([e.invocation.state],()=>{let e=n();for(let n=0;n<t.length;n++)d(t[n],`style`,`width: 24px; height: 24px; border-radius: var(--msui-radius-md); background: ${T[n][1]};${T[n][0]===e?` box-shadow: 0 0 0 2px var(--msui-surface-raised), 0 0 0 3px var(--msui-text);`:``}`)}),e.keys(t=>{if(t.key!==`ArrowRight`&&t.key!==`ArrowLeft`||e.invocation.state.value.text)return!1;let r=T.findIndex(([e])=>e===n()),i=T[(r+(t.key===`ArrowRight`?1:T.length-1)+ +(r<0))%T.length];return e.invocation.set(e.field,i[0],{stay:!0}),!0}),r}},j={fields:[`type`],render:e=>{let t=[`cartoon`,`surface`,`ball-and-stick`,`spacefill`],n=[],r=m(`div`,{style:`display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--msui-space-2); padding: var(--msui-space-2) var(--msui-inset);`,children:t.map(t=>m(`button`,{type:`button`,tabIndex:-1,ref:e=>n.push(e),onClick:()=>e.invocation.set(`type`,t),style:`display: grid; place-items: center; height: calc(14 * var(--msui-unit)); border-radius: var(--msui-radius-md); background: var(--msui-control); color: var(--msui-text-muted);`,children:t}))});return c([e.invocation.state],()=>{let r=e.invocation.state.value;for(let e=0;e<n.length;e++){let i=r.values.type===t[e];n[e].style.boxShadow=i?`inset 0 0 0 1px var(--msui-accent)`:``,n[e].style.color=i?`var(--msui-accent)`:`var(--msui-text-muted)`}}),r}}})))()}function me(e){let{manager:t,log:n}=C({loaded:e.loaded??!0}),r=p(!0),i=()=>{e.open&&t.open(e.open[0],e.open[2],e.open[1])};return i(),h(`div`,{style:P,ref:e=>l(_(e)),children:[m(`button`,{type:`button`,class:`msui-control`,style:`margin: var(--msui-space-3);`,onClick:()=>{i(),r.set(!0)},children:`Open the command menu`}),m(s,{when:r,children:()=>m(de,{manager:t,onClose:()=>r.set(!1),...e.menu??{}})}),m(`p`,{style:F,children:m(ie,{each:n,children:e=>m(`span`,{style:`display: block;`,children:e})})})]})}var N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{y(),u(),f(),S(),le(),ue(),M(),g(),N={title:`Components/Command menu`,parameters:{docs:{description:{component:`The command menu over a sample command set (a fake context, no viewer). Its columns are the foundations' (styles §5):
the head's icon in the slot at the inset over the rows' icons; what is typed, the command's title and the rows' text
on one column; captions xs on it too; rows 24px.`}}}},P=`position: relative; height: 600px; margin: var(--msui-space-4); border-radius: var(--msui-radius-lg); background: var(--msui-surface); overflow: hidden;`,F=`position: absolute; left: var(--msui-space-4); bottom: var(--msui-space-3); margin: 0; color: var(--msui-text-muted); font-size: var(--msui-text-xs);`,I=e=>({render:()=>v(()=>m(me,{...e}))}),L=I({menu:{prefixes:k}}),R=I({menu:{initial:`col`,prefixes:k}}),z=I({menu:{group:`select`}}),B=I({open:[`look.show`]}),V=I({open:[`look.show`,{what:`ligands`,type:`ball-and-stick`,quality:`high`,opacity:.6}]}),H=I({open:[`look.show`,{what:`A`}],menu:{forms:{"look.show":j}}}),U=I({open:[`look.color`,{what:`ligands`}],menu:{fieldViews:{color:A}}}),W=I({menu:{initial:`?`,prefixes:k}}),G=I({menu:{initial:`@`,prefixes:k}}),K=I({loaded:!1,menu:{initial:`o`}}),q=I({open:[`look.failing`]}),J=I({menu:{initial:`paint the ligands red`,assistant:w()}}),Y=I({menu:{assistant:w(!1)}}),X=I({open:[`file.download`],menu:{direct:!0}}),Z={render:()=>v(()=>{let{manager:e,context:t}=C({loaded:!1});return h(`div`,{style:`display: flex; gap: var(--msui-space-2); align-items: center; padding: var(--msui-space-5);`,ref:e=>l(_(e)),children:[m(b,{manager:e,command:`view.reset`,label:!0}),m(b,{manager:e,command:`edit.remove`,label:!0}),m(b,{manager:e,command:`file.open`}),m(b,{manager:e,command:`view.reset`,size:`sm`,variant:`ghost`}),m(`button`,{type:`button`,class:`msui-control`,onClick:()=>t.set({...t.value,loaded:!t.value.loaded}),children:`Toggle loaded`})]})})},Q=[`Browsing`,`Search`,`GroupWithSharedMode`,`Sentence`,`OptionsFold`,`OwnForm`,`FieldEditorByFormat`,`PrefixesAndHelp`,`Prefix`,`BlockedRows`,`Failure`,`Assistant`,`AssistantNotSetUp`,`Direct`,`CommandButtons`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`make({
  menu: {
    prefixes
  }
})`,...L.parameters?.docs?.source},description:{story:`Empty: Recent (once something ran), the groups (Browse), then the commands by category; → opens a group.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`make({
  menu: {
    initial: 'col',
    prefixes
  }
})`,...R.parameters?.docs?.source},description:{story:`Typed: every command at any depth, the matched letters marked; a direct alias ("show surface") first.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`make({
  menu: {
    group: 'select'
  }
})`,...z.parameters?.docs?.source},description:{story:`Inside a group with a shared argument: the mode as toggles; the highlighted row counted ("3 residues").`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`make({
  open: ['look.show']
})`,...B.parameters?.docs?.source},description:{story:`A sentence: the caret in the active field's token (a selection, with its completions and hint), a select, a number
with its presets and range, an optional field showing its default; the Options fold closed under the list.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`make({
  open: ['look.show', {
    what: 'ligands',
    type: 'ball-and-stick',
    quality: 'high',
    opacity: 0.6
  }]
})`,...V.parameters?.docs?.source},description:{story:`The sentence with values set; the fold says what differs from the defaults.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`make({
  open: ['look.show', {
    what: 'A'
  }],
  menu: {
    forms: {
      'look.show': showAsForm
    }
  }
})`,...H.parameters?.docs?.source},description:{story:"A command's own form: the representations as tiles for its `type` field, under the sentence.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`make({
  open: ['look.color', {
    what: 'ligands'
  }],
  menu: {
    fieldViews: {
      color: colorSwatches
    }
  }
})`,...U.parameters?.docs?.source},description:{story:"A field editor by format: every `color` field gets the swatch grid in place of the choices (←/→ move).",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`make({
  menu: {
    initial: '?',
    prefixes
  }
})`,...W.parameters?.docs?.source},description:{story:"`?` help: the prefixes (picking one types it), then the commands with keys.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`make({
  menu: {
    initial: '@',
    prefixes
  }
})`,...G.parameters?.docs?.source},description:{story:"A prefix's own list (`@` the scene).",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`make({
  loaded: false,
  menu: {
    initial: 'o'
  }
})`,...K.parameters?.docs?.source},description:{story:`Nothing loaded: rows that cannot run say why, greyed; picking one says it above the list.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`make({
  open: ['look.failing']
})`,...q.parameters?.docs?.source},description:{story:`A run that fails keeps the sentence open with its error; ⌥↵ offers the command's place in the UI.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`make({
  menu: {
    initial: 'paint the ligands red',
    assistant: fakeAssistant()
  }
})`,...J.parameters?.docs?.source},description:{story:`The Ask row: ↵ asks when no command matches; "paint the ligands red" proposes Color…, filled in.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`make({
  menu: {
    assistant: fakeAssistant(false)
  }
})`,...Y.parameters?.docs?.source},description:{story:`No model set up: a quiet way to the setup.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`make({
  open: ['file.download'],
  menu: {
    direct: true
  }
})`,...X.parameters?.docs?.source},description:{story:`Opened for one command from elsewhere: Esc closes the menu.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const {
      manager,
      context
    } = sampleManager({
      loaded: false
    });
    return <div style="display: flex; gap: var(--msui-space-2); align-items: center; padding: var(--msui-space-5);" ref={(el: HTMLElement) => onCleanup(installTooltips(el))}>
          <CommandButton manager={manager} command="view.reset" label />
          <CommandButton manager={manager} command="edit.remove" label />
          <CommandButton manager={manager} command="file.open" />
          <CommandButton manager={manager} command="view.reset" size="sm" variant="ghost" />
          <button type="button" class="msui-control" onClick={() => context.set({
        ...context.value,
        loaded: !context.value.loaded
      })}>
            Toggle loaded
          </button>
        </div>;
  })
}`,...Z.parameters?.docs?.source},description:{story:`Buttons by command id: the tooltip with the key; disabled with the reason; a label or the icon alone.`,...Z.parameters?.docs?.description}}}})))()}$();export{J as Assistant,Y as AssistantNotSetUp,K as BlockedRows,L as Browsing,Z as CommandButtons,X as Direct,q as Failure,U as FieldEditorByFormat,z as GroupWithSharedMode,V as OptionsFold,H as OwnForm,G as Prefix,W as PrefixesAndHelp,R as Search,B as Sentence,Q as __namedExportsOrder,N as default};