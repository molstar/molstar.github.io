import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{J as r,c as i,s as a}from"./registry-CwTs2_wf.js";import{n as o,r as s,t as c}from"./jsx-runtime-DeFC4CPr.js";import{a as l,f as u,m as d}from"./view-frame-i1yurYjp.js";import{c as f,l as p,n as m,s as h,t as g}from"./support-CYVrEnc0.js";import{n as _,t as v}from"./demo-CVsie5f-.js";function y(e){return s(`div`,{style:`display: grid; gap: var(--msui-space-2); align-content: start;`,children:[o(g,{children:e.label}),o(v,{options:{mode:`desktop`,railToggle:!1,...e.options,width:`${e.width??200}px`,height:`${e.height}px`}})]})}function b(e=()=>{}){return t=>{t.registerViews([[`measure`,`Measurements`,`ruler`,4],[`camera`,`Camera`,`camera`,5],[`palette`,`Colors`,`palette`,6]].map(([e,t,n,r])=>({id:e,title:t,icon:n,order:r,render:i(()=>o(u,{children:s(l,{children:[t,`: a strip view.`]})}))}))),e?.(t)}}var x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),h(),a(),d(),_(),c(),x={title:`Shell/Rail`,parameters:{docs:{description:{component:`The rail on its own (shell §2, §4): the right group's views as a column of icon buttons at the shell's edge (its head,
its strip, the app's items by group, its foot), stepping down with the shell's height: normal (32px buttons) from
620px, compact (28) from 520, small (24) below; what still does not fit goes under More, the highest \`priority\`
first (else the foot first, from the end).`}}}},S=`display: flex; flex-wrap: wrap; gap: var(--msui-space-5); align-items: start;`,C=e=>({render:()=>p(()=>o(`div`,{style:f.replace(`max-width: 960px;`,``),children:e()}))}),w=C(()=>s(`div`,{style:S,children:[o(y,{label:`Normal (680)`,height:680}),o(y,{label:`Compact (560)`,height:560}),o(y,{label:`Small (420)`,height:420})]})),T=C(()=>s(`div`,{style:S,children:[o(y,{label:`Small, everything fits (420)`,height:420,options:{setup:b()}}),o(y,{label:`More (300)`,height:300,options:{setup:b()}}),o(y,{label:`More (240)`,height:240,options:{setup:b()}}),o(y,{label:`More (180)`,height:180,options:{setup:b()}})]})),E=C(()=>s(r,{children:[s(`div`,{style:S,children:[o(y,{label:`Layers open, Pin pressed`,height:560,width:560,options:{setup:e=>{e.registerRailItems([{id:`pin`,icon:`pin`,title:`Pin the view`,group:`app`,pressed:new t(!0),run:()=>{}},{id:`search`,icon:`search`,title:`Search`,group:`find`,caption:`⌘F`,run:()=>{}}]),e.show(`layers`)}}}),o(y,{label:`Folded`,height:560})]}),o(m,{children:`Right-click a rail button (or Shift+F10 on it) for its menu: Hide, Show a hidden view, Reset layout.`})]})),D=[`Steps`,`Overflow`,`States`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`stage(() => <div style={row}>
    <RailBox label="Normal (680)" height={680} />
    <RailBox label="Compact (560)" height={560} />
    <RailBox label="Small (420)" height={420} />
  </div>)`,...w.parameters?.docs?.source},description:{story:`The three height steps, side by side: normal (≥ 620), compact (≥ 520) and small (below). The buttons shrink, the
captioned one (⌘K) keeps its caption; the sections (head: Home; strip; foot: Settings, Help; tools: Theme; the corner,
under Hide: Commands) keep a hairline between them.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`stage(() => <div style={row}>
    <RailBox label="Small, everything fits (420)" height={420} options={{
    setup: moreViews()
  }} />
    <RailBox label="More (300)" height={300} options={{
    setup: moreViews()
  }} />
    <RailBox label="More (240)" height={240} options={{
    setup: moreViews()
  }} />
    <RailBox label="More (180)" height={180} options={{
    setup: moreViews()
  }} />
  </div>)`,...T.parameters?.docs?.source},description:{story:`Too short even at the small step: what does not fit goes under More (⋯, above the foot), the foot's and the strip's
last first; More's menu lists them. Press More to see it.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`stage(() => <>
    <div style={row}>
      <RailBox label="Layers open, Pin pressed" height={560} width={560} options={{
      setup: s => {
        s.registerRailItems([{
          id: 'pin',
          icon: 'pin',
          title: 'Pin the view',
          group: 'app',
          pressed: new State(true),
          run: () => {}
        }, {
          id: 'search',
          icon: 'search',
          title: 'Search',
          group: 'find',
          caption: '⌘F',
          run: () => {}
        }]);
        s.show('layers');
      }
    }} />
      <RailBox label="Folded" height={560} />
    </div>
    <Note>Right-click a rail button (or Shift+F10 on it) for its menu: Hide, Show a hidden view, Reset layout.</Note>
  </>)`,...E.parameters?.docs?.source},description:{story:`The buttons' states: the open view's button selected (a press on it folds the column), a pressed app item (Pin, a
toggle), a captioned item (⌘K), and an item of another group (a hairline before it).`,...E.parameters?.docs?.description}}}})))()}O();export{T as Overflow,E as States,w as Steps,D as __namedExportsOrder,x as default};