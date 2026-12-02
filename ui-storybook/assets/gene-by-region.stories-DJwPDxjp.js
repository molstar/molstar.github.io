import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t,y as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./example-root-4abE7Iih.js";async function a(e){await e.runCommand(`address.focus`,{address:o})}var o;function s(){return(s=e((()=>{o=`/data/tp53-region/(range :from 2000 :to 3500)`})))()}var c,l,u,d;function f(){return(f=e((()=>{t(),r(),s(),c=n.find(e=>e.id===`gene-by-region`),l={title:`Examples/p53/Gene by region`},u={render:()=>i(c,{opening:a})},d=[`GeneByRegion`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view, {
    opening: openOnRegion
  })
}`,...u.parameters?.docs?.source},description:{story:`The region read region by region with a delay: transcripts arrive as dynamic nodes, TP53's with their domains. It
opens on a region of the gene, so the toolbar's Back (to the whole gene) and Forward move; each is disabled, with its
reason as its tooltip, while there is no view to go to.`,...u.parameters?.docs?.description}}}})))()}f();export{u as GeneByRegion,d as __namedExportsOrder,l as default};