import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n,t as r}from"./jsx-runtime-DeFC4CPr.js";import{a as i,n as a,s as o}from"./support-CirYzH7h.js";import{c as s,d as c}from"./data-DtWjEBOX.js";import{i as l,s as u}from"./scene-VFAc89dz.js";import{n as d,t as f}from"./panel-Dj1-XNxi.js";var p,m,h,g;function _(){return(_=e((()=>{s(),d(),u(),i(),r(),p={title:`Viewer/Design/Patterns/Command menu`,parameters:{layout:`fullscreen`}},m=[`ux-principles 3: a family of commands opens the command menu at its group (Preset → Preset’s commands, Quality its subgroup); Escape on an empty search steps out to every command.`,`commands §5: the menu is a modal over its positioned container (the stage), centred, the content behind it visible; it never moves with its button.`,`styles §8.2: the menu’s rows, its head and a command’s own form share one text column (the head’s content start).`,`styles §4.1: icons in a menu are 12 px in the 16 px slot; a disabled command is greyed with its reason (Membrane).`,`B5: disabled says why: greyed with its reason, never hidden when it is the expected action.`],h={name:`At a group`,render:()=>o(()=>t(a,{rules:m,children:()=>{let e,r=n(`div`,{"data-pattern-stage":``,style:`position: relative; display: flex; width: 760px; height: 560px; background: var(--msui-surface-sunken); box-shadow: inset 0 0 0 1px var(--msui-line);`,children:[t(`div`,{style:`flex: 1; min-width: 0;`}),t(f,{scene:new l(c(),{open:[`s1`,`s1-components`]}),height:560,inspectorHeight:200,stage:()=>e,menuOpen:!0})]});return e=r,r}}))},g=[`AtAGroup`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'At a group',
  render: () => pattern(() => <Page rules={rules}>
        {() => {
      let stage: HTMLElement | undefined;
      const el = <div data-pattern-stage="" style="position: relative; display: flex; width: 760px; height: 560px; background: var(--msui-surface-sunken); box-shadow: inset 0 0 0 1px var(--msui-line);">
              <div style="flex: 1; min-width: 0;" />
              <ScenePanel scene={new PatternScene(structureNodes(), {
          open: ['s1', 's1-components']
        })} height={560} inspectorHeight={200} stage={() => stage} menuOpen />
            </div> as HTMLElement;
      stage = el;
      return el;
    }}
      </Page>)
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as AtAGroup,g as __namedExportsOrder,p as default};