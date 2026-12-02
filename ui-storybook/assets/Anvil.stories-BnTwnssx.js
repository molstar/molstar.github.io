import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./extension-entries-etXW83wg.js";import{i as r,n as i,r as a}from"./extension-story-voCz1ZuV.js";async function o(e,t){let n=await r(e,l);t&&n?.click(),await e.tick()}var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{t(),a(),s={title:`Viewer/Extensions/ANVIL`,parameters:{layout:`fullscreen`}},c=n.anvil,l=`anvil.row.membrane`,u=[`check: Other, opened: "Membrane" with the layers icon, its line "Loads when opened" until the part loads; nothing is computed until it is shown.`],d=i({entry:c,load:{fixture:`1cbs_full.bcif`},steps:e=>o(e,!1)},[...u,`check: the extension is a stub here: the row is its declaration until it is first used.`]),f=i({entry:c,load:{fixture:`1cbs_full.bcif`},steps:e=>o(e,!0)},[...u,`check: the inspector says "Show places the membrane around the protein: computed here with ANVIL, it may take a moment."; no network.`]),p=i({entry:c,load:{fixture:`1cbs_full.bcif`},steps:async e=>{await o(e,!0),await e.plugin.extensions.load(`anvil`),await e.viewer.run(`anvil.show`,{structure:e.structure()}),await e.plugin.settle(),await e.tick()}},[...u,`check: the membrane's two planes drawn about the protein; the row's eye on; the inspector: "Membrane 20 Å thick", Planes, Rims, Dashed rims, Opacity, Fit and Select embedded residues; a "Membrane Orientation" node under Extras.`]),m=i({entry:c,load:{fixture:`1cbs_full.bcif`},width:`380px`,height:`720px`,steps:async e=>{await e.viewer.run(`view.open`,{view:`scene`}),await e.plugin.extensions.load(`anvil`),await e.viewer.run(`anvil.show`,{structure:e.structure()}),await e.tick()}},[`check: at 380 px the Scene sheet and the canvas fit, the membrane drawn about the protein; nothing overflows.`]),h=[`Row`,`Picked`,`Shown`,`Narrow`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  steps: c => toTheRow(c, false)
}, [...row, 'check: the extension is a stub here: the row is its declaration until it is first used.'])`,...d.parameters?.docs?.source},description:{story:`The row of a protein structure, the part not yet loaded.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  steps: c => toTheRow(c, true)
}, [...row, 'check: the inspector says "Show places the membrane around the protein: computed here with ANVIL, it may take a moment."; no network.'])`,...f.parameters?.docs?.source},description:{story:`Picked: the row's body, the part loaded.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  steps: async c => {
    await toTheRow(c, true);
    await c.plugin.extensions.load('anvil');
    await c.viewer.run('anvil.show', {
      structure: c.structure()
    });
    await c.plugin.settle();
    await c.tick();
  }
}, [...row, 'check: the membrane\\'s two planes drawn about the protein; the row\\'s eye on; the inspector: "Membrane 20 Å thick", Planes, Rims, Dashed rims, Opacity, Fit and Select embedded residues; a "Membrane Orientation" node under Extras.'])`,...p.parameters?.docs?.source},description:{story:`Shown: the membrane placed by the algorithm and drawn around the protein.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1cbs_full.bcif'
  },
  width: '380px',
  height: '720px',
  steps: async c => {
    await c.viewer.run('view.open', {
      view: 'scene'
    });
    await c.plugin.extensions.load('anvil');
    await c.viewer.run('anvil.show', {
      structure: c.structure()
    });
    await c.tick();
  }
}, ['check: at 380 px the Scene sheet and the canvas fit, the membrane drawn about the protein; nothing overflows.'])`,...m.parameters?.docs?.source},description:{story:`Narrow: the sheet (the tree shows three rows at a time there, so the membrane is placed by the command).`,...m.parameters?.docs?.description}}}})))()}g();export{m as Narrow,f as Picked,d as Row,p as Shown,h as __namedExportsOrder,s as default};