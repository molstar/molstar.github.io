import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./extension-entries-etXW83wg.js";import{n as r,r as i}from"./extension-story-voCz1ZuV.js";async function a(e){await e.tick(),await e.viewer.run(`view.open`,{view:`kinemage`}),await e.tick()}var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{t(),i(),o={title:`Viewer/Extensions/Kinemage`,parameters:{layout:`fullscreen`}},s=n.kinemage,c={example:`1crn.kin`},l=[`check: the rail has a "Kinemage" tab (shapes icon) only since the file loaded; its panel: Next frame, then "1crn.cif 3 groups · 5 masters · 4 views" with Views (4 saved), Frames ("1crn · 1 of 2": 1crn with 3 subgroups, CA trace hidden), Masters ("5 of 5 on") and SG dots, each row with an eye where it shows or hides something, and its "…".`],u=r({entry:s,load:c,steps:a},[`check: the kinemage of crambin drawn as vector lines (white and cyan) with dotted spheres (gold) at three places; the format was a stub until this file.`,...l]),d=r({entry:s,load:c,steps:async e=>{await a(e),await e.viewer.run(`kinemage.next-frame`,{}),await e.viewer.run(`kinemage.set-master`,{name:`sidechain`,on:!1}),await e.viewer.run(`kinemage.go-to-view`,{view:`Disulfide Cys3-Cys40`}),await e.tick()}},[...l,`check: Frames reads "CA trace · 2 of 2" (the pink Cα trace drawn, the full model hidden); Masters "4 of 5 on", sidechain's eye off and its row dimmed; the camera close on the Cys3–Cys40 disulfide, orthographic.`]),f=r({entry:s,load:c,width:`380px`,height:`720px`,steps:a},[`check: at 380 px the Kinemage panel as the sheet and the canvas fit; nothing overflows.`]),p=[`Opened`,`Stepped`,`Narrow`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load,
  steps: toThePanel
}, ['check: the kinemage of crambin drawn as vector lines (white and cyan) with dotted spheres (gold) at three places; the format was a stub until this file.', ...panel])`,...u.parameters?.docs?.source},description:{story:`A kinemage file opened as a person's file: its panel.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load,
  steps: async c => {
    await toThePanel(c);
    await c.viewer.run('kinemage.next-frame', {});
    await c.viewer.run('kinemage.set-master', {
      name: 'sidechain',
      on: false
    });
    await c.viewer.run('kinemage.go-to-view', {
      view: 'Disulfide Cys3-Cys40'
    });
    await c.tick();
  }
}, [...panel, 'check: Frames reads "CA trace · 2 of 2" (the pink Cα trace drawn, the full model hidden); Masters "4 of 5 on", sidechain\\'s eye off and its row dimmed; the camera close on the Cys3–Cys40 disulfide, orthographic.'])`,...d.parameters?.docs?.source},description:{story:`Stepped: the next frame, a master off, a view gone to.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load,
  width: '380px',
  height: '720px',
  steps: toThePanel
}, ['check: at 380 px the Kinemage panel as the sheet and the canvas fit; nothing overflows.'])`,...f.parameters?.docs?.source},description:{story:`Narrow: the sheet.`,...f.parameters?.docs?.description}}}})))()}m();export{f as Narrow,u as Opened,d as Stepped,p as __namedExportsOrder,o as default};