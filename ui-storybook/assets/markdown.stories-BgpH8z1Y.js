import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n}from"./state-C4ROSwJx.js";import{n as r,r as i,t as a}from"./jsx-runtime-DeFC4CPr.js";import{n as o,t as s}from"./markdown-DiqIknCN.js";import{l as c,s as l}from"./support-CYVrEnc0.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{l(),t(),o(),a(),u={title:`Components/Markdown`},d=e=>`display: grid; gap: var(--msui-space-3); width: ${e}px; padding: var(--msui-inset); border-radius: var(--msui-radius-lg); background: var(--msui-surface); color: var(--msui-text);`,f=`color: var(--msui-text-muted);`,p=`## Binding site

This snapshot shows the **heme** pocket of *CYP3A4*, colored by \`element-symbol\`.

- Select the ligand
- Focus it with [the camera](#focus-ligand)
- Compare with [the apo state](#snapshot-2)

1. Load the structure
2. Apply the style

| Residue | Atoms |
|:--|--:|
| **HEM** | 43 |
| CYS 442 | 6 |

\`\`\`
select resn HEM
\`\`\`

---

See the [PDB entry](https://www.rcsb.org/structure/1TQN) for details.`,m={render:()=>c(()=>{let e=n(`none`);return i(`div`,{style:d(300),children:[r(s,{source:p,onLink:t=>e.set(t)}),i(`span`,{style:f,children:[`link: `,e.asReadonly]})]})})},h={render:()=>c(()=>r(`div`,{style:d(420),children:r(s,{source:p,size:`md`})}))},g=[`HelpText`,`Reading`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const link = state('none');
    return <div style={panel(300)}>
          <Markdown source={source} onLink={href => link.set(href)} />
          <span style={readout}>link: {link.asReadonly}</span>
        </div>;
  })
}`,...m.parameters?.docs?.source},description:{story:"A help text with a heading, a list, code and links: `#` links go to `onLink`, web links open in a new tab.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={panel(420)}>
        <Markdown source={source} size="md" />
      </div>)
}`,...h.parameters?.docs?.source},description:{story:'Reading text (`size="md"`, 14/20): a help page or a long description.',...h.parameters?.docs?.description}}}})))()}_();export{m as HelpText,h as Reading,g as __namedExportsOrder,u as default};