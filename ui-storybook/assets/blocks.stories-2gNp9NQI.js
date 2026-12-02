import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,t as n}from"./src-D4D9o02-.js";import{a as r,n as i,o as a,r as o,t as s}from"./edit-root-D-877zsy.js";import{n as c,t as l}from"./example-root-4abE7Iih.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),c(),r(),i(),u=e=>t.find(t=>t.id===e),d={title:`Examples/Complex/Blocks`},f={render:()=>l(u(`blocks`))},p={render:()=>l(u(`blocks-split`))},m={render:()=>l(u(`blocks-stacked`))},h={render:()=>l(u(`blocks-stacked-split`))},g={render:()=>l(u(`blocks-ring`))},_={render:()=>s({view:u(`blocks`),edits:[{label:`Bookmark the interface`,run:o},{label:`Split the copies`,run:e=>a(e,`complex`,`each`)},{label:`Merge the copies`,run:e=>a(e,`complex`,`merge`)}]})},v=[`Row`,`Split`,`Stacked`,`StackedSplit`,`OnARing`,`Editing`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('blocks'))
}`,...f.parameters?.docs?.source},description:{story:`PDB 1FIN: CDK2 and cyclin A as blocks in a row, the polymers first and the two ATPs after them as one-position
blocks; the two copies of the complex merged, each block labeled ×2. Each feature is drawn on its own chain's block
only; the interface residues of both copies under them. Zoom into a block: the others leave the view.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('blocks-split'))
}`,...p.parameters?.docs?.source},description:{story:`The copies split: a block a chain and a ligand.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('blocks-stacked'))
}`,...m.parameters?.docs?.source},description:{story:`A block a row of the tracks, aligned at their first residue, one zoom for all.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('blocks-stacked-split'))
}`,...h.parameters?.docs?.source},description:{story:`Stacked with the copies split: a row a chain, the two ATP chips on one row of their own.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('blocks-ring'))
}`,...g.parameters?.docs?.source},description:{story:`The blocks on a ring: a block an arc with a gap between, their labels outside with the features'.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => complexEditStory({
    view: view('blocks'),
    edits: [{
      label: 'Bookmark the interface',
      run: bookmarkInterface
    }, {
      label: 'Split the copies',
      run: s => setCopies(s, 'complex', 'each')
    }, {
      label: 'Merge the copies',
      run: s => setCopies(s, 'complex', 'merge')
    }]
  })
}`,..._.parameters?.docs?.source},description:{story:`The editing view: bookmark the interface (both sides' interface residues) as a ref, merge and split the copies, each
one patch; Undo and Redo walk them. Hover the merged block: every member lights.`,..._.parameters?.docs?.description}}}})))()}y();export{_ as Editing,g as OnARing,f as Row,p as Split,m as Stacked,h as StackedSplit,v as __namedExportsOrder,d as default};