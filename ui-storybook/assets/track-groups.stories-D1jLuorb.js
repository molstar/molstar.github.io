import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{m as t,t as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./example-root-4abE7Iih.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),a={title:`Features/Track groups`},o=e=>t.find(t=>t.id===e),s={render:()=>i(o(`groups`))},c={render:()=>i(o(`groups-open`))},l={render:()=>i(o(`groups-folded`))},u=[`Opening`,`AllOpen`,`AllFolded`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('groups'))
}`,...s.parameters?.docs?.source},description:{story:`The opening state the spec writes: Features open (a header line, its tracks indented), Variants folded to its
authored density track (shown only while folded), Signals folded to a strip a signal. Click a group's header to fold
or open it (not undone: a fold is the reader's); the section's menu has Collapse all and Expand all groups (Alt+Left
after one brings the folds back).`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('groups-open'))
}`,...c.parameters?.docs?.source},description:{story:"Every group open: each group's header line above its tracks, `trackGap` within a group and `groupGap` around it.",...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('groups-folded'))
}`,...l.parameters?.docs?.source},description:{story:`Every group folded to one row: its label column the header with a quiet count, its band the summary (Features' ranges
and secondary structure in one lane, Variants' density, Signals' three strips).`,...l.parameters?.docs?.description}}}})))()}d();export{l as AllFolded,c as AllOpen,s as Opening,u as __namedExportsOrder,a as default};