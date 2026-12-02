import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./model-BxDlfbum.js";import{t as r}from"./reactive-CC9dIcdU.js";import{H as i,s as a}from"./registry-CwTs2_wf.js";import{n as o,t as s}from"./icon-BU2fdh5s.js";import{i as c,n as l}from"./button-DQVqugRL.js";import{n as u,r as d,t as f}from"./jsx-runtime-DeFC4CPr.js";import{a as p,r as m}from"./select-4A6YXplx.js";import{n as h,t as g}from"./popover-ChT0StYN.js";import{i as _,o as v,t as y}from"./skeleton-CpI9MvV9.js";import{l as b,n as x,s as S,t as C}from"./support-CYVrEnc0.js";function w(e){let r=new n(!1);return d(`div`,{children:[d(`button`,{type:`button`,class:`msui-row`,style:`width: 100%; border: 0; background: none; color: inherit; font: inherit; text-align: start; cursor: pointer;`,"aria-expanded":r,onClick:()=>r.set(!r.value),children:[u(`span`,{class:`msui-slot`,style:{"--msui-icon-size":`var(--msui-icon-sm)`,transition:`transform var(--msui-motion-fast) var(--msui-ease)`,transform:t(r,e=>e?`rotate(90deg)`:`none`)},children:u(s,{name:`chevron-right`})}),u(`span`,{children:e.label}),u(`span`,{})]}),u(`div`,{style:{display:`grid`,transition:`grid-template-rows var(--msui-motion-base) var(--msui-ease-in-out)`,gridTemplateRows:t(r,e=>e?`1fr`:`0fr`)},children:u(`div`,{style:`overflow: hidden;`,children:e.items.map(e=>d(`div`,{class:`msui-row`,style:`--msui-level: 1;`,children:[u(`span`,{class:`msui-slot`}),u(`span`,{style:`color: var(--msui-text-muted)`,children:e}),u(`span`,{})]}))})})]})}var T,E,D,O,k,A,j;function M(){return(M=e((()=>{r(),c(),o(),h(),p(),v(),a(),S(),f(),T={title:`Foundations/Motion`},E=[[`Move what the eye follows`,`A fold opening, a chevron turning, a state changing color; never decoration.`],[`Pick the move by what must not change`,`Grow to its height for content in a flow; slide for panels; fade (opacity only) for what keeps its size.`],[`Cheap to run`,`transform, opacity and grid tracks; no layout read in a frame; nothing on the first render or for the rows of a list.`],[`Quiet when asked`,`Every duration is 0 under reduced motion (the tokens do it).`]],D=[[`--msui-motion-fast`,`100 ms: hover, press, a chevron`],[`--msui-motion-base`,`200 ms: content that opens or closes`],[`--msui-motion-slow`,`360 ms: what only fades`],[`--msui-ease`,`Out: state changes`],[`--msui-ease-in-out`,`In and out: opening and closing, so growth is even`]],O={render:()=>b(()=>{let e=new n(!1),r=n=>t(e,e=>e?`${n*5}ms`:``);return d(`div`,{style:{display:`grid`,gap:`var(--msui-space-4)`,padding:`var(--msui-space-5)`,maxWidth:`960px`,"--msui-motion-fast":r(100),"--msui-motion-base":r(200),"--msui-motion-slow":r(360)},children:[u(C,{children:`Principles`}),u(`dl`,{style:`display: grid; grid-template-columns: minmax(200px, max-content) 1fr; gap: var(--msui-space-2) var(--msui-space-4); margin: 0;`,children:E.map(([e,t])=>[u(`dt`,{style:`font-weight: var(--msui-weight-strong);`,children:e}),u(`dd`,{style:`margin: 0; color: var(--msui-text-muted);`,children:t})])}),u(C,{children:`Tokens`}),u(`dl`,{style:`display: grid; grid-template-columns: 200px 1fr; gap: var(--msui-space-1) var(--msui-space-4); margin: 0;`,children:D.map(([e,t])=>[u(`dt`,{children:u(`code`,{style:`font-size: var(--msui-text-xs);`,children:e})}),u(`dd`,{style:`margin: 0; color: var(--msui-text-muted);`,children:t})])}),d(`label`,{style:`display: flex; gap: var(--msui-space-2); align-items: center;`,children:[u(`input`,{type:`checkbox`,checked:e,onChange:t=>e.set(t.currentTarget.checked)}),`Slow motion (×5)`]}),d(`div`,{style:`display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: var(--msui-space-4);`,children:[d(`section`,{class:`msui-surface`,children:[u(`div`,{class:`msui-header`,children:`Fold`}),u(w,{label:`1TQN`,items:[`Polymer`,`Ligand`,`Water`]}),u(w,{label:`Advanced`,items:[`Quality`,`Smoothness`]})]}),d(`section`,{class:`msui-surface`,style:`padding-bottom: var(--msui-space-3);`,children:[u(`div`,{class:`msui-header`,children:`State`}),u(`div`,{style:`padding: 0 var(--msui-inner) var(--msui-space-2);`,children:u(x,{children:`Hover and press change color (fast); an option list opens over its field.`})}),d(`div`,{class:`msui-form`,children:[u(`span`,{class:`msui-label`,children:`Buttons`}),d(`div`,{style:`display: flex; gap: var(--msui-space-2);`,children:[u(l,{size:`sm`,children:`Hover me`}),u(l,{size:`sm`,variant:`primary`,children:`Press me`})]}),u(`span`,{class:`msui-label`,children:`Select`}),u(m,{size:`sm`,"aria-label":`Color`,value:`chain-id`,options:[[`chain-id`,`Chain ID`],[`element`,`Element`],[`uniform`,`Uniform`]]})]})]})]})]})})},k=[[`--msui-enter`,`What enters: base, eased out (it arrives and settles)`],[`--msui-exit`,`What leaves: fast, eased in (it gets out of the way)`],[`--msui-rise`,`How far a float rises from its anchor (4px)`]],A={render:()=>b(()=>{let e=new n(!1),r=n=>t(e,e=>e?`${n*5}ms`:``),a=new n(!1),o=new n(void 0),c=new n([`Polymer`,`Ligand HEM`,`Water`,`Ion SO4`]);return d(`div`,{style:{display:`grid`,gap:`var(--msui-space-4)`,padding:`var(--msui-space-5)`,maxWidth:`960px`,"--msui-motion-fast":r(100),"--msui-motion-base":r(200),"--msui-motion-slow":r(360)},children:[u(`dl`,{style:`display: grid; grid-template-columns: 200px 1fr; gap: var(--msui-space-1) var(--msui-space-4); margin: 0;`,children:k.map(([e,t])=>[u(`dt`,{children:u(`code`,{style:`font-size: var(--msui-text-xs);`,children:e})}),u(`dd`,{style:`margin: 0; color: var(--msui-text-muted);`,children:t})])}),d(`label`,{style:`display: flex; gap: var(--msui-space-2); align-items: center;`,children:[u(`input`,{type:`checkbox`,checked:e,onChange:t=>e.set(t.currentTarget.checked)}),`Slow motion (×5)`]}),d(`div`,{style:`display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: var(--msui-space-4); align-items: start;`,children:[d(`section`,{class:`msui-surface`,children:[d(`div`,{class:`msui-header`,style:`justify-content: space-between;`,children:[`Fold`,u(l,{size:`xs`,onClick:()=>a.set(!a.value),children:`Toggle`})]}),u(i,{when:a,reveal:!0,children:()=>u(`div`,{children:[`Quality`,`Smoothness`,`Resolution`].map(e=>u(`div`,{class:`msui-row msui-row-plain`,children:u(`span`,{children:e})}))})}),u(`div`,{class:`msui-row msui-row-plain`,children:u(`span`,{style:`color: var(--msui-text-muted);`,children:`Grows and shrinks; what follows moves with it.`})})]}),d(`section`,{class:`msui-surface`,children:[d(`div`,{class:`msui-header`,style:`justify-content: space-between;`,children:[`Float`,u(l,{size:`xs`,onClick:e=>o.set(o.value?void 0:e.currentTarget),children:`Open`})]}),u(`div`,{class:`msui-row msui-row-plain`,children:u(`span`,{style:`color: var(--msui-text-muted);`,children:`Rises from its button; Esc closes it at once.`})}),u(i,{when:o,children:e=>u(g,{anchor:e,title:`Scene defaults`,onClose:()=>o.set(void 0),children:d(`div`,{class:`msui-form`,children:[u(`span`,{class:`msui-label`,children:`Quality`}),u(`span`,{class:`msui-value`,children:`Auto`})]})})})]}),d(`section`,{class:`msui-surface`,children:[d(`div`,{class:`msui-header`,style:`justify-content: space-between;`,children:[`Swap`,u(l,{size:`xs`,onClick:()=>{c.set(void 0),setTimeout(()=>c.set([`Polymer`,`Ligand HEM`,`Water`,`Ion SO4`]),1200)},children:`Reload`})]}),u(y,{when:c,label:`Loading components`,placeholder:()=>u(_,{count:4}),children:e=>e.map(e=>d(`div`,{class:`msui-row`,children:[u(`span`,{class:`msui-slot`,children:u(s,{name:`layers`})}),u(`span`,{children:e}),u(`span`,{})]}))})]})]})]})})},j=[`Moves`,`Transitions`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const slow = new State(false);
    const scale = (ms: number) => derive(slow, s => s ? \`\${ms * 5}ms\` : '');
    return <div style={{
      display: 'grid',
      gap: 'var(--msui-space-4)',
      padding: 'var(--msui-space-5)',
      maxWidth: '960px',
      '--msui-motion-fast': scale(100),
      '--msui-motion-base': scale(200),
      '--msui-motion-slow': scale(360)
    }}>
          <Heading>Principles</Heading>
          <dl style="display: grid; grid-template-columns: minmax(200px, max-content) 1fr; gap: var(--msui-space-2) var(--msui-space-4); margin: 0;">
            {Principles.map(([rule, why]) => [<dt style="font-weight: var(--msui-weight-strong);">{rule}</dt>, <dd style="margin: 0; color: var(--msui-text-muted);">{why}</dd>])}
          </dl>
          <Heading>Tokens</Heading>
          <dl style="display: grid; grid-template-columns: 200px 1fr; gap: var(--msui-space-1) var(--msui-space-4); margin: 0;">
            {Tokens.map(([t, use]) => [<dt>
                <code style="font-size: var(--msui-text-xs);">{t}</code>
              </dt>, <dd style="margin: 0; color: var(--msui-text-muted);">{use}</dd>])}
          </dl>
          <label style="display: flex; gap: var(--msui-space-2); align-items: center;">
            <input type="checkbox" checked={slow} onChange={e => slow.set(e.currentTarget.checked)} />
            Slow motion (×5)
          </label>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: var(--msui-space-4);">
            <section class="msui-surface">
              <div class="msui-header">Fold</div>
              <Fold label="1TQN" items={['Polymer', 'Ligand', 'Water']} />
              <Fold label="Advanced" items={['Quality', 'Smoothness']} />
            </section>
            <section class="msui-surface" style="padding-bottom: var(--msui-space-3);">
              <div class="msui-header">State</div>
              <div style="padding: 0 var(--msui-inner) var(--msui-space-2);">
                <Note>Hover and press change color (fast); an option list opens over its field.</Note>
              </div>
              <div class="msui-form">
                <span class="msui-label">Buttons</span>
                <div style="display: flex; gap: var(--msui-space-2);">
                  <Button size="sm">Hover me</Button>
                  <Button size="sm" variant="primary">
                    Press me
                  </Button>
                </div>
                <span class="msui-label">Select</span>
                <Select size="sm" aria-label="Color" value="chain-id" options={[['chain-id', 'Chain ID'], ['element', 'Element'], ['uniform', 'Uniform']]} />
              </div>
            </section>
          </div>
        </div>;
  })
}`,...O.parameters?.docs?.source},description:{story:`Motion: the principles, the tokens, and the moves (styles §7). Slow motion multiplies every duration by five.`,...O.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const slow = new State(false);
    const scale = (ms: number) => derive(slow, s => s ? \`\${ms * 5}ms\` : '');
    const open = new State(false);
    const popover = new State<HTMLElement | undefined>(undefined);
    const components = new State<readonly string[] | undefined>(['Polymer', 'Ligand HEM', 'Water', 'Ion SO4']);
    const reload = () => {
      components.set(undefined);
      // A load of 1.2 s (a story's click runs outside a scope: a plain timer).
      setTimeout(() => components.set(['Polymer', 'Ligand HEM', 'Water', 'Ion SO4']), 1200);
    };
    return <div style={{
      display: 'grid',
      gap: 'var(--msui-space-4)',
      padding: 'var(--msui-space-5)',
      maxWidth: '960px',
      '--msui-motion-fast': scale(100),
      '--msui-motion-base': scale(200),
      '--msui-motion-slow': scale(360)
    }}>
          <dl style="display: grid; grid-template-columns: 200px 1fr; gap: var(--msui-space-1) var(--msui-space-4); margin: 0;">
            {TransitionTokens.map(([t, use]) => [<dt>
                <code style="font-size: var(--msui-text-xs);">{t}</code>
              </dt>, <dd style="margin: 0; color: var(--msui-text-muted);">{use}</dd>])}
          </dl>
          <label style="display: flex; gap: var(--msui-space-2); align-items: center;">
            <input type="checkbox" checked={slow} onChange={e => slow.set(e.currentTarget.checked)} />
            Slow motion (×5)
          </label>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: var(--msui-space-4); align-items: start;">
            <section class="msui-surface">
              <div class="msui-header" style="justify-content: space-between;">
                Fold
                <Button size="xs" onClick={() => open.set(!open.value)}>
                  Toggle
                </Button>
              </div>
              <Show when={open} reveal>
                {() => <div>
                    {['Quality', 'Smoothness', 'Resolution'].map(l => <div class="msui-row msui-row-plain">
                        <span>{l}</span>
                      </div>)}
                  </div>}
              </Show>
              <div class="msui-row msui-row-plain">
                <span style="color: var(--msui-text-muted);">Grows and shrinks; what follows moves with it.</span>
              </div>
            </section>
            <section class="msui-surface">
              <div class="msui-header" style="justify-content: space-between;">
                Float
                <Button size="xs" onClick={(e: MouseEvent) => popover.set(popover.value ? undefined : e.currentTarget as HTMLElement)}>
                  Open
                </Button>
              </div>
              <div class="msui-row msui-row-plain">
                <span style="color: var(--msui-text-muted);">Rises from its button; Esc closes it at once.</span>
              </div>
              <Show when={popover}>
                {anchor => <Popover anchor={anchor} title="Scene defaults" onClose={() => popover.set(undefined)}>
                    <div class="msui-form">
                      <span class="msui-label">Quality</span>
                      <span class="msui-value">Auto</span>
                    </div>
                  </Popover>}
              </Show>
            </section>
            <section class="msui-surface">
              <div class="msui-header" style="justify-content: space-between;">
                Swap
                <Button size="xs" onClick={reload}>
                  Reload
                </Button>
              </div>
              <Loaded when={components} label="Loading components" placeholder={() => <SkeletonRows count={4} />}>
                {list => list.map(c => <div class="msui-row">
                      <span class="msui-slot">
                        <Icon name="layers" />
                      </span>
                      <span>{c}</span>
                      <span />
                    </div>)}
              </Loaded>
            </section>
          </div>
        </div>;
  })
}`,...A.parameters?.docs?.source},description:{story:`Transitions (styles §7.1): what enters and leaves. A fold grows and shrinks; a popover rises from its button and
leaves at once; a placeholder crossfades into its content in place. Slow motion multiplies every duration by five.`,...A.parameters?.docs?.description}}}})))()}M();export{O as Moves,A as Transitions,j as __namedExportsOrder,T as default};