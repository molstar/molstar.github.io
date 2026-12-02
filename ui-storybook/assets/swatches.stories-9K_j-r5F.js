import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{lt as r,s as i}from"./registry-CwTs2_wf.js";import{n as a,r as o}from"./state-C4ROSwJx.js";import{n as s,r as c,t as l}from"./jsx-runtime-DeFC4CPr.js";import{n as u,t as d}from"./tooltip-BbqNqSrv.js";import{n as f,r as p}from"./swatches-DR0uRjwx.js";import{i as m,l as h,n as g,s as _,t as v}from"./support-CYVrEnc0.js";function y(e){return s(`div`,{ref:e=>r(u(e)),class:`msui-surface`,style:`display: grid; gap: var(--msui-space-3); width: ${e.width??300}px; padding: var(--msui-space-3); border-radius: var(--msui-radius-lg);`,children:e.children})}var b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),_(),i(),a(),d(),p(),l(),b={title:`Components/Swatches`},x=[{value:`chain-id`,label:`Chain ID`,colors:[`#1b9e77`,`#d95f02`,`#7570b3`,`#e7298a`]},{value:`element-symbol`,label:`Element symbol`,colors:[`#909090`,`#3050f8`,`#ff0d0d`,`#ffff30`]},{value:`secondary-structure`,label:`Secondary structure`,colors:[`#ff0080`,`#ffc800`,`#ffffff`]},{value:`hydrophobicity`,label:`Hydrophobicity`,colors:[`#2166ac`,`#f7f7f7`,`#b2182b`]},{value:`uniform`,label:`Uniform`,colors:[`#9aa3ad`],dot:!0}],S={...Object.fromEntries(x.map(e=>[e.value,e.label])),"b-factor":`B-factor`},C={render:()=>h(()=>s(m,{children:()=>{let e=o(`chain-id`);return s(y,{children:s(f,{label:`Color`,options:x,value:e})})}}))},w={render:()=>h(()=>{let e=o(`b-factor`);return c(`div`,{style:`display: grid; gap: var(--msui-space-3); padding: var(--msui-space-4);`,children:[s(v,{children:`A value without a shortcut`}),s(y,{children:s(f,{label:`Color`,options:x,value:e,valueLabel:t(e,e=>S[e]??e)})}),s(v,{children:`Narrow, one disabled`}),s(y,{width:150,children:s(f,{label:`Color`,options:x.map(e=>e.value===`hydrophobicity`?{...e,disabled:`No residues`}:e),value:`uniform`})}),s(g,{children:`Hover a tile for its name.`})]})})},T={render:()=>h(()=>{let e=o(`uniform`),n=o(3367602);return c(`div`,{style:`display: grid; gap: var(--msui-space-3); padding: var(--msui-space-4);`,children:[s(y,{children:s(f,{label:`Color`,options:x,value:e,color:{value:n,onChange:e=>n.set(e)}})}),c(g,{children:[`color: `,t(n,e=>`#${e.toString(16).padStart(6,`0`)}`)]})]})})},E=[`Themes`,`OutsideAndNarrow`,`UniformColor`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <ThemePair>
        {() => {
      const theme = state('chain-id');
      return <Panel>
              <Swatches label="Color" options={themes} value={theme} />
            </Panel>;
    }}
      </ThemePair>)
}`,...C.parameters?.docs?.source},description:{story:`The common color themes under a caption naming the picked one; the picked tile ringed (\`--msui-picked-ring\`); a
single color to set (Uniform) dotted. Tab reaches the picked tile; the arrows, Home and End move and pick. Light and
dark: the tiles keep their colors.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const theme = state('b-factor');
    return <div style="display: grid; gap: var(--msui-space-3); padding: var(--msui-space-4);">
          <Heading>A value without a shortcut</Heading>
          <Panel>
            <Swatches label="Color" options={themes} value={theme} valueLabel={derive(theme, t => names[t] ?? t)} />
          </Panel>
          <Heading>Narrow, one disabled</Heading>
          <Panel width={150}>
            <Swatches label="Color" options={themes.map(t => t.value === 'hydrophobicity' ? {
          ...t,
          disabled: 'No residues'
        } : t)} value="uniform" />
          </Panel>
          <Note>Hover a tile for its name.</Note>
        </div>;
  })
}`,...w.parameters?.docs?.source},description:{story:"A value with no shortcut (set from the theme's select): the caption still names it (`valueLabel`), no tile is\nringed. Narrow: the strip wraps by whole tiles, two units apart both ways; a disabled tile says why.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const theme = state('uniform');
    const color = state(0x3362b2);
    return <div style="display: grid; gap: var(--msui-space-3); padding: var(--msui-space-4);">
          <Panel>
            <Swatches label="Color" options={themes} value={theme} color={{
          value: color,
          onChange: c => color.set(c)
        }} />
          </Panel>
          <Note>color: {derive(color, c => \`#\${c.toString(16).padStart(6, '0')}\`)}</Note>
        </div>;
  })
}`,...T.parameters?.docs?.source},description:{story:"A single color set in place (`color`): the Uniform tile is painted with the color in effect; a press on it (or Enter,\nSpace) picks it and opens `ColorPicker` in a `Popover` from the tile, over the panel's column; picked already, a\npress opens it again. Escape closes it, the focus back on the tile; nothing above the strip moves (styles §6).",...T.parameters?.docs?.description}}}})))()}D();export{w as OutsideAndNarrow,C as Themes,T as UniformColor,E as __namedExportsOrder,b as default};