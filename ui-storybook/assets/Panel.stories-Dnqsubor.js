import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{J as t}from"./registry-CwTs2_wf.js";import{n,r,t as i}from"./jsx-runtime-DeFC4CPr.js";import{a,n as o,s}from"./support-CirYzH7h.js";import{c,d as l,u}from"./data-DtWjEBOX.js";import{i as d,s as f}from"./scene-VFAc89dz.js";import{n as p,t as m}from"./panel-Dj1-XNxi.js";var h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{c(),p(),f(),a(),i(),h={title:`Viewer/Design/Patterns/Panel`,parameters:{layout:`fullscreen`}},g=[`styles §8.4: header → the toolbar for the whole view → the content; one scroll per frame, never a scroll in a scroll.`,`shell §3.1: a fill view holding frames (the tree over the inspector) pads nothing; each frame pads once and scrolls to the view’s edge, its scrollbar in the side padding.`,`styles §8.2: text on one column (view pad 6 + inner 8 = 14): the title, the toolbar’s first icon, the rows’ icons, the inspector’s title.`,`styles §8.2: trailing controls end on one column (18 from the edge): the header ✕’s icon, the toolbar’s last icon, the rows’ “…”, the inspector’s eye.`,`styles §8.2: a labelled button at a toolbar’s start and a search field are the toolbar’s own children (never wrapped): their box at the block edge, the icon or text on the column.`,`styles §8.5: actions on hover (the eye, “…”); a state always shows (the eye of a hidden row: rowState; the palette mark: not a button).`,`tree §2: a row that opens has its chevron in the slot, a leaf its kind icon; Loading… is a busy line, Show all (N) a row like the others (B6).`,`styles §8.3: the title 14 strong; the kind sm muted, dropped under 240 px before the title fades.`,`styles §8.4: a view works at 280 (new group) and down to 180 (the least): labels never cut, names fade.`,`styles §6: the popover from the toolbar’s gear covers its column (the panel).`],_=e=>new d(l(),e),v=[`s1`,`s1-components`,`s1-polymer`,`s1-ligand`,`s1-ions`,`s1-entities`],y={name:`Nothing picked`,render:()=>s(()=>n(o,{rules:g,children:()=>n(m,{height:800,scene:_({open:[`s1`,`s1-components`,`s1-ions`,`s1-entities`],hidden:[`s1-water`]})})}))},b={name:`A node picked`,render:()=>s(()=>n(o,{rules:g,children:()=>n(m,{scene:_({open:v,hidden:[`s1-water`],picked:`s1-polymer-cartoon`})})}))},x={name:`A long tree`,render:()=>s(()=>n(o,{rules:g,children:()=>n(m,{height:560,inspectorHeight:240,scene:new d(u(),{open:[`s1`,`s2`,`s3`,`s4`,`s5`,`s6`,`s1-components`,`s2-components`,`s3-components`],picked:`s2`})})}))},S={render:()=>s(()=>n(o,{rules:g,children:()=>n(m,{width:180,scene:_({open:v,hidden:[`s1-water`],picked:`s1-polymer-cartoon`})})}))},C={name:`Search and options`,render:()=>s(()=>n(o,{rules:g,children:()=>r(t,{children:[n(m,{scene:_({open:v}),searching:!0}),n(m,{scene:_({open:v}),optionsOpen:!0})]})}))},w=[`NothingPicked`,`NodePicked`,`LongTree`,`Narrow`,`SearchAndOptions`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Nothing picked',
  render: () => pattern(() => <Page rules={rules}>
        {() => <ScenePanel height={800} scene={scene({
      open: ['s1', 's1-components', 's1-ions', 's1-entities'],
      hidden: ['s1-water']
    })} />}
      </Page>)
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'A node picked',
  render: () => pattern(() => <Page rules={rules}>
        {() => <ScenePanel scene={scene({
      open,
      hidden: ['s1-water'],
      picked: 's1-polymer-cartoon'
    })} />}
      </Page>)
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'A long tree',
  render: () => pattern(() => <Page rules={rules}>
        {() => <ScenePanel height={560} inspectorHeight={240} scene={new PatternScene(longScene(), {
      open: ['s1', 's2', 's3', 's4', 's5', 's6', 's1-components', 's2-components', 's3-components'],
      picked: 's2'
    })} />}
      </Page>)
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => pattern(() => <Page rules={rules}>
        {() => <ScenePanel width={NarrowWidth} scene={scene({
      open,
      hidden: ['s1-water'],
      picked: 's1-polymer-cartoon'
    })} />}
      </Page>)
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Search and options',
  render: () => pattern(() => <Page rules={rules}>
        {() => <>
            <ScenePanel scene={scene({
        open
      })} searching />
            <ScenePanel scene={scene({
        open
      })} optionsOpen />
          </>}
      </Page>)
}`,...C.parameters?.docs?.source}}}})))()}T();export{x as LongTree,S as Narrow,b as NodePicked,y as NothingPicked,C as SearchAndOptions,w as __namedExportsOrder,h as default};