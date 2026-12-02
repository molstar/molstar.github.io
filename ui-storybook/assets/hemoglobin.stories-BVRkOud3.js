import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,t as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./links-hover-oRPDhs5V.js";import{n as a,t as o}from"./edit-root-D-877zsy.js";import{n as s,t as c}from"./example-root-4abE7Iih.js";import{a as l,t as u}from"./editing-D_-6y3mQ.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{n(),r(),a(),s(),u(),d=e=>t.find(t=>t.id===e),f={title:`Examples/Globins/Hemoglobin`},p=[{provider:i,params:void 0}],m={render:()=>o({view:d(`hemoglobin`),edits:[{label:`Split/merge the copies`,run:e=>l(e)}],behaviors:p})},h={render:()=>c(d(`hemoglobin-split`),{behaviors:p})},g=[`Hemoglobin`,`CopiesSplit`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => complexEditStory({
    view: view('hemoglobin'),
    edits: [{
      label: 'Split/merge the copies',
      run: s => toggleCopies(s)
    }],
    behaviors: LinksHoverOn
  })
}`,...m.parameters?.docs?.source},description:{story:`PDB 4HHB as a complex's units in blocks: the α chains A and C and the β chains B and D, each pair merged into one
block labeled ×2, the four hemes (the heme molecule, HEM with its 43 heavy atoms) one chip ×4 after them. The helices A to H from the entry; each heme's contacting
residues (within 4 Å, derived per pair of units) as arcs and as the heme pocket, bookmarked (the bookmarks list runs
each). Hover α: its copy is the same block; hover a contact's arc: the heme and its residue light; hover the heme's
chip: the residues it contacts light (\`links.hover\`, on here), and His87 lights the heme. The toggle splits
the copies into a block a chain, each heme's arcs to the chain it sits in, and merges them again (one patch each way,
undone and redone from the stack beside it).`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('hemoglobin-split'), {
    behaviors: LinksHoverOn
  })
}`,...h.parameters?.docs?.source},description:{story:"The copies split (`copies: each`): a block a chain, a chip a heme.",...h.parameters?.docs?.description}}}})))()}_();export{h as CopiesSplit,m as Hemoglobin,g as __namedExportsOrder,f as default};