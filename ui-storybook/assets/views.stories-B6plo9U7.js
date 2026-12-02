import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,t as n}from"./src-D4D9o02-.js";import{F as r,N as i}from"./structure-CYwi8Ps3.js";import{n as a,t as o}from"./links-hover-oRPDhs5V.js";import{a as s,c,i as l,n as u,o as d,s as f,t as p}from"./edit-root-D-877zsy.js";import{n as m,t as h}from"./example-root-4abE7Iih.js";var g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),r(),m(),a(),s(),u(),g=e=>t.find(t=>t.id===e),_={title:`Examples/Complex/Views`},v={render:()=>p({view:g(`confidence`),edits:[{label:`Bins at 60, 80`,run:e=>f(e,[0,60,80,90,100])},{label:`AlphaFold’s bins`,run:e=>f(e,[0,50,70,90,100])}]})},y={render:()=>p({view:g(`ligands`),edits:[{label:`Hide ligands past 2 Å`,run:e=>l(e,2)},{label:`Show every ligand`,run:e=>l(e,1/0)}]})},b={render:()=>h(g(`ligands-atoms`))},x={render:()=>h(g(`text`))},S={dataset:`complex`,id:`copies-scale`,title:`200 copies`,summary:`The copies’ scale variant (generated): 200 copies of CDK2, merged into one block labeled ×200; split them (one patch) and every copy is a block of its own.`,build:()=>i()},C={render:()=>p({view:S,edits:[{label:`Split the copies`,run:e=>d(e,`copies`,`each`)},{label:`Merge the copies`,run:e=>d(e,`copies`,`merge`)}]})},w=[{provider:o,params:void 0}],T={render:()=>p({view:g(`units`),edits:[{label:`ATP: chip/atoms`,run:e=>c(e)}],behaviors:w})},E={render:()=>h(g(`units-atoms`),{behaviors:w})},D=[`Confidence`,`Ligands`,`AtpPerAtom`,`Text`,`Copies`,`AsAComplex`,`AsAComplexAtpAtoms`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => complexEditStory({
    view: view('confidence'),
    edits: [{
      label: 'Bins at 60, 80',
      run: s => setPlddtBins(s, [0, 60, 80, 90, 100])
    }, {
      label: 'AlphaFold’s bins',
      run: s => setPlddtBins(s, [0, 50, 70, 90, 100])
    }]
  })
}`,...v.parameters?.docs?.source},description:{story:`Both chains of the prediction with AlphaFold DB's per-residue confidence in its four bins, UniProt's secondary
structure and 1FIN's mapped onto UniProt's numbering, and what 1FIN holds: cyclin A2's first 172 residues gray (not
in the crystal). The editing view: other bins for the confidence (one theme patch), undone.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => complexEditStory({
    view: view('ligands'),
    edits: [{
      label: 'Hide ligands past 2 Å',
      run: s => hideLigandsPast(s, 2)
    }, {
      label: 'Show every ligand',
      run: s => hideLigandsPast(s, Infinity)
    }]
  })
}`,...y.parameters?.docs?.source},description:{story:`CDK2 and its ligands as blocks after it: 1FIN's ATP, then the ligands of six CC0 entries of CDK2, best resolution
first, each a chip with arcs to its contacting residues. Hover an arc: the ligand and its residue light; run a
ligand's contacts from the bookmarks: its residues highlighted. The editing view: hide the ligands of entries past
2 Å (a filter in each layer's data, one patch), undone.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('ligands-atoms'))
}`,...b.parameters?.docs?.source},description:{story:`ATP as its 31 heavy atoms, a block of its own: each atom's contacts an arc, its name under it.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('text'))
}`,...x.parameters?.docs?.source},description:{story:`1FIN's first copy as text: CDK2, then cyclin A, then ATP as a chip flowing with the letters like a word.`,...x.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => complexEditStory({
    view: scale,
    edits: [{
      label: 'Split the copies',
      run: s => setCopies(s, 'copies', 'each')
    }, {
      label: 'Merge the copies',
      run: s => setCopies(s, 'copies', 'merge')
    }]
  })
}`,...C.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => complexEditStory({
    view: view('units'),
    edits: [{
      label: 'ATP: chip/atoms',
      run: s => toggleAtpForm(s)
    }],
    behaviors: LinksHoverOn
  })
}`,...T.parameters?.docs?.source},description:{story:`PDB 1FIN as a complex of its units: CDK2 ×2 and cyclin A ×2 with their author numbers (the construct from 173), ATP
×2 a chip colored on its own, then the six CC0 entries' ligands (standing for AlphaFill's transplants) with their
resolution as a score; the contacts per pair of units as arcs. The transplants and their contacts come from those
other entries (computed against each entry's CDK2, drawn on 1FIN's chain A): a transplant's card and its arcs name
its entry. Hover ATP's chip: the CDK2 residues it contacts light (\`links.hover\`, on here); hover a contact: both
ends. Editing: ATP as a chip or by its heavy atoms (one patch).`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('units-atoms'), {
    behaviors: LinksHoverOn
  })
}`,...E.parameters?.docs?.source},description:{story:`The complex with the first ATP by its heavy atoms, each labeled by its element.`,...E.parameters?.docs?.description}}}})))()}O();export{T as AsAComplex,E as AsAComplexAtpAtoms,b as AtpPerAtom,v as Confidence,C as Copies,y as Ligands,x as Text,D as __namedExportsOrder,_ as default};