import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./extension-entries-etXW83wg.js";import{n as r,o as i,r as a}from"./extension-story-voCz1ZuV.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{t(),a(),o={title:`Viewer/Extensions/Geometry export`,parameters:{layout:`fullscreen`}},s=n.geoExport,c=async e=>{await e.viewer.run(`view.export`),await e.tick();let t=await i(()=>[...e.host.querySelectorAll(`button`)].find(e=>e.textContent?.trim()===`Geometry`));t?.getAttribute(`aria-expanded`)===`false`&&t.click(),await e.tick(),t?.scrollIntoView({block:`nearest`})},l=r({entry:s,load:{fixture:`1cbs_full.bcif`},steps:c},[`check: Export, Geometry open: Format (glTF first: "What the canvas shows, as a 3D file…") and Export; no note that the extension is missing.`]),u=r({entry:s,load:{fixture:`1cbs_full.bcif`},width:`380px`,height:`720px`,steps:c},[`check: at 380 px the section fits; nothing overflows.`]),d=[`Section`,`Narrow`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  steps: open
}, ['check: Export, Geometry open: Format (glTF first: "What the canvas shows, as a 3D file…") and Export; no note that the extension is missing.'])`,...l.parameters?.docs?.source},description:{story:`The section: the formats and the options, Export the scene.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  width: '380px',
  height: '720px',
  steps: open
}, ['check: at 380 px the section fits; nothing overflows.'])`,...u.parameters?.docs?.source},description:{story:`Narrow: the sheet.`,...u.parameters?.docs?.description}}}})))()}f();export{u as Narrow,l as Section,d as __namedExportsOrder,o as default};