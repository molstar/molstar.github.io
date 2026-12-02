import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t,y as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./example-root-4abE7Iih.js";var a,o,s,c;function l(){return(l=e((()=>{t(),r(),a=n.find(e=>e.id===`protein-on-gene`),o={title:`Examples/p53/Search`},s={render:()=>i(a,{search:{initial:`PXXP`}})},c=[`Search`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view, {
    search: {
      initial: 'PXXP'
    }
  })
}`,...s.parameters?.docs?.source},description:{story:`The protein on its gene with the stories' search box (the application's: the library ships the search's model and
commands): PXXP, p53's proline-rich motifs (IUPAC: X any residue), is searched at once, every hit tinted on the
protein and lit on the gene through the codon map (projected, not translated). Enter or Next steps to the next hit
(Shift+Enter back; Mod+G and F3 with the view focused), the count says where you are; Save keeps the hits as a set
(one undo step), Esc or Clear ends it. Try a DNA site on the gene (GGATCC, both strands by default) or a regular
expression (\`P.{2}P\`).`,...s.parameters?.docs?.description}}}})))()}l();export{s as Search,c as __namedExportsOrder,o as default};