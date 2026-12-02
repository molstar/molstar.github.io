import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{U as t,t as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./example-root-4abE7Iih.js";import{i as a,n as o,r as s}from"./names-CV957LP1.js";var c,l,u,d,f,p;function m(){return(m=e((()=>{n(),r(),a(),c=e=>t.find(t=>t.id===e),l={title:`Features/Genome formats/GFF3`},u={render:()=>i(c(`gff-tp53`),{files:!0})},d={render:()=>i(o(c(`gff-tp53`)),{summary:"A name typed in the find box above the view is looked up in the file’s name index (the GFF runtime’s `findNames` over GFF3’s `Name`, `ID` and `Alias`: exact names first, then names starting with it): the first hit’s extent is focused, and what was searched, what was found and where the view went are printed under the box. Type another name (TP53-201, WRAP53, gene:ENSG00000141510) and press Find.",find:{title:`Find a name`,initial:`TP53-2`,run:(e,t)=>s(e,`gff3`,t)}})},f={render:()=>i(c(`gff-misread`),{files:!0,sourceIssues:!0})},p=[`Tp53`,`FindByName`,`MisreadFile`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('gff-tp53'), {
    files: true
  })
}`,...u.parameters?.docs?.source},description:{story:"TP53’s region of Ensembl GRCh38 release 116’s GFF3 (the recorded slice, gzip, read whole by the opt-in `gff`\nruntime): its transcripts as gene models (the ranges layer’s `line: 'gene'`: exons as boxes, the CDS thick, the UTRs\nthin, a hairline with chevrons pointing left for the minus strand), and from the same file with `features: genes` one\nmodel a gene. The file’s head and the source nodes (the `features` param of each) are printed under the view.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(everyLane(view('gff-tp53')), {
    summary: 'A name typed in the find box above the view is looked up in the file’s name index (the GFF runtime’s \`findNames\` over GFF3’s \`Name\`, \`ID\` and \`Alias\`: exact names first, then names starting with it): the first hit’s extent is focused, and what was searched, what was found and where the view went are printed under the box. Type another name (TP53-201, WRAP53, gene:ENSG00000141510) and press Find.',
    find: {
      title: 'Find a name',
      initial: 'TP53-2',
      run: (v, text) => findAndFocus(v, 'gff3', text)
    }
  })
}`,...d.parameters?.docs?.source},description:{story:"A name typed: “TP53-2” found by the file’s name index (`findNames`, exact names first, then by prefix; GFF3’s `Name`,\n`ID`, `Alias`), the hits printed under the view and the first focused (its transcript’s extent).",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('gff-misread'), {
    files: true,
    sourceIssues: true
  })
}`,...f.parameters?.docs?.source},description:{story:`A misread GFF3: what parses is drawn as gene models; an end before its start, a position that is no number and a
short line are left out, an exon whose parent no line has and two transcripts each other’s parent are kept as items
of their own, a gene with a CDS and no transcript is read as one; each said once with its line number (the status
line under the view).`,...f.parameters?.docs?.description}}}})))()}m();export{d as FindByName,f as MisreadFile,u as Tp53,p as __namedExportsOrder,l as default};