import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,t as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./example-root-4abE7Iih.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),a=e=>t.find(t=>t.id===e),o={title:`Features/Region reads/Pairs`},s={render:()=>i(a(`pairs-zoomed-in`),{stacked:!0})},c={render:()=>i(a(`pairs-zoomed-out`),{stacked:!0})},l={render:()=>i(a(`pairs-ring`),{stacked:!0})},u=[`ZoomedIn`,`ZoomedOut`,`OnARing`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('pairs-zoomed-in'), {
    stacked: true
  })
}`,...s.parameters?.docs?.source},description:{story:"A generated synteny alignment between two toy genomes, on one section of both assemblies kept to `chrA2` and `chrB2`\n(the section’s `include`): pairs over the two assemblies (in the `seq` format), read a chromosome at a time, each\nfound from either end, about 80 in view. Under 4,096 the pairs layer reads the items and draws each alignment block\nas one arc between the genomes; B reads a 6 Mb stretch reversed, its arcs twisted. The data waits a moment, as a\nremote source’s would (EC-208, EC-210).",...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('pairs-zoomed-out'), {
    stacked: true
  })
}`,...c.parameters?.docs?.source},description:{story:`12,000 generated links on a 2 Mb chromosome, twice: held in the spec (the first track) and read from a BEDPE file’s
text (the second, by the \`bed\` runtime: read whole, indexed by both ends, served by region). Past the 4,096 arcs a
view draws, the BEDPE track reads bin pairs and strokes each arc by its count (the pairs level, binned per tile by the
runtime from the rows it holds); the held
track, not read through the store, bins arcs by their ends’ device columns, a density strip under. Hover a bin pair:
its card names both bins, the count and the bins’ width, never a pair; zoom in until fewer than 4,096 remain and the
items themselves are drawn (EC-171, EC-208).`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('pairs-ring'), {
    stacked: true
  })
}`,...l.parameters?.docs?.source},description:{story:`The genome ring at the fit: 12,000 generated links over a toy assembly’s six chromosomes (38 to 10 Mb, a \`seq\`
source with three levels), read a chromosome at a time as bin pairs of 16 kb: chords between the chromosomes and
within each, stroked (1 to 6 px) and shaded by count, the strongest kept and drawn first (core’s pairs layer, no
extension; EC-208).`,...l.parameters?.docs?.description}}}})))()}d();export{l as OnARing,s as ZoomedIn,c as ZoomedOut,u as __namedExportsOrder,o as default};