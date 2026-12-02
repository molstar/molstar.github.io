import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{H as r,lt as i,s as a}from"./registry-CwTs2_wf.js";import{n as o,r as s,t as c}from"./jsx-runtime-DeFC4CPr.js";import{r as l}from"./stub-DdhDhXiB.js";import{_t as u,d,g as f,gt as p,i as m,s as h,u as g,vt as _}from"./real-plugin-CxkTjHzH.js";import{o as v}from"./canvas-card-model-DY-3BB5p.js";import{i as y,t as b}from"./real-stage-njAIipy6.js";import{c as x,l as S,n as C,t as w,u as T}from"./extension-entries-etXW83wg.js";import{n as E,r as D}from"./Viewer.stories-lvO0K2S2.js";async function O(e,t,n){n.empty||await e.loadFixture(`1cbs_updated.cif`),await S(),await t.run(`view.open`,{view:l}),await e.plugin.extensions.load(`command-language`);let r=j(e);n.runs&&(await r.submit(`as cartoon
show sticks, resn REA
color slate, chain A`),await r.submit(`vmd mol representation Licorice; mol selection {resname REA}; mol addrep top`),await r.submit(`show spheres, resn REA
color blue, resn ZZZ`)),n.chip&&r.addFiles([{name:`binding-site.pml`,bytes:new TextEncoder().encode(`as cartoon
show sticks, resn REA
`)}]),n.typed&&r.setDraft(n.typed)}function k(e,n){return{render:()=>_(()=>{let a=new t(void 0),c,l,u=!1;i(()=>{u=!0,c?.dispose().then(()=>l?.dispose()),c||l?.dispose()});let h=o(`div`,{"data-real":`console`,style:D(e)});return queueMicrotask(async()=>{let t=await m({spec:e=>({...e,extensions:[...e.extensions??[],w.commandLanguage.plugin]})});if(u)return void t.dispose();l=t;let n=v();if(c=await d(t.plugin,h,{...n,extensions:[...n.extensions??[],w.commandLanguage.viewer]},{canvasHost:f}),u)return void c.dispose().then(()=>t.dispose());a.set(t),await O(t,c,e)}),s(`div`,{style:`display: grid; align-content: start;`,children:[h,o(r,{when:a,children:e=>o(b,{real:e})}),o(p,{notes:n})]})})}}var A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{n(),T(),x(),g(),a(),C(),u(),h(),y(),E(),c(),A={title:`Viewer/Extensions/Console`,parameters:{layout:`fullscreen`}},j=e=>e.plugin.models.ext[`command-language`].console,M={...k({empty:!0},[`check: the rail’s tab "PyMOL / VMD console"; the bar: PyMOL | VMD, Import, Clear greyed ("Nothing to clear").`,`check: one muted line, then Examples; the live line says the keys; Run greyed ("Type a command first").`,`gesture: an example fills the field (nothing runs); VMD swaps the examples and the placeholder.`])},N={name:`After runs`,...k({runs:!0},[`check: three entries, each its mark, dialect, command and time; what each did under it.`,`check: the third failed: its command wraps, its error names line 2 and says the line before was undone.`,`gesture: Edit puts a line back in the field; Undo (⌘Z) takes a whole submission back.`])},P={name:`The card on a command typed`,...k({typed:`color `},[`check: the card over the composer: "color color, [selection]" with the argument in bold, its summary, then the colors with their swatches; the field and the live line where they were.`,`gesture: ↑ ↓ move in the card, Tab takes one, Esc closes it; ⌘I on the empty field lists every command.`])},F={name:`A script given`,...k({chip:!0},[`check: binding-site.pml as a chip in the composer, its ✕; the live line "Enter will run binding-site.pml"; nothing ran.`,`gesture: Enter runs it as one step; the chip goes.`])},I={...k({runs:!0,width:`390px`,height:`720px`},[`check: compact: the composer and the last entry only; the dialect strip keeps both words; nothing past the sheet.`])},L=[`Empty`,`AfterRuns`,`Card`,`Chip`,`Narrow`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...consoleStory({
    empty: true
  }, ['check: the rail’s tab "PyMOL / VMD console"; the bar: PyMOL | VMD, Import, Clear greyed ("Nothing to clear").', 'check: one muted line, then Examples; the live line says the keys; Run greyed ("Type a command first").', 'gesture: an example fills the field (nothing runs); VMD swaps the examples and the placeholder.'])
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'After runs',
  ...consoleStory({
    runs: true
  }, ['check: three entries, each its mark, dialect, command and time; what each did under it.', 'check: the third failed: its command wraps, its error names line 2 and says the line before was undone.', 'gesture: Edit puts a line back in the field; Undo (⌘Z) takes a whole submission back.'])
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'The card on a command typed',
  ...consoleStory({
    typed: 'color '
  }, ['check: the card over the composer: "color color, [selection]" with the argument in bold, its summary, then the colors with their swatches; the field and the live line where they were.', 'gesture: ↑ ↓ move in the card, Tab takes one, Esc closes it; ⌘I on the empty field lists every command.'])
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'A script given',
  ...consoleStory({
    chip: true
  }, ['check: binding-site.pml as a chip in the composer, its ✕; the live line "Enter will run binding-site.pml"; nothing ran.', 'gesture: Enter runs it as one step; the chip goes.'])
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...consoleStory({
    runs: true,
    width: '390px',
    height: '720px'
  }, ['check: compact: the composer and the last entry only; the dialect strip keeps both words; nothing past the sheet.'])
}`,...I.parameters?.docs?.source}}}})))()}R();export{N as AfterRuns,P as Card,F as Chip,M as Empty,I as Narrow,L as __namedExportsOrder,A as default};