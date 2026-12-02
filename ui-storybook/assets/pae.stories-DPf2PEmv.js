import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,t as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./edit-root-D-877zsy.js";import{n as a,t as o}from"./example-root-4abE7Iih.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),a(),r(),s=e=>t.find(t=>t.id===e),c={title:`Examples/Complex/PAE and contacts`},l={render:()=>o(s(`pae`))},u={render:()=>o(s(`pae-monomer`))},d={render:()=>i({view:s(`complex-grid`),edits:[],readout:!0})},f={render:()=>o(s(`contacts`))},p=[`Pae`,`Cdk2Monomer`,`OverTheComplex`,`Contacts`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('pae'))
}`,...l.parameters?.docs?.source},description:{story:`A section a chain of the prediction (CDK2 P24941, cyclin A2 P20248) and the synthetic predicted aligned error between
them (AlphaFold DB's colors; no real one of the complex exists to show) as a grid: its x follows CDK2's section, its y
cyclin A's, so zooming either chain zooms that axis of the plot. 1FIN's contacts are dots on it. Hover a cell: a
crosshair, and both residues lit in their sections.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('pae-monomer'))
}`,...u.parameters?.docs?.source},description:{story:`CDK2's own PAE, real values as AlphaFold DB publishes them (AF-P24941-F1, model version 6), in the colors of AlphaFold
DB's plot: open https://alphafold.ebi.ac.uk/entry/P24941 beside it to compare. Hover a cell: both residues light in
the sections (x the aligned residue, as in AlphaFold DB's plot).`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => complexEditStory({
    view: view('complex-grid'),
    edits: [],
    readout: true
  })
}`,...d.parameters?.docs?.source},description:{story:`The PAE over the whole complex (synthetic, AlphaFold-shaped): the chains side by side as blocks, the plot following
them on both axes, the chain boundaries the blocks' gaps across it. Hover a cell: the viewer's card names both
residues with their chains and the value; drag a rectangle across a boundary: it is split at it, the card summarizes it while it
is dragged, and the panel (once also the hover's readout) says what is aligned and scored, with the mean PAE.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('contacts'))
}`,...f.parameters?.docs?.source},description:{story:`1FIN’s contacts (≤ 4 Å, both copies) as arcs from CDK2’s block to cyclin A’s, and each ATP’s with CDK2’s residues as arcs from its chip: hover one, both ends light.`,...f.parameters?.docs?.description}}}})))()}m();export{u as Cdk2Monomer,f as Contacts,d as OverTheComplex,l as Pae,p as __namedExportsOrder,c as default};