import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,t as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./example-root-4abE7Iih.js";import{r as a,t as o}from"./openings-BME2q-yp.js";var s,c,l,u;function d(){return(d=e((()=>{n(),r(),o(),s=e=>t.find(t=>t.id===e),c={title:`Features/Region reads/Zoom in`},l={render:()=>i(s(`zoom-in`),{stacked:!0,opening:a})},u=[`ZoomInToRead`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('zoom-in'), {
    stacked: true,
    opening: openEmpty
  })
}`,...l.parameters?.docs?.source},description:{story:`Two bands the view opens on at 400 to 700 kb. The genotypes (served at their items’ level alone) are past what a view
asks the store for even at the coarsest level: the band is hatched and says “Zoom in to read: ⌘/Ctrl+scroll, or +” (an info issue
in the status line), nothing is read and no wait resolves it; zoom in to a stretch of about 20 kb and it is read. The
links have no end in the stretch in view: nothing is drawn, no arc and no placeholder (a bin with nothing in it is not
data waiting). Pan left to the first 200 kb and the arcs are there (EC-169, EC-208).`,...l.parameters?.docs?.description}}}})))()}d();export{l as ZoomInToRead,u as __namedExportsOrder,c as default};