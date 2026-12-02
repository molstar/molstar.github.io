import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t,y as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./links-hover-oRPDhs5V.js";import{n as a,t as o}from"./example-root-4abE7Iih.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{t(),r(),a(),s=e=>n.find(t=>t.id===e),c={title:`Examples/p53/Structure`},l=[{provider:i,params:void 0}],u={render:()=>o(s(`structure`),{behaviors:l})},d={render:()=>o(s(`structure-split`),{behaviors:l})},f=[`Structure`,`CopiesSplit`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('structure'), {
    behaviors: LinksHoverOn
  })
}`,...u.parameters?.docs?.source},description:{story:`P04637 over PDB 2OCJ: the four copies of the DNA-binding domain merged into one block ×4, the zincs one chip ×4;
the ends (94–95, 290–312) unobserved and gray; the entity's helices and strands, each zinc's four ligands as arcs.
Hover R175 on P04637: it lights on the chains through SIFTS's map, and back. Hover the zinc's chip: C176, H179, C238
and C242 light (\`links.hover\`, on here); hover C176: the zinc lights.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('structure-split'), {
    behaviors: LinksHoverOn
  })
}`,...d.parameters?.docs?.source},description:{story:"The copies split: a block a chain, a chip a zinc; a hover carried through the alignment's map (`via`).",...d.parameters?.docs?.description}}}})))()}p();export{d as CopiesSplit,u as Structure,f as __namedExportsOrder,c as default};