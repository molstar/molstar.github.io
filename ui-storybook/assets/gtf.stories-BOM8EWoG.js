import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{U as t,t as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./example-root-4abE7Iih.js";import{i as a,n as o,r as s}from"./names-CV957LP1.js";var c,l,u,d,f;function p(){return(p=e((()=>{n(),r(),a(),c=t.find(e=>e.id===`gtf-tp53`),l={title:`Features/Genome formats/GTF`},u={render:()=>i(c,{files:!0})},d={render:()=>i(o(c),{summary:"A name typed in the find box above the view is looked up in the GTF’s name index (`gene_name`, `gene_id`, `transcript_name`, `transcript_id`, case-insensitive): the first hit’s extent is focused, and what was searched, what was found and where the view went are printed under the box. Type another name (TP53, WRAP53-201, ENST00000269305) and press Find.",find:{title:`Find a name`,initial:`tp53-201`,run:(e,t)=>s(e,`gtf`,t)}})},f=[`Tp53`,`FindByName`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view, {
    files: true
  })
}`,...u.parameters?.docs?.source},description:{story:"TP53’s region of GENCODE v50’s GTF (the recorded slice, gzip, read whole by the opt-in `gff` runtime): the same gene\nmodels from GTF’s `transcript_id` and `gene_id` (its `transcript` lines give each extent), the thick part reaching\nthe stop codon GTF writes after the CDS, and one model a gene (`features: genes`). chr17’s length from an inline\nchrom.sizes (a GTF says none).",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(everyLane(view), {
    summary: 'A name typed in the find box above the view is looked up in the GTF’s name index (\`gene_name\`, \`gene_id\`, \`transcript_name\`, \`transcript_id\`, case-insensitive): the first hit’s extent is focused, and what was searched, what was found and where the view went are printed under the box. Type another name (TP53, WRAP53-201, ENST00000269305) and press Find.',
    find: {
      title: 'Find a name',
      initial: 'tp53-201',
      run: (v, text) => findAndFocus(v, 'gtf', text)
    }
  })
}`,...d.parameters?.docs?.source},description:{story:"A name typed: “tp53-201” found by the file’s name index (GTF’s `gene_name`, `gene_id`, `transcript_name`,\n`transcript_id`, case-insensitive), printed and focused.",...d.parameters?.docs?.description}}}})))()}p();export{d as FindByName,u as Tp53,f as __namedExportsOrder,l as default};