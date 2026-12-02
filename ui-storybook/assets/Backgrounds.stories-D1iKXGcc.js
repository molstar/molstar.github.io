import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./extension-entries-etXW83wg.js";import{n as r,r as i}from"./extension-story-voCz1ZuV.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{t(),i(),a={title:`Viewer/Extensions/Backgrounds`,parameters:{layout:`fullscreen`}},o=n.backgrounds,s=async e=>{await e.viewer.run(`view.open`,{view:`core.tab.settings`,section:`canvas`}),await e.tick()},c=r({entry:o,load:{fixture:`1cbs_full.bcif`},steps:s},[`check: Canvas › Background open: Color, Transparent and Presets (reading "Off", Environment "Off"); the Presets menu lists Off, Light Radial Gradient, Normal Cells Image and Purple Nebula Skybox.`]),l=r({entry:o,load:{fixture:`1cbs_full.bcif`},steps:async e=>{await s(e);let t=e.plugin.models.canvas?.backgroundStyles.value.find(e=>e.id===`backgrounds.nebula`);t&&await e.viewer.run(`canvas.set`,{look:{background:{style:t.style}}}),await e.tick()}},[`check: Presets reads "Purple Nebula Skybox" with Environment "Skybox"; the nebula (purple, dark) drawn behind the structure and turning with the camera.`]),u=r({entry:o,load:{fixture:`1cbs_full.bcif`},width:`380px`,height:`720px`,steps:s},[`check: at 380 px the presets and the params fit; nothing overflows.`]),d=[`Presets`,`Skybox`,`Narrow`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  steps: toCanvas
}, ['check: Canvas › Background open: Color, Transparent and Presets (reading "Off", Environment "Off"); the Presets menu lists Off, Light Radial Gradient, Normal Cells Image and Purple Nebula Skybox.'])`,...c.parameters?.docs?.source},description:{story:`Settings › Canvas › Background: the presets.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  steps: async c => {
    await toCanvas(c);
    const style = c.plugin.models.canvas?.backgroundStyles.value.find(s => s.id === 'backgrounds.nebula');
    if (style) await c.viewer.run('canvas.set', {
      look: {
        background: {
          style: style.style
        }
      }
    });
    await c.tick();
  }
}, ['check: Presets reads "Purple Nebula Skybox" with Environment "Skybox"; the nebula (purple, dark) drawn behind the structure and turning with the camera.'])`,...l.parameters?.docs?.source},description:{story:`A style applied: the Purple Nebula skybox behind the structure.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  width: '380px',
  height: '720px',
  steps: toCanvas
}, ['check: at 380 px the presets and the params fit; nothing overflows.'])`,...u.parameters?.docs?.source},description:{story:`Narrow: the sheet.`,...u.parameters?.docs?.description}}}})))()}f();export{u as Narrow,c as Presets,l as Skybox,d as __namedExportsOrder,a as default};