import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,t as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./example-root-4abE7Iih.js";import{i as a,t as o}from"./openings-BME2q-yp.js";var s,c,l,u,d;function f(){return(f=e((()=>{n(),r(),o(),s=e=>t.find(t=>t.id===e),c={title:`Features/Region reads/Hi-C`},l={render:()=>i(s(`hic-region`),{stacked:!0,opening:a})},u={render:()=>i(s(`hic-genome`),{stacked:!0})},d=[`ByRegion`,`OverTheGenome`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('hic-region'), {
    stacked: true,
    opening: openHic
  })
}`,...l.parameters?.docs?.source},description:{story:`A generated Hi-C of one toy chromosome (384 positions, symmetric counts served at two levels), read in tiles by the
plot: the coarse tile arrives first and the fine ones after, a pending tile drawn from the coarser one held (blocky,
then sharp) with the plot’s box fixed. The plot opens on positions 100 to 250. The map is symmetric (the source says
so): a cell and its mirror read the same value. Hover a cell: its bin on each axis and its value (EC-169, EC-223).`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('hic-genome'), {
    stacked: true
  })
}`,...u.parameters?.docs?.source},description:{story:`The Hi-C of a toy assembly’s six chromosomes at the fit: the plot follows the genome’s section, a cell a pair of
chromosomes with the gaps between them, each block pair read by its tiles from the source (two levels; the upper
triangle served, the pairs below the diagonal its mirror). Zoom in on the genome and the finer level is read
(EC-223).`,...u.parameters?.docs?.description}}}})))()}f();export{l as ByRegion,u as OverTheGenome,d as __namedExportsOrder,c as default};