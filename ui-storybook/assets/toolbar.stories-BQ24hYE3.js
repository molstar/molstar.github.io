import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{lt as r,s as i}from"./registry-CwTs2_wf.js";import{n as a,r as o}from"./state-C4ROSwJx.js";import{n as s,r as c,t as l}from"./jsx-runtime-DeFC4CPr.js";import{n as u,t as d}from"./toolbar-CgoaiTpV.js";import{n as f,t as p}from"./tooltip-BbqNqSrv.js";import{c as m,i as h,l as g,n as _,s as v}from"./support-CYVrEnc0.js";function y(e){let t=o(`nothing yet`);return c(`div`,{style:m,ref:e=>{r(f(e))},children:[s(_,{children:e.note}),s(`div`,{style:e.area??``,children:e.children(e=>t.set(e))}),c(_,{children:[`ran: `,t]})]})}function b(e,n,r,i){return r.map(([r,a,o],s)=>({id:r,label:a,...o?{icon:o}:{},group:n,...i&&s===0?{heading:i}:{},choice:!0,pressed:t(e,e=>e===r),run:()=>e.set(r)}))}function x(e){let n=o(!1),r=o(`residue`),i=o(`off`),a=o(`studio`),s=o(!1),c=t(r,e=>({icon:`pick-${e}`,title:`Pick: ${e}`}));return[{id:`interact`,label:`Interaction`,items:[{id:`rotate`,icon:`rotate-3d`,title:`Spin`,pressed:n,run:()=>{n.set(!n.value),e(`spin ${n.value?`on`:`off`}`)},menu:[{id:`slow`,label:`Slow`,hint:`0.5×`,group:`speed`,run:()=>e(`spin slow`)},{id:`normal`,label:`Normal`,hint:`1×`,group:`speed`,run:()=>e(`spin normal`)},{id:`fast`,label:`Fast`,hint:`2×`,group:`speed`,run:()=>e(`spin fast`)},{id:`rock`,label:`Rock instead`,icon:`orbit`,group:`mode`,run:()=>e(`rock`)}]},{id:`select`,icon:`mouse-pointer-2`,title:`Picking level`,face:c,menu:[...b(r,`level`,[[`atom`,`Atom`,`pick-atom`],[`residue`,`Residue`,`pick-residue`],[`chain`,`Chain`,`pick-chain`],[`entity`,`Entity`,`pick-entity`],[`model`,`Model`,`pick-model`]]),...b(i,`instances`,[[`off`,`Only the picked one`],[`same-residue`,`Same residue name`],[`same-entity`,`Same entity`]],`All instances`)]}]},{id:`camera`,label:`Camera`,items:[{id:`focus`,icon:`focus`,title:`Focus on the selection`,run:()=>e(`focus`)},{id:`expand`,icon:`maximize-2`,title:`Expand`,run:()=>e(`expand`)}]},{id:`look`,label:`Look`,items:[{id:`lighting`,icon:`lightbulb`,title:`Lighting`,menu:b(a,`preset`,[[`flat`,`Flat`],[`studio`,`Studio`],[`illustrative`,`Illustrative`],[`occlusion`,`Ambient occlusion`]])},{id:`style`,icon:`sparkles`,title:`More style`,menu:[{id:`ghost`,label:`Ghost the rest`,icon:`eye-off`,group:`view`,pressed:s,run:()=>s.set(!s.value)},{id:`outline`,label:`Outline`,icon:`paintbrush`,group:`view`,items:[{id:`thin`,label:`Thin`,run:()=>e(`outline thin`)},{id:`thick`,label:`Thick`,run:()=>e(`outline thick`)},{id:`none`,label:`None`,run:()=>e(`outline none`)}]},{id:`export`,label:`Export image`,icon:`image`,hint:`⌘E`,group:`out`,run:()=>e(`export`)},{id:`xr`,label:`Enter XR`,icon:`glasses`,group:`out`,disabled:`No XR device`,run:()=>{}}]}]}]}var S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),i(),v(),a(),p(),u(),l(),S={title:`Components/Toolbar`},C={render:()=>g(()=>s(y,{note:`Tab to the bar, ← → between buttons, ↓ opens a menu; or hover a button with a corner mark.`,children:e=>s(d,{groups:x(e),"aria-label":`Viewer`})}))},w={render:()=>g(()=>s(y,{note:`The bar at the bottom of a canvas; its menus open upward.`,area:`display: flex; align-items: flex-end; justify-content: flex-end; height: 360px; padding: var(--msui-space-3); border-radius: var(--msui-radius-lg); background: var(--msui-surface-sunken); box-shadow: inset 0 0 0 1px var(--msui-line);`,children:e=>s(d,{groups:x(e),menuSide:`above`,elevated:!0,"aria-label":`Viewer`})}))},T={render:()=>g(()=>s(y,{note:`One block for the bar, a hairline between its groups.`,children:e=>c(`div`,{style:`display: flex; gap: var(--msui-space-5); align-items: flex-start;`,children:[s(d,{groups:x(e),grouping:`separators`,"aria-label":`Viewer`}),s(d,{groups:x(e),grouping:`separators`,orientation:`vertical`,"aria-label":`Viewer column`})]})}))},E={render:()=>g(()=>s(y,{note:`A vertical bar: menus open beside it, the first row level with the button.`,children:e=>s(d,{groups:x(e),orientation:`vertical`,"aria-label":`Viewer`})}))},D={render:()=>g(()=>s(y,{note:`Toggle the axes and the grid; the theme button changes its face; Measure is disabled until Select is on.`,children:e=>{let n=o(!0),r=o(!1),i=o(!1),a=o(!0),l=o(`light`),u=t(l,e=>e===`light`?{icon:`sun`,title:`Theme: light`}:{icon:`moon`,title:`Theme: dark`}),f=t(i,e=>!e&&`Turn on Select first`),p=t=>[{id:`toggles`,items:[{id:`axes`,icon:`axis-3d`,title:`Axes`,pressed:n,...t?{caption:`Axes`}:{},run:()=>n.set(!n.value)},{id:`grid`,icon:`box`,title:`Box`,pressed:r,...t?{caption:`Box`}:{},run:()=>r.set(!r.value)}]},{id:`tools`,items:[{id:`select`,icon:`mouse-pointer-click`,title:`Select`,pressed:i,...t?{caption:`Select`}:{},run:()=>i.set(!i.value)},{id:`measure`,icon:`ruler`,title:`Measure`,disabled:f,...t?{caption:`Measure`}:{},run:()=>e(`measure`)},{id:`extra`,icon:`scissors`,title:`Clip (hides with the theme dark)`,visible:a,run:()=>e(`clip`)}]},{id:`app`,items:[{id:`theme`,icon:`sun`,title:`Theme`,face:u,...t?{caption:`⌘T`}:{},run:()=>{l.set(l.value===`light`?`dark`:`light`),a.set(l.value===`light`)}}]}];return c(`div`,{style:`display: flex; gap: var(--msui-space-6); align-items: flex-start;`,children:[c(`div`,{style:`display: grid; gap: var(--msui-space-4);`,children:[s(d,{groups:p(!1),"aria-label":`Plain`}),s(d,{groups:p(!0),"aria-label":`Captioned`})]}),s(d,{groups:p(!0),orientation:`vertical`,menuSide:`left`,"aria-label":`Captioned column`})]})}}))},O=[[`atom`,`Atom`,`pick-atom`],[`residue`,`Residue`,`pick-residue`],[`chain`,`Chain`,`pick-chain`],[`entity`,`Entity`,`pick-entity`],[`model`,`Model`,`pick-model`]],k={render:()=>g(()=>s(h,{children:()=>{let e=o(!0),n=o(`residue`),i=o(`nothing yet`),a=[{id:`interact`,label:`Interaction`,items:[{id:`spin`,icon:`rotate-3d`,title:`Spin`,run:()=>i.set(`spin`)},{id:`select`,icon:`mouse-pointer-click`,title:`Select`,pressed:e,badge:t(n,e=>O.find(t=>t[0]===e)?.[2]),run:()=>e.set(!e.value),menu:b(n,`level`,O)}]},{id:`camera`,label:`Camera`,items:[{id:`focus`,icon:`focus`,title:`Reset the camera`,run:()=>i.set(`reset`),menu:[{id:`reset`,label:`Reset`,run:()=>i.set(`reset`)},{id:`orient`,label:`Orient`,run:()=>i.set(`orient`)}]},{id:`expand`,icon:`maximize-2`,title:`Expand`,run:()=>i.set(`expand`)}]},{id:`look`,label:`Look`,items:[{id:`light`,icon:`lightbulb`,title:`Look`,run:()=>i.set(`look`)}]}];return c(`div`,{ref:e=>r(f(e)),style:`display: grid; gap: var(--msui-space-3); padding-top: 200px;`,children:[s(d,{groups:a,grouping:`separators`,elevated:!0,menuSide:`above`,"aria-label":`Canvas tools`}),c(_,{children:[`ran: `,i]})]})}}))},A=[`Horizontal`,`Above`,`Separators`,`Vertical`,`States`,`Pill`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Frame note="Tab to the bar, ← → between buttons, ↓ opens a menu; or hover a button with a corner mark.">
        {ran => <Toolbar groups={viewerGroups(ran)} aria-label="Viewer" />}
      </Frame>)
}`,...C.parameters?.docs?.source},description:{story:`The viewer's bar: blocks of square 32px buttons with 16px icons, the gaps between blocks the grouping. Buttons with a
menu have a corner mark: hover opens the menu (it stays while the pointer is over it), so does ↓ from the keyboard.
Picking level: a choice of five (the chosen one in the accent) and a second choice headed "All instances"; its icon
follows the level. Spin is a toggle with a menu: a click runs it, hover shows its speeds. More style has a check, a
submenu (→), a hint and a disabled row (its reason in the tooltip).`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Frame note="The bar at the bottom of a canvas; its menus open upward." area="display: flex; align-items: flex-end; justify-content: flex-end; height: 360px; padding: var(--msui-space-3); border-radius: var(--msui-radius-lg); background: var(--msui-surface-sunken); box-shadow: inset 0 0 0 1px var(--msui-line);">
        {ran => <Toolbar groups={viewerGroups(ran)} menuSide="above" elevated aria-label="Viewer" />}
      </Frame>)
}`,...w.parameters?.docs?.source},description:{story:`Over a canvas, at its bottom edge: raised blocks, menus open above (flipped below where there is no room).`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Frame note="One block for the bar, a hairline between its groups.">
        {ran => <div style="display: flex; gap: var(--msui-space-5); align-items: flex-start;">
            <Toolbar groups={viewerGroups(ran)} grouping="separators" aria-label="Viewer" />
            <Toolbar groups={viewerGroups(ran)} grouping="separators" orientation="vertical" aria-label="Viewer column" />
          </div>}
      </Frame>)
}`,...T.parameters?.docs?.source},description:{story:'One surface with separators (`grouping="separators"`): the same groups on one block, a hairline between them, in a\nrow and in a column; the arrows and menus as with blocks.',...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Frame note="A vertical bar: menus open beside it, the first row level with the button.">
        {ran => <Toolbar groups={viewerGroups(ran)} orientation="vertical" aria-label="Viewer" />}
      </Frame>)
}`,...E.parameters?.docs?.source},description:{story:`A column: ↓ ↑ move, → opens a menu (to the right, flipped at the window edge), ← in it closes it.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Frame note="Toggle the axes and the grid; the theme button changes its face; Measure is disabled until Select is on.">
        {ran => {
      const axes = state(true);
      const grid = state(false);
      const select = state(false);
      const extra = state(true);
      const theme = state<'light' | 'dark'>('light');
      const face = derive(theme, (t): ToolbarFace => t === 'light' ? {
        icon: 'sun',
        title: 'Theme: light'
      } : {
        icon: 'moon',
        title: 'Theme: dark'
      });
      const measureOff = derive(select, s => s ? false : 'Turn on Select first');
      const groups = (captioned: boolean): ToolbarGroup[] => [{
        id: 'toggles',
        items: [{
          id: 'axes',
          icon: 'axis-3d',
          title: 'Axes',
          pressed: axes,
          ...(captioned ? {
            caption: 'Axes'
          } : {}),
          run: () => axes.set(!axes.value)
        }, {
          id: 'grid',
          icon: 'box',
          title: 'Box',
          pressed: grid,
          ...(captioned ? {
            caption: 'Box'
          } : {}),
          run: () => grid.set(!grid.value)
        }]
      }, {
        id: 'tools',
        items: [{
          id: 'select',
          icon: 'mouse-pointer-click',
          title: 'Select',
          pressed: select,
          ...(captioned ? {
            caption: 'Select'
          } : {}),
          run: () => select.set(!select.value)
        }, {
          id: 'measure',
          icon: 'ruler',
          title: 'Measure',
          disabled: measureOff,
          ...(captioned ? {
            caption: 'Measure'
          } : {}),
          run: () => ran('measure')
        }, {
          id: 'extra',
          icon: 'scissors',
          title: 'Clip (hides with the theme dark)',
          visible: extra,
          run: () => ran('clip')
        }]
      }, {
        id: 'app',
        items: [{
          id: 'theme',
          icon: 'sun',
          title: 'Theme',
          face,
          ...(captioned ? {
            caption: '⌘T'
          } : {}),
          run: () => {
            theme.set(theme.value === 'light' ? 'dark' : 'light');
            extra.set(theme.value === 'light');
          }
        }]
      }];
      return <div style="display: flex; gap: var(--msui-space-6); align-items: flex-start;">
              <div style="display: grid; gap: var(--msui-space-4);">
                <Toolbar groups={groups(false)} aria-label="Plain" />
                <Toolbar groups={groups(true)} aria-label="Captioned" />
              </div>
              <Toolbar groups={groups(true)} orientation="vertical" menuSide="left" aria-label="Captioned column" />
            </div>;
    }}
      </Frame>)
}`,...D.parameters?.docs?.source},description:{story:`States: toggles (pressed), captions (beside the icon in a row, under it in a column), a button disabled with a reason
(it keeps its place for the arrows; the reason is in its tooltip), one that hides, and a face that changes (the
theme: icon and name).`,...D.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <ThemePair>
        {() => {
      const select = state(true);
      const level = state('residue');
      const ran = state('nothing yet');
      const groups: ToolbarGroup[] = [{
        id: 'interact',
        label: 'Interaction',
        items: [{
          id: 'spin',
          icon: 'rotate-3d',
          title: 'Spin',
          run: () => ran.set('spin')
        }, {
          id: 'select',
          icon: 'mouse-pointer-click',
          title: 'Select',
          pressed: select,
          badge: derive(level, l => pickLevels.find(p => p[0] === l)?.[2]),
          run: () => select.set(!select.value),
          menu: choice(level, 'level', pickLevels)
        }]
      }, {
        id: 'camera',
        label: 'Camera',
        items: [{
          id: 'focus',
          icon: 'focus',
          title: 'Reset the camera',
          run: () => ran.set('reset'),
          menu: [{
            id: 'reset',
            label: 'Reset',
            run: () => ran.set('reset')
          }, {
            id: 'orient',
            label: 'Orient',
            run: () => ran.set('orient')
          }]
        }, {
          id: 'expand',
          icon: 'maximize-2',
          title: 'Expand',
          run: () => ran.set('expand')
        }]
      }, {
        id: 'look',
        label: 'Look',
        items: [{
          id: 'light',
          icon: 'lightbulb',
          title: 'Look',
          run: () => ran.set('look')
        }]
      }];
      return <div ref={(el: HTMLElement) => onCleanup(installTooltips(el))} style="display: grid; gap: var(--msui-space-3); padding-top: 200px;">
              <Toolbar groups={groups} grouping="separators" elevated menuSide="above" aria-label="Canvas tools" />
              <Note>ran: {ran}</Note>
            </div>;
    }}
      </ThemePair>)
}`,...k.parameters?.docs?.source},description:{story:`A canvas's pill: one elevated block, hairlines between groups, menus above. The select button carries the picking
level as a badge on its corner (\`badge\`, following the level); a press runs it, a press held (or on the badge, or on
another button's corner mark) opens its menu, as hover does with a mouse. Light and dark.`,...k.parameters?.docs?.description}}}})))()}j();export{w as Above,C as Horizontal,k as Pill,T as Separators,D as States,E as Vertical,A as __namedExportsOrder,S as default};