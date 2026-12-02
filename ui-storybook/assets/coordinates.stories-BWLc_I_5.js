import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,t as n,y as r}from"./src-D4D9o02-.js";import{n as i,t as a}from"./example-root-4abE7Iih.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o={title:`Features/Coordinates`},s=e=>r.find(t=>t.id===e),c={render:()=>a(s(`one-axis`))},l={render:()=>a(s(`genomic-follower`))},u={render:()=>a(s(`reversed-gene`))},d={name:`Protein Over Its Coding DNA`,render:()=>a(t.find(e=>e.id===`coding-dna`),{stacked:!0})},f=[`ProteinAndGeneOnOneAxis`,`GenomicFollower`,`ReversedGene`,`ProteinOverItsCodingDna`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('one-axis'))
}`,...c.parameters?.docs?.source},description:{story:`One gene section: the protein's letters a codon wide, its domains and the gene's letters, read along the protein on
its coding pieces. Each intron is a hairline with a notch (hover it: the hidden stretch); a click on a residue
selects it, its codon shown; Shift+R reverses the section, Shift+C shows the introns.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('genomic-follower'))
}`,...l.parameters?.docs?.source},description:{story:`For contrast: the gene follows its protein in genomic order, its introns shown. A pan of the protein moves the gene
the other way (minus strand); in Examples › p53 › Protein on its gene both move together.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('reversed-gene'))
}`,...u.parameters?.docs?.source},description:{story:`The gene alone, reversed: positions count down, its first label says so, the letters are the other strand's (the
complement). Shift+C collapses the introns to hairlines; Shift+R turns it back.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Protein Over Its Coding DNA',
  render: () => exampleStory(CoordinatesViews.find(v => v.id === 'coding-dna')!, {
    stacked: true
  })
}`,...d.parameters?.docs?.source},description:{story:`A protein over its coding DNA (a short made-up gene, plus strand, genomic order, nothing collapsed): each residue sits
over its three nucleotides (the intron has no protein letters), the exons are coloured, the domain is cut at the
intron and joined across it by a connector, and a phosphosite marks residue 17. Hover a residue: it and its codon
light, the card names the residue and its codon positions.`,...d.parameters?.docs?.description}}}})))()}p();export{l as GenomicFollower,c as ProteinAndGeneOnOneAxis,d as ProteinOverItsCodingDna,u as ReversedGene,f as __namedExportsOrder,o as default};