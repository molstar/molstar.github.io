import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,t as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./example-root-4abE7Iih.js";import{n as a,t as o}from"./openings-BME2q-yp.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{n(),r(),o(),s=e=>t.find(t=>t.id===e),c={title:`Features/Region reads/Matrix`},l={render:()=>i(s(`matrix-samples`),{stacked:!0,opening:a})},u={render:()=>i(s(`matrix-ring`),{stacked:!0})},d={render:()=>i(s(`matrix-methylation`),{stacked:!0})},f=[`SamplesByPositions`,`OnARing`,`MethylationWithMissingValues`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('matrix-samples'), {
    stacked: true,
    opening: openDeletion
  })
}`,...l.parameters?.docs?.source},description:{story:`40 generated samples over a chromosome’s variants (a row a sample, a mark a variant at its own extent, coloured by
the genotype: none, one copy, both, uncalled in the missing colour), opened round one long deletion that six samples
carry: one solid bar across the SNVs it covers, the short ones drawn over it. Zoom out and the read is the coarse
level: a bin’s majority genotype per sample, its share as the colour’s strength. Hover a cell: the variant (the
shortest there: a SNP over the deletion), the sample and the genotype (EC-220, EC-222).`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('matrix-ring'), {
    stacked: true
  })
}`,...u.parameters?.docs?.source},description:{story:`The same 40 samples on a ring: each sample a thin ring inside the chromosome’s arc, a run at most a device column wide
a ring (the polar warp draws the image as runs, so the SVG is rects, not a picture). Wheel over the ring for the
window (EC-108, EC-220).`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('matrix-methylation'), {
    stacked: true
  })
}`,...d.parameters?.docs?.source},description:{story:`A methylation fraction per CpG and sample (eight samples, an island at 240 to 262 kb where it drops), about a tenth of
the values missing: a missing value is left clear, never zero. Zoomed out, a bin’s mean of the values it has (EC-221).`,...d.parameters?.docs?.description}}}})))()}p();export{d as MethylationWithMissingValues,u as OnARing,l as SamplesByPositions,f as __namedExportsOrder,c as default};