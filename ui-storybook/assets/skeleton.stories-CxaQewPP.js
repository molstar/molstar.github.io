import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{H as t,J as n,s as r}from"./registry-CwTs2_wf.js";import{n as i,r as a}from"./state-C4ROSwJx.js";import{n as o,t as s}from"./icon-BU2fdh5s.js";import{i as c,n as l}from"./button-DQVqugRL.js";import{n as u,r as d,t as f}from"./jsx-runtime-DeFC4CPr.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./skeleton-CpI9MvV9.js";import{c as y,l as b,n as x,s as S,t as C}from"./support-CYVrEnc0.js";var w,T,E,D,O,k;function A(){return(A=e((()=>{r(),S(),i(),c(),o(),g(),f(),w={title:`Components/Skeleton`},T=[`Polymer`,`Ligand HEM`,`Water`,`Ion SO4`],E=[[`Quality`,`Auto`],[`Opacity`,`100%`],[`Color theme`,`Chain ID`]],D={name:`In place`,render:()=>b(()=>{let e=a(!1);return d(`div`,{style:y,children:[d(`div`,{style:`display: flex; gap: var(--msui-space-3); align-items: center;`,children:[u(l,{size:`sm`,onClick:()=>e.set(!e.value),children:u(t,{when:e,fallback:()=>`Show loaded`,children:()=>`Show loading`})}),u(x,{children:`The loading state fades in after 300ms (a quicker load never shows it); loaded, it crossfades in place.`})]}),d(`div`,{style:`display: flex; flex-wrap: wrap; gap: var(--msui-space-5); align-items: start;`,children:[d(`div`,{style:`width: 240px;`,children:[u(C,{children:`List`}),d(`div`,{class:`msui-surface`,children:[u(`div`,{class:`msui-header`,children:`Components`}),u(v,{when:e,label:`Loading components`,placeholder:()=>u(n,{children:u(m,{count:4})}),children:()=>T.map(e=>d(`div`,{class:`msui-row`,children:[u(`span`,{class:`msui-slot`,children:u(s,{name:`layers`})}),u(`span`,{children:e}),u(`span`,{})]}))})]})]}),d(`div`,{style:`width: 280px;`,children:[u(C,{children:`Form`}),u(`div`,{class:`msui-surface`,children:u(v,{when:e,label:`Loading options`,placeholder:()=>u(n,{children:u(`div`,{class:`msui-form`,children:E.map(()=>[u(p,{width:`64px`}),u(_,{height:`var(--msui-control-height)`})])})}),children:()=>u(`div`,{class:`msui-form`,children:E.map(([e,t])=>[u(`span`,{class:`msui-label`,children:e}),u(`span`,{class:`msui-value`,children:t})])})})})]}),d(`div`,{style:`width: 280px;`,children:[u(C,{children:`Text and a plot`}),u(`div`,{class:`msui-surface`,style:`padding: var(--msui-surface-pad) var(--msui-inset);`,children:u(v,{when:e,label:`Loading the summary`,placeholder:()=>d(n,{children:[u(p,{lines:2}),u(`div`,{style:`height: var(--msui-space-2)`}),u(_,{height:`64px`,radius:`sm`})]}),children:()=>[u(`p`,{style:`margin: 0;`,children:`1TQN: cytochrome P450 3A4, 486 residues in one chain, a heme and its ligand, 2.05 Å.`}),u(`div`,{style:`height: var(--msui-space-2)`}),u(`div`,{style:`height: 64px; border-radius: var(--msui-radius-sm); background: var(--msui-surface-sunken);`})]})})]})]})]})})},O={render:()=>b(()=>u(`div`,{style:y,children:u(h,{children:d(`div`,{style:`display: grid; grid-template-columns: repeat(3, 200px); gap: var(--msui-space-5); align-items: start;`,children:[d(`div`,{children:[u(C,{children:`Text: xs, sm, md`}),u(p,{size:`xs`,lines:2}),u(p,{size:`sm`,lines:2}),u(p,{size:`md`,lines:2})]}),d(`div`,{children:[u(C,{children:`Rows`}),d(`div`,{class:`msui-surface`,children:[u(m,{count:2}),u(m,{count:2,round:!0}),u(m,{count:2,icon:!1})]})]}),d(`div`,{style:`display: grid; gap: var(--msui-space-3);`,children:[u(C,{children:`Blocks`}),u(_,{height:`var(--msui-control-height)`}),u(_,{height:`80px`,radius:`lg`}),u(_,{width:`32px`,height:`32px`,round:!0})]})]})})}))},k=[`InPlace`,`Shapes`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'In place',
  render: () => story(() => {
    const loaded = state(false);
    return <div style={page}>
          <div style="display: flex; gap: var(--msui-space-3); align-items: center;">
            <Button size="sm" onClick={() => loaded.set(!loaded.value)}>
              <Show when={loaded} fallback={() => 'Show loaded'}>
                {() => 'Show loading'}
              </Show>
            </Button>
            <Note>
              The loading state fades in after 300ms (a quicker load never shows it); loaded, it crossfades in place.
            </Note>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: var(--msui-space-5); align-items: start;">
            <div style="width: 240px;">
              <Heading>List</Heading>
              <div class="msui-surface">
                <div class="msui-header">Components</div>
                <Loaded when={loaded} label="Loading components" placeholder={() => <>
                      <SkeletonRows count={4} />
                    </>}>
                  {() => Components.map(c => <div class="msui-row">
                        <span class="msui-slot">
                          <Icon name="layers" />
                        </span>
                        <span>{c}</span>
                        <span />
                      </div>)}
                </Loaded>
              </div>
            </div>
            <div style="width: 280px;">
              <Heading>Form</Heading>
              <div class="msui-surface">
                <Loaded when={loaded} label="Loading options" placeholder={() => <>
                      <div class="msui-form">
                        {Fields.map(() => [<SkeletonText width="64px" />, <Skeleton height="var(--msui-control-height)" />])}
                      </div>
                    </>}>
                  {() => <div class="msui-form">
                      {Fields.map(([label, value]) => [<span class="msui-label">{label}</span>, <span class="msui-value">{value}</span>])}
                    </div>}
                </Loaded>
              </div>
            </div>
            <div style="width: 280px;">
              <Heading>Text and a plot</Heading>
              <div class="msui-surface" style="padding: var(--msui-surface-pad) var(--msui-inset);">
                <Loaded when={loaded} label="Loading the summary" placeholder={() => <>
                      <SkeletonText lines={2} />
                      <div style="height: var(--msui-space-2)" />
                      <Skeleton height="64px" radius="sm" />
                    </>}>
                  {() => [<p style="margin: 0;">
                      1TQN: cytochrome P450 3A4, 486 residues in one chain, a heme and its ligand, 2.05 Å.
                    </p>, <div style="height: var(--msui-space-2)" />, <div style="height: 64px; border-radius: var(--msui-radius-sm); background: var(--msui-surface-sunken);" />]}
                </Loaded>
              </div>
            </div>
          </div>
        </div>;
  })
}`,...D.parameters?.docs?.source},description:{story:`Placeholders in place: a list's rows, a form, a paragraph, a plot. Each sits on the columns and lines of what replaces
it (styles §5), so toggling to the loaded content moves nothing.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={page}>
        <Loading>
          <div style="display: grid; grid-template-columns: repeat(3, 200px); gap: var(--msui-space-5); align-items: start;">
            <div>
              <Heading>Text: xs, sm, md</Heading>
              <SkeletonText size="xs" lines={2} />
              <SkeletonText size="sm" lines={2} />
              <SkeletonText size="md" lines={2} />
            </div>
            <div>
              <Heading>Rows</Heading>
              <div class="msui-surface">
                <SkeletonRows count={2} />
                <SkeletonRows count={2} round />
                <SkeletonRows count={2} icon={false} />
              </div>
            </div>
            <div style="display: grid; gap: var(--msui-space-3);">
              <Heading>Blocks</Heading>
              <Skeleton height="var(--msui-control-height)" />
              <Skeleton height="80px" radius="lg" />
              <Skeleton width="32px" height="32px" round />
            </div>
          </div>
        </Loading>
      </div>)
}`,...O.parameters?.docs?.source},description:{story:`The shapes on their own: text in the three sizes, rows with and without icons, blocks and a round one.`,...O.parameters?.docs?.description}}}})))()}A();export{D as InPlace,O as Shapes,k as __namedExportsOrder,w as default};