import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n,t as r}from"./jsx-runtime-DeFC4CPr.js";import{c as i,l as a,n as o,s,t as c}from"./support-CYVrEnc0.js";var l,u,d,f;function p(){return(p=e((()=>{s(),r(),l={title:`Foundations/Type`},u=[[`xs`,`Hints, counts, captions`],[`sm`,`The UI: rows, labels, values, controls`],[`md`,`Headings in a panel; reading text`],[`lg`,`Page and dialog titles`]],d={name:`Sizes`,render:()=>a(()=>n(`div`,{style:i,children:[u.map(([e,r])=>n(`div`,{style:`display: grid; grid-template-columns: 280px minmax(0, 1fr); column-gap: var(--msui-space-4); align-items: baseline;`,children:[n(`code`,{style:`font-size: var(--msui-text-xs); color: var(--msui-text-muted);`,children:[`--msui-text-`,e,` / --msui-leading-`,e]}),n(`div`,{style:{fontSize:`var(--msui-text-${e})`,lineHeight:`var(--msui-leading-${e})`},children:[`The quick brown fox jumps over the lazy dog. `,t(`span`,{style:`color: var(--msui-text-muted)`,children:r})]})]})),t(c,{children:`Weights`}),t(o,{children:`Two: regular for everything, strong (600) for headers and the one action that matters.`}),n(`div`,{style:`display: flex; gap: var(--msui-space-5);`,children:[t(`span`,{style:`font-weight: var(--msui-weight-regular)`,children:`Regular 400`}),t(`span`,{style:`font-weight: var(--msui-weight-strong)`,children:`Strong 600`})]}),t(c,{children:`Monospace`}),t(o,{children:`Sequences, code, identifiers.`}),t(`code`,{style:`font-family: var(--msui-font-mono); font-size: var(--msui-text-sm);`,children:`MALYGTHSHGLFKKLGIPGPTPLP · 1TQN · auth_seq_id`}),t(c,{children:`Numbers`}),t(o,{children:"Tabular figures wherever numbers stack (`.msui-num`): every digit the same width, so places line up."}),n(`div`,{style:`display: grid; grid-template-columns: 120px 120px; column-gap: var(--msui-space-5);`,children:[n(`div`,{style:`display: grid;`,children:[t(`span`,{style:`color: var(--msui-text-muted)`,children:`Proportional`}),[`1,111.11`,`88.08`,`7.10`].map(e=>t(`span`,{style:`text-align: end; font-variant-numeric: proportional-nums;`,children:e}))]}),n(`div`,{style:`display: grid;`,children:[t(`span`,{style:`color: var(--msui-text-muted)`,children:`Tabular`}),[`1,111.11`,`88.08`,`7.10`].map(e=>t(`span`,{class:`msui-num`,children:e}))]})]})]}))},f=[`Sizes_`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => story(() => <div style={page}>
        {Sizes.map(([s, use]) => <div style="display: grid; grid-template-columns: 280px minmax(0, 1fr); column-gap: var(--msui-space-4); align-items: baseline;">
            <code style="font-size: var(--msui-text-xs); color: var(--msui-text-muted);">
              --msui-text-{s} / --msui-leading-{s}
            </code>
            <div style={{
        fontSize: \`var(--msui-text-\${s})\`,
        lineHeight: \`var(--msui-leading-\${s})\`
      }}>
              The quick brown fox jumps over the lazy dog. <span style="color: var(--msui-text-muted)">{use}</span>
            </div>
          </div>)}
        <Heading>Weights</Heading>
        <Note>Two: regular for everything, strong (600) for headers and the one action that matters.</Note>
        <div style="display: flex; gap: var(--msui-space-5);">
          <span style="font-weight: var(--msui-weight-regular)">Regular 400</span>
          <span style="font-weight: var(--msui-weight-strong)">Strong 600</span>
        </div>
        <Heading>Monospace</Heading>
        <Note>Sequences, code, identifiers.</Note>
        <code style="font-family: var(--msui-font-mono); font-size: var(--msui-text-sm);">
          MALYGTHSHGLFKKLGIPGPTPLP · 1TQN · auth_seq_id
        </code>
        <Heading>Numbers</Heading>
        <Note>
          Tabular figures wherever numbers stack (\`.msui-num\`): every digit the same width, so places line up.
        </Note>
        <div style="display: grid; grid-template-columns: 120px 120px; column-gap: var(--msui-space-5);">
          <div style="display: grid;">
            <span style="color: var(--msui-text-muted)">Proportional</span>
            {['1,111.11', '88.08', '7.10'].map(n => <span style="text-align: end; font-variant-numeric: proportional-nums;">{n}</span>)}
          </div>
          <div style="display: grid;">
            <span style="color: var(--msui-text-muted)">Tabular</span>
            {['1,111.11', '88.08', '7.10'].map(n => <span class="msui-num">{n}</span>)}
          </div>
        </div>
      </div>)
}`,...d.parameters?.docs?.source},description:{story:`The sizes, each with its line height on the 4px grid (11/16, 12/16, 14/20, 16/24): text of different sizes in
neighboring columns still lands on the grid, so rows of a list and lines of a paragraph next to it agree.`,...d.parameters?.docs?.description}}}})))()}p();export{d as Sizes_,f as __namedExportsOrder,l as default};