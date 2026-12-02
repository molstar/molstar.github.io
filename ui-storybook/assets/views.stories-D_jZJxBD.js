import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,t as n}from"./tree-BNyrCPp2.js";import{Ct as r,Dt as i,Et as a,Ot as o,St as s,Tt as c,t as l,u,wt as d,xt as f}from"./src-D4D9o02-.js";import{n as p,t as m}from"./links-hover-oRPDhs5V.js";import{n as h,t as g}from"./edit-root-D-877zsy.js";import{n as _,t as v}from"./example-root-4abE7Iih.js";async function y(e,t,n){return D(e).preview(n)?(await D(e).endPreview(t),t):`Refused`}function b(e){return[`Selection: ${e.addresses.selectionAddress()??`(none)`}`]}function x(e){let t=e.addresses.refs.value;return[...b(e),`Bookmarks (${t.length}):`,...t.length?t.map(e=>`  ${e.label} [${e.id}]${e.color?` ${e.color}`:``}: ${e.to.join(`, `)}`):[`  (none)`]]}function S(e,t,n=[`light`,`heavy`]){let i=O[t]??t,a=t===`imgt`?`kabat`:`imgt`,o=e=>[`views`,`main`,e,`imgt`];return y(e,`Ruler in ${t}`,{ops:n.flatMap(e=>[{op:`set`,at:r(e),key:`numbering`,value:t},{op:`set`,at:r(e).slice(0,-1),key:`label`,value:c(e,i)},{op:`set`,at:[...o(e),`ruler`],key:`numbering`,value:a},{op:`set`,at:o(e),key:`label`,value:c(e,O[a])}])})}function C(e,t,n){return e.viewer.addresses.select(a(t,n,`kabat`,o()[t].kabat)).message}function w(e){let t=e.viewer.addresses.select(k),n=t.issues.find(e=>e.code===`seq.query.range.backwards`)??t.issues[0];return n?`${n.message} (${n.code})${n.hint?`: ${n.hint}`:``}`:t.message}function T(e){return t(e.viewer.spec.root.value,[`views`,`main`,`fc`,`C`])?.params?.form??`whole`}async function E(e){let t=T(e)===`whole`?`residues`:`whole`,n=e.viewer.behaviors.get(`editing`);return n.preview(f(t))?(await n.endPreview(t===`residues`?`The glycans by their residues`:`The glycans as chips`),t===`residues`?`Residues`:`Chips`):`Refused`}var D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),i(),s(),d(),D=e=>e.viewer.behaviors.get(`editing`),O={kabat:`Kabat`,imgt:`IMGT`,ordinal:`Ordinal`},k=`/data/heavy/(range :from 112 :to "112.1" :numbering imgt)`,A=(e,t,n)=>Promise.resolve(e.viewer.execute(`selection.bookmark`,{id:t,label:n})),j=(e,t,n)=>Promise.resolve(e.viewer.execute(`refs.label`,{address:`/refs/${t}`,label:n})),M=(e,t,n)=>y(e,`Recolor a bookmark`,{ops:[{op:`set`,at:[`refs`,t],key:`color`,value:n}]}),N=(e,t)=>Promise.resolve(e.viewer.execute(`refs.remove`,{address:`/refs/${t}`}))})))()}var F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{l(),h(),_(),p(),P(),F=e=>u.find(t=>t.id===e),I={title:`Examples/Antibody/Views`},L={render:()=>g({view:F(`schemes`),lines:b,edits:[{label:`Top rulers in IMGT`,run:e=>S(e,`imgt`)},{label:`Top rulers in Kabat`,run:e=>S(e,`kabat`)},{label:`Top rulers in ordinals`,run:e=>S(e,`ordinal`)}]})},R={render:()=>g({view:F(`schemes-design`),lines:b,edits:[{label:`Top rulers in IMGT`,run:e=>S(e,`imgt`)},{label:`Top rulers in Kabat`,run:e=>S(e,`kabat`)},{label:`Top rulers in ordinals`,run:e=>S(e,`ordinal`)},{label:`Select 112 to 112.1 (backwards)`,run:e=>w(e)}]})},z={render:()=>v(F(`against`))},B={render:()=>g({view:F(`cdrs`),lines:x,edits:[{label:`Select CDR-H3`,run:e=>C(e,`heavy`,3)},{label:`Select CDR-L1`,run:e=>C(e,`light`,1)},{label:`Bookmark the selection`,run:e=>A(e,`cdr`,`CDR`)},{label:`Rename it`,run:e=>j(e,`cdr`,`The CDR, renamed`)},{label:`Recolor it`,run:e=>M(e,`cdr`,`#d62728`)},{label:`Remove it`,run:e=>N(e,`cdr`)}]})},V=[{provider:m,params:void 0}],H={render:()=>g({view:F(`fc-glycan`),edits:[{label:`Glycans: chips/residues`,run:e=>E(e)}],behaviors:V})},U={render:()=>v(F(`fc-glycan-residues`),{behaviors:V})},W={render:()=>v(F(`adc`),{behaviors:V})},G=[`Schemes`,`DesignNumberings`,`DesignAgainstWildType`,`CdrBookmarks`,`FcGlycan`,`GlycanResidues`,`Adc`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => complexEditStory({
    view: view('schemes'),
    lines: readoutLines,
    edits: [{
      label: 'Top rulers in IMGT',
      run: s => setRuler(s, 'imgt')
    }, {
      label: 'Top rulers in Kabat',
      run: s => setRuler(s, 'kabat')
    }, {
      label: 'Top rulers in ordinals',
      run: s => setRuler(s, 'ordinal')
    }]
  })
}`,...L.parameters?.docs?.source},description:{story:`Trastuzumab's light and heavy chains (PDB 1N8Z), a Kabat ruler and an IMGT ruler over each, the CDRs by both
definitions below: the heavy chain's Kabat insertions 52A, 82A–C and 100A–C. Hover a residue: the viewer's card says
its label in both numberings (the panel, once the hover's readout, names the selection alone). Editing: switch which scheme the top ruler shows (a patch of its layer's \`numbering\`).`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => complexEditStory({
    view: view('schemes-design'),
    lines: readoutLines,
    edits: [{
      label: 'Top rulers in IMGT',
      run: s => setRuler(s, 'imgt')
    }, {
      label: 'Top rulers in Kabat',
      run: s => setRuler(s, 'kabat')
    }, {
      label: 'Top rulers in ordinals',
      run: s => setRuler(s, 'ordinal')
    }, {
      label: 'Select 112 to 112.1 (backwards)',
      run: s => selectBackwards(s)
    }]
  })
}`,...R.parameters?.docs?.source},description:{story:`The design under the same rulers: IMGT's 111.1 and 112.1 in CDR-H3, before 112 (EC-7); Kabat's 100D and 100E. The same
switch as Schemes: which scheme the top ruler shows. The last button writes a range backwards in IMGT (112 to 112.1):
an invalid label order, so nothing is selected and the status says the issue with its hint (EC-7).`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('against'))
}`,...z.parameters?.docs?.source},description:{story:`Each chain's design and wild type as two rows by their IMGT positions: the insertions and the deletion as gaps.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => complexEditStory({
    view: view('cdrs'),
    lines: bookmarkLines,
    edits: [{
      label: 'Select CDR-H3',
      run: s => selectCdr(s, 'heavy', 3)
    }, {
      label: 'Select CDR-L1',
      run: s => selectCdr(s, 'light', 1)
    }, {
      label: 'Bookmark the selection',
      run: s => bookmark(s, 'cdr', 'CDR')
    }, {
      label: 'Rename it',
      run: s => rename(s, 'cdr', 'The CDR, renamed')
    }, {
      label: 'Recolor it',
      run: s => recolor(s, 'cdr', '#d62728')
    }, {
      label: 'Remove it',
      run: s => remove(s, 'cdr')
    }]
  })
}`,...B.parameters?.docs?.source},description:{story:`The CDR bookmarks: select CDR-H3 (or L1) by its Kabat address, bookmark the selection, rename it, recolor it, remove
it; each one step, Undo and Redo walk them. The panel lists the bookmarks.`,...B.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => complexEditStory({
    view: view('fc-glycan'),
    edits: [{
      label: 'Glycans: chips/residues',
      run: s => toggleGlycanForm(s)
    }],
    behaviors: LinksHoverOn
  })
}`,...H.parameters?.docs?.source},description:{story:`A human IgG1 Fc (PDB 3AVE): its two chains merged into one block ×2, their N-glycans (G0F: NAG NAG BMA MAN NAG MAN
NAG FUC) one chip ×2 and the zinc a chip after them; the glycan on Asn297, the two disulfides of each chain and the
zinc's histidines as arcs. Hover the glycan's chip: N297 lights; hover N297: the glycan (\`links.hover\`, on here).
Editing: the glycans as chips or by their residues (one patch each way, undone and redone).`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('fc-glycan-residues'), {
    behaviors: LinksHoverOn
  })
}`,...U.parameters?.docs?.source},description:{story:`The glycans by their residues, each by its code, their seven glycosidic links as arcs over them.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('adc'), {
    behaviors: LinksHoverOn
  })
}`,...W.parameters?.docs?.source},description:{story:`T-DM1 (trastuzumab emtansine), generated: trastuzumab's Fab chains twice and the emtansine payload as a chip (its CCD
ids placeholders until named), linked to every lysine with occupancies summing to the average DAR of 3.5, each arc
colored by its occupancy. Hover the payload: every conjugation site lights (\`links.hover\`, on here).`,...W.parameters?.docs?.description}}}})))()}K();export{W as Adc,B as CdrBookmarks,z as DesignAgainstWildType,R as DesignNumberings,H as FcGlycan,U as GlycanResidues,L as Schemes,G as __namedExportsOrder,I as default};