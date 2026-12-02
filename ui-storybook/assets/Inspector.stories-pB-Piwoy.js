import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{J as r}from"./registry-CwTs2_wf.js";import{n as i,r as a,t as o}from"./jsx-runtime-DeFC4CPr.js";import{a as s,i as c,n as l,s as u,t as d}from"./support-CirYzH7h.js";import{i as f,n as p,r as m,t as h}from"./inspector-C4XNStqV.js";var g,_,v,y,b;function x(){return(x=e((()=>{n(),f(),s(),o(),g={title:`Viewer/Design/Patterns/Inspector`,parameters:{layout:`fullscreen`}},_=[`B3: the title names the node (Polymer), its kind muted after it (Representation), the eye the header’s action; nothing above the identity.`,`styles §8.5: the facts line is a plain row (no slot): its label then its muted facts, on the text column.`,`styles §5 (captions), B1: a strip of shortcuts sits under a caption naming its value (Type Cartoon, Color Chain ID); its icons and tiles carry no label of their own.`,`B3: the quick section holds only the few custom controls used most (type, color, opacity; a volume’s level and slice plane); every other param is the form’s, below.`,`styles §4.1: the type strip is Segmented lg (32 px segments, 20 px icons), md at the narrowest width.`,`styles §6 (picked tiles): swatches 32 × 24 in the controls’ shape, the picked one ringed concentrically, two units apart.`,`styles §6: the Uniform tile is painted with its color; a press picks it and opens ColorPicker in a Popover over the panel’s column, Escape back to the tile; nothing above moves.`,`styles §8.2: every block without a label of its own (a strip, a caption, the plot) takes .msui-block: on the text column.`,`B3: the full form: a select per choice (Type, Color theme, Size theme) with its params button opening that choice’s params in place.`,`styles §5: one label column for the whole form; a group (Visuals) indents a form level and keeps the value column; a number’s unit after it (Å, %).`,`styles §8.3: a section’s action is in its well (ActionFooter): Set defaults at its start, Apply (the one accent) at its end, on the trailing column.`,`B3: a fold’s meta is muted and terse: “1 changed”, nothing when none.`,`styles §8.5, B5: a level’s color is a ColorTile in its row’s slot; a press opens ColorPicker in a Popover covering the panel’s column (styles §6).`,`B2: blocks two units apart (ViewStack), rows 24, controls 20; nothing touches.`],v={render:()=>u(()=>i(l,{rules:_,children:()=>{let e,n;return e=i(d,{height:860,children:i(c,{title:`Polymer`,kind:`Representation`,actions:()=>i(h,{hidden:new t(!1)}),view:()=>i(m,{clipOpen:!0,column:()=>e})})}),n=i(d,{width:180,height:860,children:i(c,{title:`Polymer`,kind:`Representation`,actions:()=>i(h,{hidden:new t(!0)}),view:()=>i(m,{narrow:!0,column:()=>n})})}),a(r,{children:[e,n]})}}))},y={name:`A level`,render:()=>u(()=>i(l,{rules:_,children:()=>{let e,n=i(d,{height:560,children:i(c,{title:`Isosurface`,kind:`Volume representation`,actions:()=>i(h,{hidden:new t(!1)}),view:()=>i(p,{column:()=>e})})});e=n;let o,s=i(d,{height:560,children:i(c,{title:`Isosurface`,kind:`Volume representation`,actions:()=>i(h,{hidden:new t(!1)}),view:()=>i(p,{column:()=>o,pickerOpen:!0})})});return o=s,a(r,{children:[n,s]})}}))},b=[`Representation`,`Level`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => pattern(() => <Page rules={rules}>
        {() => {
      let wide: HTMLElement | undefined;
      let narrow: HTMLElement | undefined;
      wide = <Docked height={860}>
              <View title="Polymer" kind="Representation" actions={() => <HeaderEye hidden={new State(false)} />} view={() => <ReprInspector clipOpen column={() => wide} />} />
            </Docked> as HTMLElement;
      narrow = <Docked width={NarrowWidth} height={860}>
              <View title="Polymer" kind="Representation" actions={() => <HeaderEye hidden={new State(true)} />} view={() => <ReprInspector narrow column={() => narrow} />} />
            </Docked> as HTMLElement;
      return <>
              {wide}
              {narrow}
            </>;
    }}
      </Page>)
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'A level',
  render: () => pattern(() => <Page rules={rules}>
        {() => {
      let docked: HTMLElement | undefined;
      const panel = <Docked height={560}>
              <View title="Isosurface" kind="Volume representation" actions={() => <HeaderEye hidden={new State(false)} />} view={() => <LevelInspector column={() => docked} />} />
            </Docked> as HTMLElement;
      docked = panel;
      let docked2: HTMLElement | undefined;
      const opened = <Docked height={560}>
              <View title="Isosurface" kind="Volume representation" actions={() => <HeaderEye hidden={new State(false)} />} view={() => <LevelInspector column={() => docked2} pickerOpen />} />
            </Docked> as HTMLElement;
      docked2 = opened;
      return <>
              {panel}
              {opened}
            </>;
    }}
      </Page>)
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as Level,v as Representation,b as __namedExportsOrder,g as default};