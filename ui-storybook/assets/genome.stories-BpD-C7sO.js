import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./example-root-4abE7Iih.js";import{i as r,n as i,r as a,t as o}from"./views-DCt4VhuI.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t(),a(),s={title:`Features/Genome Coordinates`},c=e=>o.find(t=>t.id===e),l={render:()=>n(c(`row`),{stacked:!0})},u={render:()=>n(c(`ring`),{stacked:!0})},d={render:()=>n(c(`two-on-a-ring`),{stacked:!0})},f={name:`B In A’s Order`,render:()=>n(c(`b-in-a-order`),{stacked:!0})},p={name:`3,000 Contigs`,render:()=>n(c(`contigs`),{stacked:!0})},m={name:`A Chromosome At A Time`,render:()=>n(c(`chromosome-at-a-time`),{stacked:!0,navigators:`include`,config:i})},h={name:`The Square Over Blocks × Blocks`,render:()=>n(c(`square`),{stacked:!0,navigators:`include`,opening:r})},g={name:`A Ring That Switches`,render:()=>n(c(`ring-switch`),{stacked:!0,navigators:`include`})},_={name:`A BED Over The Assembly`,render:()=>n(c(`bed-over-rows`),{stacked:!0})},v={render:()=>n(c(`cytobands`),{stacked:!0,navigators:`include`})},y={render:()=>n(c(`inline-links-ring`),{stacked:!0})},b={render:()=>n(c(`inline-matrix`),{stacked:!0})},x=[`OneAssemblyInARow`,`OneAssemblyOnARing`,`TwoAssembliesOnOneRing`,`BInAsOrder`,`ThreeThousandContigs`,`AChromosomeAtATime`,`TheSquare`,`ARingThatSwitches`,`ABedOverTheAssembly`,`CytobandsOverTheGenome`,`LinksWrittenInTheSpec`,`AMatrixWrittenInTheSpec`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('row'), {
    stacked: true
  })
}`,...l.parameters?.docs?.source},description:{story:`One assembly in a row: its 25 sequences end to end, each block its own ruler in Mb and its label at its start; the
gaps share at most a quarter of the width, 12 px each at most (chrM, under a pixel at the fit, appears as you zoom in).
Wheel to zoom into a chromosome: the pan carries across the gap into the next.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('ring'), {
    stacked: true
  })
}`,...u.parameters?.docs?.source},description:{story:`The assembly as a ring, arcs clockwise from the top, labels outside, its name and length in the hole; the linear
detail under it has the same blocks, so it follows the ring's window (drag the rim's window, or pan the detail).`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('two-on-a-ring'), {
    stacked: true
  })
}`,...d.parameters?.docs?.source},description:{story:`Two assemblies on one ring (peach and grape): a group each, a wider gap between them, an arc and a name outside.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'B In A’s Order',
  render: () => exampleStory(view('b-in-a-order'), {
    stacked: true
  })
}`,...f.parameters?.docs?.source},description:{story:"B's chromosomes in A's order: chr2 cut at an inversion's edges, its middle block reversed (`chr2 inv ←`, its ruler\ncounting down); chr4 scaled four times (`chr4 ×4`, its ruler at its own density).",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: '3,000 Contigs',
  render: () => exampleStory(view('contigs'), {
    stacked: true
  })
}`,...p.parameters?.docs?.source},description:{story:`A draft of 24 chromosomes and 2,976 contigs, on a ring and in a row: the contigs narrower than 2 px are one run (a
band, its count where it has room); zoom into the run and its contigs part again.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'A Chromosome At A Time',
  render: () => exampleStory(view('chromosome-at-a-time'), {
    stacked: true,
    navigators: 'include',
    config: OneAtATime
  })
}`,...m.parameters?.docs?.source},description:{story:`A chromosome at a time: a navigator over the genome's blocks above the view. Click a chromosome to jump there (Alt+Left
goes back), double-click one to fit it (again: the whole genome); zoomed in, the zoom strip under the genome shows the
chromosome holding the window. The readout names the chromosome and the position; PageDown on the slider (or
Alt+PageDown on the view) goes to the next chromosome. A pan stops at the chromosome's end
(\`navigate.acrossBlocks: stop\`); right-click a chromosome for Reverse.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'The Square Over Blocks × Blocks',
  render: () => exampleStory(view('square'), {
    stacked: true,
    navigators: 'include',
    opening: openSquare
  })
}`,...h.parameters?.docs?.source},description:{story:`The square over blocks × blocks: one section on both axes, its navigator the twelve chromosomes' pairs as a lattice
sized by length and named on both axes, the window on the diagonal (it opens on chr3). Click a cell to centre there,
double-click one to fit its two chromosomes, again the whole; what the cells hold
(pairs by block, a contact map's tiles by block pair) comes with region reads.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'A Ring That Switches',
  render: () => exampleStory(view('ring-switch'), {
    stacked: true,
    navigators: 'include'
  })
}`,...g.parameters?.docs?.source},description:{story:"A ring that switches (`navigator.switch: include`): click a chromosome on the navigator and the ring shows it alone\n(one undo step); Home on the navigator (or right-click › Show all on the ring) shows every one again.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'A BED Over The Assembly',
  render: () => exampleStory(view('bed-over-rows'), {
    stacked: true
  })
}`,..._.parameters?.docs?.source},description:{story:"A BED over the assembly: one file over every chromosome (its names `1` to `22`, `X`, `Y`; the assembly's `chr1` …:\nthe names rule maps them), read by region a chromosome at a time; each block draws its own features. Zoom into a\nchromosome and its features part.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('cytobands'), {
    stacked: true,
    navigators: 'include'
  })
}`,...v.parameters?.docs?.source},description:{story:`hg38's cytobands over GRCh38's 25 primary sequences (UCSC's cytoBandIdeo, the recorded file), read by sequence: a
bands track on every chromosome, and the ideogram navigator over the genome showing the window. The file's 686
other contigs (alternates, unplaced) are no sequence of the assembly: said once, as an info.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('inline-links-ring'), {
    stacked: true
  })
}`,...y.parameters?.docs?.source},description:{story:"Links written in the spec over the toy assembly: each row names its two chromosomes (`a_name`, `b_name`; some\nwithout `chr`, the names rule maps them; each block labelled by the assembly's name), held, each end on its\nchromosome, so past `pairs.maxArcs` they bin by the pairs level as a BEDPE's would. A link between two chromosomes is\na chord between their arcs.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('inline-matrix'), {
    stacked: true
  })
}`,...b.parameters?.docs?.source},description:{story:"A matrix written in the spec over two short chromosomes: four samples, `name` each item's chromosome (`I` is `chrI`),\na chromosome's items its positions in order, each block drawing its own.",...b.parameters?.docs?.description}}}})))()}S();export{_ as ABedOverTheAssembly,m as AChromosomeAtATime,b as AMatrixWrittenInTheSpec,g as ARingThatSwitches,f as BInAsOrder,v as CytobandsOverTheGenome,y as LinksWrittenInTheSpec,l as OneAssemblyInARow,u as OneAssemblyOnARing,h as TheSquare,p as ThreeThousandContigs,d as TwoAssembliesOnOneRing,x as __namedExportsOrder,s as default};