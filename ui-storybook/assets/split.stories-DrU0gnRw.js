import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./jsx-runtime-DeFC4CPr.js";import{m as r,u as i}from"./layout-nWfw6grk.js";import{l as a,s as o}from"./support-CYVrEnc0.js";import{n as s,t as c}from"./demo-CVsie5f-.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{o(),r(),s(),n(),l={title:`Stage/Split`,parameters:{layout:`fullscreen`}},u=(e={})=>({render:()=>a(()=>t(c,{options:e}))}),d=(e,t)=>i(e.layout.value,t).group.id,f=u({setup:e=>e.show(`stage`,{key:`b`})}),p=u({setup:e=>{e.show(`stage`,{key:`b`}),e.show(`stage`,{key:`c`,target:{kind:`edge`,of:`content`,side:`bottom`}}),e.show(`stage`,{key:`d`,target:{kind:`edge`,of:d(e,`stage#b`),side:`bottom`}})}}),m=u({setup:e=>{e.show(`stage`,{key:`b`}),e.show(`stage`,{key:`c`}),e.show(`stage`,{key:`d`}),e.arrangeGrid()}}),h=u({setup:e=>e.show(`sequence`)}),g=u({top:`overlay`,setup:e=>e.show(`sequence`)}),_=u({setup:e=>{e.show(`home`),e.show(`panel`)}}),v=u({setup:e=>{e.show(`stage`,{key:`b`}),e.show(`panel`),e.maximize(`stage#b`)}}),y=u({setup:e=>{e.show(`stage`,{key:`b`}),e.float(`stage#b`)}}),b=u({toolbars:`shared`,setup:e=>e.show(`stage`,{key:`b`})}),x=u({toolbars:`mixed`,setup:e=>e.show(`stage`,{key:`b`})}),S=u({activeOnly:!0,setup:e=>{e.show(`stage`,{key:`b`}),e.show(`stage`,{key:`c`}),e.show(`stage`,{key:`d`}),e.arrangeGrid()}}),C=[`SideBySide`,`Quad`,`Grid`,`SequenceDocked`,`SequenceOverlay`,`PanelBeside`,`Maximized`,`StageInWindow`,`ToolbarShared`,`ToolbarMixed`,`ToolbarActiveOnly`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`splitStory({
  setup: s => s.show('stage', {
    key: 'b'
  })
})`,...f.parameters?.docs?.source},description:{story:`Two stages side by side: the app's (Stage A) and a stage view (Stage B), each with its own toolbar.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`splitStory({
  setup: s => {
    s.show('stage', {
      key: 'b'
    });
    s.show('stage', {
      key: 'c',
      target: {
        kind: 'edge',
        of: 'content',
        side: 'bottom'
      }
    });
    s.show('stage', {
      key: 'd',
      target: {
        kind: 'edge',
        of: paneOf(s, 'stage#b'),
        side: 'bottom'
      }
    });
  }
})`,...p.parameters?.docs?.source},description:{story:`Four stages placed one by one: two columns, each with its own line (drag one: the other column stays).`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`splitStory({
  setup: s => {
    s.show('stage', {
      key: 'b'
    });
    s.show('stage', {
      key: 'c'
    });
    s.show('stage', {
      key: 'd'
    });
    s.arrangeGrid();
  }
})`,...m.parameters?.docs?.source},description:{story:"The same four as a grid (a pane's menu: Arrange as a grid, `view.grid-panes`): equal cells, lined up; drag the\nline across and both columns follow. Split or close a pane and it is no grid any more.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`splitStory({
  setup: s => s.show('sequence')
})`,...h.parameters?.docs?.source},description:{story:"The sequence docked above the stage (the shell's `top: 'split'`): a pane of its own, resizable.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`splitStory({
  top: 'overlay',
  setup: s => s.show('sequence')
})`,...g.parameters?.docs?.source},description:{story:"The sequence over the stage's top (`top: 'overlay'`): in the stage's band slot, the canvas running under it.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`splitStory({
  setup: s => {
    s.show('home');
    s.show('panel');
  }
})`,..._.parameters?.docs?.source},description:{story:`A panel beside the stage, and the right column as it was.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`splitStory({
  setup: s => {
    s.show('stage', {
      key: 'b'
    });
    s.show('panel');
    s.maximize('stage#b');
  }
})`,...v.parameters?.docs?.source},description:{story:"One pane maximized (its menu's Maximize, `view.maximize-pane`): the others away and paused; Escape brings them back.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`splitStory({
  setup: s => {
    s.show('stage', {
      key: 'b'
    });
    s.float('stage#b');
  }
})`,...y.parameters?.docs?.source},description:{story:`A stage in a window: detached, its own chrome; docked back beside the app's stage, its state is kept.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`splitStory({
  toolbars: 'shared',
  setup: s => s.show('stage', {
    key: 'b'
  })
})`,...b.parameters?.docs?.source},description:{story:`One toolbar shared by the panes, over the main area: it acts on the active pane (press a pane; it is ringed).`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`splitStory({
  toolbars: 'mixed',
  setup: s => s.show('stage', {
    key: 'b'
  })
})`,...x.parameters?.docs?.source},description:{story:`Mixed: each pane its camera tools, the view tools once over the main area.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`splitStory({
  activeOnly: true,
  setup: s => {
    s.show('stage', {
      key: 'b'
    });
    s.show('stage', {
      key: 'c'
    });
    s.show('stage', {
      key: 'd'
    });
    s.arrangeGrid();
  }
})`,...S.parameters?.docs?.source},description:{story:"A toolbar only on the active stage: the layout gives each pane its status (`ctx.pane`: active, hovered, focused), and\neach stage shows its toolbar from it (`toolbarShown`). Hover a pane, or press it; the others' toolbars fade out.",...S.parameters?.docs?.description}}}})))()}w();export{m as Grid,v as Maximized,_ as PanelBeside,p as Quad,h as SequenceDocked,g as SequenceOverlay,f as SideBySide,y as StageInWindow,S as ToolbarActiveOnly,x as ToolbarMixed,b as ToolbarShared,C as __namedExportsOrder,l as default};