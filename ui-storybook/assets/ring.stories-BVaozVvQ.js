import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{b as t,t as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./example-root-4abE7Iih.js";var a,o,s,c,l;function u(){return(u=e((()=>{n(),r(),a=e=>t.find(t=>t.id===e),o={title:`Examples/Plasmid/Ring`},s={render:()=>i(a(`ring`))},c={render:()=>i(a(`detail-strip`),{navigators:`include`})},l=[`Ring`,`DetailWithAStrip`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('ring'))
}`,...s.parameters?.docs?.source},description:{story:`pUC19c (INSDC L09137.2, 2,686 bp, its letters read from the recorded file) as rings: the plus strand's features
outermost, then the minus strand's, the restriction sites over their recognition sequences and a ruler; labels
outside with leaders, the name and length in the hole. Features are arrows by strand (plus to the end, minus to the
start), each with its arrowhead where it is wide enough. The linear detail under it follows the ring's window (the
sector on the rim): wheel or pan the detail and the window moves round the ring, across the origin too, where the
detail shows two pieces. bla and a primer site cross the origin, each one arc.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('detail-strip'), {
    navigators: 'include'
  })
}`,...c.parameters?.docs?.source},description:{story:`The ring and its linear detail with a strip of the whole construct over the detail: pan the detail over the origin
and the strip's window wraps in two pieces, a grip at each true end; drag either piece and the detail follows.`,...c.parameters?.docs?.description}}}})))()}u();export{c as DetailWithAStrip,s as Ring,l as __namedExportsOrder,o as default};