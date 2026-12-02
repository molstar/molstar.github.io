import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{lt as t,s as n}from"./registry-CwTs2_wf.js";import{n as r,r as i}from"./state-C4ROSwJx.js";import{n as a,r as o,t as s}from"./jsx-runtime-DeFC4CPr.js";import{i as c,n as l}from"./context-menu-WbOtJ6D6.js";import{n as u,t as d}from"./tooltip-BbqNqSrv.js";import{l as f,s as p}from"./support-CYVrEnc0.js";function m(e){let n=i(`nothing yet`),r;return o(`div`,{ref:e=>{r=e,t(u(e))},children:[a(`div`,{style:g,onContextMenu:t=>{t.preventDefault(),c(r,{x:t.clientX,y:t.clientY},e.items(e=>n.set(e)))},children:e.hint}),o(`p`,{style:`margin: 0 var(--msui-space-4); color: var(--msui-text-muted);`,children:[`ran: `,n]})]})}var h,g,_,v,y;function b(){return(b=e((()=>{n(),p(),r(),d(),l(),s(),h={title:`Components/Context menu`},g=`display: grid; place-items: center; height: 240px; margin: var(--msui-space-4); border-radius: var(--msui-radius-lg); background: var(--msui-surface); color: var(--msui-text-muted);`,_={render:()=>f(()=>a(m,{hint:`Right-click here`,items:e=>[{id:`focus`,label:`Focus`,icon:`scan`,shortcut:`F`,run:()=>e(`Focus`)},{id:`hide`,label:`Hide`,icon:`eye-off`,shortcut:`H`,run:()=>e(`Hide`)},{id:`snapshot`,label:`Take a snapshot`,icon:`camera`,run:()=>e(`Snapshot`)},{id:`measure`,label:`Measure`,run:()=>e(`Measure`)},{id:`remove`,label:`Remove`,icon:`trash-2`,disabled:`Nothing selected`,run:()=>e(`Remove`)}]}))},v={render:()=>f(()=>a(m,{hint:`Right-click here`,items:e=>[{id:`copy`,label:`Copy`,shortcut:`⌘C`,run:()=>e(`Copy`)},{id:`paste`,label:`Paste`,shortcut:`⌘V`,run:()=>e(`Paste`)},{id:`select-all`,label:`Select all`,shortcut:`⌘A`,run:()=>e(`Select all`)}]}))},y=[`WithIcons`,`Plain`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Area hint="Right-click here" items={ran => [{
    id: 'focus',
    label: 'Focus',
    icon: 'scan',
    shortcut: 'F',
    run: () => ran('Focus')
  }, {
    id: 'hide',
    label: 'Hide',
    icon: 'eye-off',
    shortcut: 'H',
    run: () => ran('Hide')
  }, {
    id: 'snapshot',
    label: 'Take a snapshot',
    icon: 'camera',
    run: () => ran('Snapshot')
  }, {
    id: 'measure',
    label: 'Measure',
    run: () => ran('Measure')
  }, {
    id: 'remove',
    label: 'Remove',
    icon: 'trash-2',
    disabled: 'Nothing selected',
    run: () => ran('Remove')
  }]} />)
}`,..._.parameters?.docs?.source},description:{story:`A right-click opens it at the pointer (flipped at the window's edges). Rows are list rows: an icon slot on the inset
(kept empty for an item without an icon), the label after it, the key ending on the inner padding. A disabled item
shows why in its tooltip; the arrows skip it.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Area hint="Right-click here" items={ran => [{
    id: 'copy',
    label: 'Copy',
    shortcut: '⌘C',
    run: () => ran('Copy')
  }, {
    id: 'paste',
    label: 'Paste',
    shortcut: '⌘V',
    run: () => ran('Paste')
  }, {
    id: 'select-all',
    label: 'Select all',
    shortcut: '⌘A',
    run: () => ran('Select all')
  }]} />)
}`,...v.parameters?.docs?.source},description:{story:`Without icons: no slot, the labels on the inset.`,...v.parameters?.docs?.description}}}})))()}b();export{v as Plain,_ as WithIcons,y as __namedExportsOrder,h as default};