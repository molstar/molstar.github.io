import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{B as t,H as n,I as r,R as i,V as a,t as o,z as s}from"./src-D4D9o02-.js";import{n as c,t as l}from"./example-root-4abE7Iih.js";import{i as u,t as d}from"./names-CV957LP1.js";async function f(e,n,r=d){let o=await t(n,r,new AbortController().signal),s=`Searched “${n}” in Name and ID (exact names first, then names starting with it)`;if(!o.length)return`${s}: nothing found`;let c=o[0];return e.runCommand(`address.focus`,{address:a(c)}),[`${s}: ${o.length} hit${o.length===1?``:`s`}`,`Focused ${c.label} on ${c.system} from ${c.start+1} to ${c.end} (${i})`].join(`
`)}function p(){return(p=e((()=>{n(),u()})))()}var m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{o(),n(),c(),p(),m=e=>r.find(t=>t.id===e),h={title:`Examples/Genomes/Views`},g={render:()=>l(m(`synteny`),{files:!0})},_={render:()=>l(m(`dot-plot`))},v={render:()=>l(m(`signal`),{files:!0})},y={render:()=>l(m(`samples`),{files:!0})},b={render:()=>l(m(`methylation`))},x={render:()=>l(m(`transcripts`),{files:!0})},S={render:()=>l(m(`by-name`),{find:{title:`Find a gene`,initial:s,run:(e,t)=>f(e,t)}})},C={render:()=>l(m(`names`),{sourceIssues:!0})},w={render:()=>l(m(`contact-map`))},T={render:()=>l(m(`manhattan`))},E={render:()=>l(m(`liftover`))},D=[`Synteny`,`DotPlot`,`Signal`,`Samples`,`Methylation`,`Transcripts`,`ByName`,`NamesAliased`,`ContactMap`,`Manhattan`,`Liftover`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('synteny'), {
    files: true
  })
}`,...g.parameters?.docs?.source},description:{story:`Toy A over toy B (the dataset's generated genomes; B names its sequences unprefixed), their alignment's blocks as
ribbons, read by region from either end of a \`seq\` file of sided pairs: A's chr1 inversion crossed, A's chr3 tail on
B's 2 (a translocation), chr1's run of N no ribbon (a gap). The ribbons coloured by orientation, keyed in the
legend ("A to B": same, inverted; a ribbon's width its aligned length). Hover a ribbon: both ends light.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('dot-plot'))
}`,..._.parameters?.docs?.source},description:{story:`The same alignment as a dot plot: A across, B down, two levels of grid tiles (the positions aligned in a cell) under
the blocks drawn as diagonals. Hover a cell: the crosshair and its two positions. Drag a rectangle: both ranges.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('signal'), {
    files: true
  })
}`,...v.parameters?.docs?.source},description:{story:"A bedGraph read by region through its tabix index, three ways: an open domain, `[0, null]`, a log scale (TPM 0.1 to\n10^4). Zoom in: a finer level is read, the coarser one drawn while it waits.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('samples'), {
    files: true
  })
}`,...y.parameters?.docs?.source},description:{story:`40 samples by a VCF read by region (its index named by the source): the sites, and the genotype matrix, the 600-base
deletion solid across the SNVs it covers in its carriers' rows. Hover a cell; click selects the allele.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('methylation'))
}`,...b.parameters?.docs?.source},description:{story:`CpG methylation (missing values clear, never 0) and the gene-by-sample heatmap of the same layer.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('transcripts'), {
    files: true
  })
}`,...x.parameters?.docs?.source},description:{story:`Genes, transcripts and the GTF of the same model, read by region: gene → transcript → exon.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('by-name'), {
    find: {
      title: 'Find a gene',
      initial: OpenedGene,
      run: (v, text) => findGeneAndFocus(v, text)
    }
  })
}`,...S.parameters?.docs?.source},description:{story:`A gene found by name in the GFF3 read whole: the first hit's extent focused.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('names'), {
    sourceIssues: true
  })
}`,...C.parameters?.docs?.source},description:{story:"Toy A from the letters adapter (no file) with its alias table: marks named `1`, `NC_900002.1` and `chr3` drawn, one\nnamed `MT` refused; the HLA contig from the small FASTA. Zoom in for the letters.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('contact-map'))
}`,...w.parameters?.docs?.source},description:{story:`A symmetric Hi-C over toy A's chr1 to chr3, two levels of tiles: domains, a hotspot between chr1 and chr3.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('manhattan'))
}`,...T.parameters?.docs?.source},description:{story:`A Manhattan-like plot: a toy association study's SNPs as dots at their height (-log10 p) over one 20 kb chromosome,
a dashed reference line at the genome-wide threshold (7.3) and a dotted one at the suggestive one (5), each labelled
with its value ("genome-wide · 7.3") at the right end. The strongest signal reaches about 6 and the domain is open, so the lines are part of it: the plot
shows that none passed the threshold.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('liftover'))
}`,...E.parameters?.docs?.source},description:{story:`Toy A's genes lifted to A′ through the map between them (a duplication drawn twice, a deletion, an insertion).`,...E.parameters?.docs?.description}}}})))()}O();export{S as ByName,w as ContactMap,_ as DotPlot,E as Liftover,T as Manhattan,b as Methylation,C as NamesAliased,y as Samples,v as Signal,g as Synteny,x as Transcripts,D as __namedExportsOrder,h as default};