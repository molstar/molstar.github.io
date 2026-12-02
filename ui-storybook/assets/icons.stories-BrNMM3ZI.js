import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./icon-BU2fdh5s.js";import{i as r,n as i}from"./button-DQVqugRL.js";import{n as a,r as o,t as s}from"./jsx-runtime-DeFC4CPr.js";import{c,l,n as u,s as d,t as f}from"./support-CYVrEnc0.js";var p,m,h,g;function _(){return(_=e((()=>{r(),t(),d(),s(),p={title:`Foundations/Icons`},m=[[`--msui-icon-sm`,`sm`,`Commands: in 20px controls, menus and option lists; with small text`],[`--msui-icon`,`sm`,`Objects: in list and tree rows, headers, default buttons`],[`--msui-icon-lg`,`lg`,`With large text; empty states`]],h={render:()=>l(()=>o(`div`,{style:c,children:[a(f,{children:`Sizes and their text`}),a(`div`,{style:`display: grid; gap: var(--msui-space-3);`,children:m.map(([e,t,r])=>o(`div`,{style:`display: grid; grid-template-columns: 160px 280px minmax(0, 1fr); column-gap: var(--msui-space-4); align-items: center;`,children:[a(`code`,{style:`font-size: var(--msui-text-xs);`,children:e}),o(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`var(--msui-space-1)`,fontSize:`var(--msui-text-${t})`,lineHeight:`var(--msui-leading-${t})`,"--msui-icon-size":`var(${e})`},children:[a(n,{name:`layers`}),`Structure components`]}),a(`span`,{style:`color: var(--msui-text-muted)`,children:r})]}))}),a(f,{children:`From the context`}),a(u,{children:`The same icon, no size given: a row's slot, a header, a menu item and each button size set it. An icon-only button is square at its height.`}),o(`div`,{style:`display: grid; grid-template-columns: 280px minmax(0, 1fr); gap: var(--msui-space-5); align-items: start;`,children:[o(`div`,{class:`msui-surface`,children:[o(`div`,{class:`msui-header`,children:[a(`span`,{class:`msui-slot`,children:a(n,{name:`layers`})}),`Header`]}),o(`div`,{class:`msui-row`,children:[a(`span`,{class:`msui-slot`,children:a(n,{name:`layers`})}),a(`span`,{children:`A row`}),a(`span`,{})]})]}),a(`div`,{style:`display: grid; gap: var(--msui-space-3);`,children:[`md`,`sm`,`xs`].map(e=>o(`div`,{style:`display: flex; gap: var(--msui-space-2); align-items: center;`,children:[a(`code`,{style:`width: 32px; font-size: var(--msui-text-xs);`,children:e}),a(i,{size:e,icon:a(n,{name:`layers`}),children:`With icon`}),a(i,{size:e,icon:a(n,{name:`layers`}),title:`Icon only`}),a(i,{size:e,variant:`ghost`,icon:a(n,{name:`layers`}),title:`Icon only, ghost`}),a(i,{size:e,children:`Text only`})]}))})]})]}))},g=[`Sizing`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={page}>
        <Heading>Sizes and their text</Heading>
        <div style="display: grid; gap: var(--msui-space-3);">
          {Sizes.map(([token, text, use]) => <div style="display: grid; grid-template-columns: 160px 280px minmax(0, 1fr); column-gap: var(--msui-space-4); align-items: center;">
              <code style="font-size: var(--msui-text-xs);">{token}</code>
              <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 'var(--msui-space-1)',
          fontSize: \`var(--msui-text-\${text})\`,
          lineHeight: \`var(--msui-leading-\${text})\`,
          '--msui-icon-size': \`var(\${token})\`
        }}>
                <Icon name="layers" />
                Structure components
              </span>
              <span style="color: var(--msui-text-muted)">{use}</span>
            </div>)}
        </div>
        <Heading>From the context</Heading>
        <Note>
          The same icon, no size given: a row's slot, a header, a menu item and each button size set it. An icon-only
          button is square at its height.
        </Note>
        <div style="display: grid; grid-template-columns: 280px minmax(0, 1fr); gap: var(--msui-space-5); align-items: start;">
          <div class="msui-surface">
            <div class="msui-header">
              <span class="msui-slot">
                <Icon name="layers" />
              </span>
              Header
            </div>
            <div class="msui-row">
              <span class="msui-slot">
                <Icon name="layers" />
              </span>
              <span>A row</span>
              <span />
            </div>
          </div>
          <div style="display: grid; gap: var(--msui-space-3);">
            {(['md', 'sm', 'xs'] as const).map(size => <div style="display: flex; gap: var(--msui-space-2); align-items: center;">
                <code style="width: 32px; font-size: var(--msui-text-xs);">{size}</code>
                <Button size={size} icon={<Icon name="layers" />}>
                  With icon
                </Button>
                <Button size={size} icon={<Icon name="layers" />} title="Icon only" />
                <Button size={size} variant="ghost" icon={<Icon name="layers" />} title="Icon only, ghost" />
                <Button size={size}>Text only</Button>
              </div>)}
          </div>
        </div>
      </div>)
}`,...h.parameters?.docs?.source},description:{story:"Icon sizing (styles §4.1): three sizes on the grid, each paired with its text; an icon takes its size from where it\nsits (`--msui-icon-size`, set by a button, a slot, a header), so a container and its icons never drift apart.",...h.parameters?.docs?.description}}}})))()}_();export{h as Sizing,g as __namedExportsOrder,p as default};