import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./extension-entries-etXW83wg.js";import{n as r,r as i}from"./extension-story-voCz1ZuV.js";var a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{t(),i(),a={title:`Viewer/Extensions/DNATCO`,parameters:{layout:`fullscreen`}},o=n.dnatco,s={example:`1bna_confal_pyramids.cif`},c=e=>async t=>{await t.plugin.extensions.load(`dnatco`),await t.viewer.run(`dnatco.show`,{structure:t.structure(),...e?{kind:e}:{}}),await t.tick()},l=r({entry:o,load:s,steps:c(`pyramids`)},[`check: a Confal Pyramids component added to 1BNA (Scene: Components), a pyramid between the base pairs of each step, colored by NtC class; one undo step.`]),u=r({entry:o,load:s,steps:c(`tube`)},[`check: an NtC Tube component along the backbone, colored by the class of each step.`]),d=r({entry:o,load:{fixture:`1crn.cif`},steps:c()},[`check: no component added; the stage's status pill says the file carries no NtC steps (the pickers grey the presets for it with "For nucleic acids whose file carries DNATCO’s NtC steps").`]),f=r({entry:o,load:s,width:`380px`,height:`720px`,steps:c(`pyramids`)},[`check: at 380 px the canvas and the panel fit; nothing overflows.`]),p=[`Pyramids`,`Tube`,`NoSteps`,`Narrow`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: bna,
  steps: show('pyramids')
}, ['check: a Confal Pyramids component added to 1BNA (Scene: Components), a pyramid between the base pairs of each step, colored by NtC class; one undo step.'])`,...l.parameters?.docs?.source},description:{story:`The confal pyramids over the double helix: a pyramid a step, colored by its conformer class.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: bna,
  steps: show('tube')
}, ['check: an NtC Tube component along the backbone, colored by the class of each step.'])`,...u.parameters?.docs?.source},description:{story:`The NtC tube.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    fixture: '1crn.cif'
  },
  steps: show()
}, ['check: no component added; the stage\\'s status pill says the file carries no NtC steps (the pickers grey the presets for it with "For nucleic acids whose file carries DNATCO’s NtC steps").'])`,...d.parameters?.docs?.source},description:{story:`A protein: no NtC steps in its file, the command refused with the reason.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: bna,
  width: '380px',
  height: '720px',
  steps: show('pyramids')
}, ['check: at 380 px the canvas and the panel fit; nothing overflows.'])`,...f.parameters?.docs?.source},description:{story:`Narrow: the sheet.`,...f.parameters?.docs?.description}}}})))()}m();export{f as Narrow,d as NoSteps,l as Pyramids,u as Tube,p as __namedExportsOrder,a as default};