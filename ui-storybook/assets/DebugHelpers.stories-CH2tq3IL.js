import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./extension-entries-etXW83wg.js";import{n as r,o as i,r as a}from"./extension-story-voCz1ZuV.js";async function o(e,t){await e.viewer.run(`view.open`,{view:`core.tab.settings`}),await e.tick();let n=await i(()=>[...e.host.querySelectorAll(`button`)].find(e=>e.textContent?.trim()===`Debug helpers`));t&&n?.getAttribute(`aria-expanded`)===`false`&&n.click(),await e.tick(),n?.scrollIntoView({block:`nearest`})}var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),a(),s={title:`Viewer/Extensions/Debug helpers`,parameters:{layout:`fullscreen`}},c=n.debugHelpers,l=[`check: Settings, after Behaviors: "Debug helpers" is a section of the preferences, a form in its body.`],u=r({entry:c,load:{fixture:`1cbs_full.bcif`},steps:e=>o(e,!1)},[...l,`check: folded, with nothing drawn; the helpers are not loaded until it is opened.`]),d=r({entry:c,load:{fixture:`1cbs_full.bcif`},steps:e=>o(e,!0)},[...l,`check: the form lists the eight helpers (scene, visible scene, object and instance bounding spheres, clip objects, mesh normals, image edges, direct volume edges), each off.`]),f=r({entry:c,load:{fixture:`1cbs_full.bcif`},steps:async e=>{await o(e,!0),await e.viewer.run(`debug-helpers.set`,{sceneBoundingSpheres:!0,objectBoundingSpheres:!0}),await e.tick()}},[...l,`check: the scene's bounding sphere and each object's drawn as wire spheres over the structure; their switches on in the form.`]),p=r({entry:c,load:{fixture:`1cbs_full.bcif`},width:`380px`,height:`720px`,steps:e=>o(e,!0)},[...l,`check: at 380 px the form fits; nothing overflows.`]),m=[`Folded`,`Open`,`SpheresOn`,`Narrow`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  steps: c => toSection(c, false)
}, [...common, 'check: folded, with nothing drawn; the helpers are not loaded until it is opened.'])`,...u.parameters?.docs?.source},description:{story:`Folded: the section among the others.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  steps: c => toSection(c, true)
}, [...common, 'check: the form lists the eight helpers (scene, visible scene, object and instance bounding spheres, clip objects, mesh normals, image edges, direct volume edges), each off.'])`,...d.parameters?.docs?.source},description:{story:`Open: the form of the helpers.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  steps: async c => {
    await toSection(c, true);
    await c.viewer.run('debug-helpers.set', {
      sceneBoundingSpheres: true,
      objectBoundingSpheres: true
    });
    await c.tick();
  }
}, [...common, "check: the scene's bounding sphere and each object's drawn as wire spheres over the structure; their switches on in the form."])`,...f.parameters?.docs?.source},description:{story:`Two helpers on: the scene's and the objects' bounding spheres drawn.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  width: '380px',
  height: '720px',
  steps: c => toSection(c, true)
}, [...common, 'check: at 380 px the form fits; nothing overflows.'])`,...p.parameters?.docs?.source},description:{story:`Narrow: the sheet.`,...p.parameters?.docs?.description}}}})))()}h();export{u as Folded,p as Narrow,d as Open,f as SpheresOn,m as __namedExportsOrder,s as default};