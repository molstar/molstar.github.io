import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n,t as r}from"./jsx-runtime-DeFC4CPr.js";import{c as i,l as a,n as o,s,t as c}from"./support-CYVrEnc0.js";function l(e){return n(`div`,{style:`display: grid; gap: var(--msui-space-2); width: 200px; align-content: start;`,children:[t(`div`,{style:{padding:e.inset,borderRadius:e.outer,background:`var(--msui-surface-raised)`,boxShadow:`inset 0 0 0 1px var(--msui-line)`},children:t(`div`,{style:{height:`72px`,borderRadius:e.inner,background:`var(--msui-control-active)`}})}),t(`b`,{style:{color:e.good?`var(--msui-success)`:`var(--msui-text)`},children:e.title}),t(`span`,{style:`color: var(--msui-text-muted)`,children:e.note})]})}var u,d,f,p,m,h,g;function _(){return(_=e((()=>{s(),r(),u={title:`Foundations/Shape`},d=[[`--msui-radius-sm`,`Inline marks: code, chips in text`],[`--msui-radius-md`,`Controls and rows inside a surface: the surface radius minus its padding`],[`--msui-radius-lg`,`Surfaces: panels, cards, popovers`]],f=[[`--msui-edge`,`A hairline around a surface that sits on its own color`],[`--msui-shadow-float`,`What floats over content: a popover, a menu`],[`--msui-shadow-overlay`,`What covers the page: a dialog`]],p=typeof CSS<`u`&&CSS.supports(`corner-shape`,`squircle`),m={name:`Radii and elevation`,render:()=>a(()=>n(`div`,{style:i,children:[t(o,{children:p?`This browser draws squircles: every corner here is one (--msui-corner-shape), with radii grown by half.`:`This browser draws round corners; where corner-shape is supported, every corner becomes a squircle.`}),t(c,{children:`Radii`}),t(`div`,{style:`display: flex; gap: var(--msui-space-5);`,children:d.map(([e,r])=>n(`div`,{style:`display: grid; gap: var(--msui-space-2); width: 160px;`,children:[t(`div`,{style:{height:`64px`,borderRadius:`var(${e})`,background:`var(--msui-surface-raised)`}}),t(`code`,{style:`font-size: var(--msui-text-xs);`,children:e}),t(`span`,{style:`color: var(--msui-text-muted)`,children:r})]}))}),t(c,{children:`Elevation`}),t(`div`,{style:`display: flex; gap: var(--msui-space-5); padding: var(--msui-space-4) 0;`,children:f.map(([e,r])=>n(`div`,{style:`display: grid; gap: var(--msui-space-2); width: 180px;`,children:[t(`div`,{style:{height:`64px`,borderRadius:`var(--msui-radius-lg)`,background:`var(--msui-surface)`,boxShadow:`var(${e})`}}),t(`code`,{style:`font-size: var(--msui-text-xs);`,children:e}),t(`span`,{style:`color: var(--msui-text-muted)`,children:r})]}))})]}))},h={name:`Nested corners`,render:()=>a(()=>n(`div`,{style:i,children:[t(c,{children:`One level: R − p`}),n(`div`,{style:`display: flex; flex-wrap: wrap; gap: var(--msui-space-5);`,children:[t(l,{title:`Concentric`,note:`Inner radius = outer − inset: an even gap around the corner.`,outer:`20px`,inset:`8px`,inner:`12px`,good:!0}),t(l,{title:`Same radius`,note:`The inner corner bulges toward the outer one: the gap pinches at the corner.`,outer:`20px`,inset:`8px`,inner:`20px`}),t(l,{title:`Too small`,note:`A wedge of extra space opens at the corner.`,outer:`20px`,inset:`8px`,inner:`2px`})]}),t(c,{children:`In the system`}),t(o,{children:`A surface (lg) pads by --msui-surface-pad; its rows and controls take md = lg − pad. Another level composes the same way: max(0px, calc(parent radius − inset)); an inset of the radius or more gives a square (or sm) corner.`}),n(`div`,{style:`display: flex; flex-wrap: wrap; gap: var(--msui-space-5); align-items: start;`,children:[t(`div`,{class:`msui-surface`,style:`width: 240px;`,children:[`Polymer`,`Ligand`,`Water`].map((e,n)=>t(`div`,{class:`msui-row msui-row-plain`,style:n===1?`background: var(--msui-control-hover)`:``,children:t(`span`,{children:e})}))}),t(`div`,{class:`msui-surface`,style:`width: 240px; padding-block: var(--msui-surface-pad);`,children:t(`div`,{style:`padding: var(--msui-surface-pad); border-radius: var(--msui-radius-md); background: var(--msui-surface-sunken);`,children:t(`div`,{style:`height: 48px; border-radius: max(0px, calc(var(--msui-radius-md) - var(--msui-surface-pad))); background: var(--msui-control-active);`})})})]}),t(c,{children:`Corner shape`}),t(o,{children:p?`The same surface with round corners and with squircles (--msui-corner-shape on a subtree).`:`This browser has no corner-shape: both look round here.`}),t(`div`,{style:`display: flex; gap: var(--msui-space-5);`,children:[`round`,`squircle`].map(e=>n(`div`,{style:{"--msui-corner-shape":e,display:`grid`,gap:`var(--msui-space-2)`,width:`240px`},children:[t(`b`,{children:e}),t(`div`,{class:`msui-surface`,children:[`Polymer`,`Ligand`].map((e,n)=>t(`div`,{class:`msui-row msui-row-plain`,style:n===0?`background: var(--msui-control-hover)`:``,children:t(`span`,{children:e})}))})]}))})]}))},g=[`RadiiAndElevation`,`NestedCorners`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Radii and elevation',
  render: () => story(() => <div style={page}>
        <Note>
          {squircles ? 'This browser draws squircles: every corner here is one (--msui-corner-shape), with radii grown by half.' : 'This browser draws round corners; where corner-shape is supported, every corner becomes a squircle.'}
        </Note>
        <Heading>Radii</Heading>
        <div style="display: flex; gap: var(--msui-space-5);">
          {Radii.map(([t, use]) => <div style="display: grid; gap: var(--msui-space-2); width: 160px;">
              <div style={{
          height: '64px',
          borderRadius: \`var(\${t})\`,
          background: 'var(--msui-surface-raised)'
        }} />
              <code style="font-size: var(--msui-text-xs);">{t}</code>
              <span style="color: var(--msui-text-muted)">{use}</span>
            </div>)}
        </div>
        <Heading>Elevation</Heading>
        <div style="display: flex; gap: var(--msui-space-5); padding: var(--msui-space-4) 0;">
          {Elevation.map(([t, use]) => <div style="display: grid; gap: var(--msui-space-2); width: 180px;">
              <div style={{
          height: '64px',
          borderRadius: 'var(--msui-radius-lg)',
          background: 'var(--msui-surface)',
          boxShadow: \`var(\${t})\`
        }} />
              <code style="font-size: var(--msui-text-xs);">{t}</code>
              <span style="color: var(--msui-text-muted)">{use}</span>
            </div>)}
        </div>
      </div>)
}`,...m.parameters?.docs?.source},description:{story:`Radii by role, and elevation only for what floats (styles §6).`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Nested corners',
  render: () => story(() => <div style={page}>
        <Heading>One level: R − p</Heading>
        <div style="display: flex; flex-wrap: wrap; gap: var(--msui-space-5);">
          <NestedPair title="Concentric" note="Inner radius = outer − inset: an even gap around the corner." outer="20px" inset="8px" inner="12px" good />
          <NestedPair title="Same radius" note="The inner corner bulges toward the outer one: the gap pinches at the corner." outer="20px" inset="8px" inner="20px" />
          <NestedPair title="Too small" note="A wedge of extra space opens at the corner." outer="20px" inset="8px" inner="2px" />
        </div>
        <Heading>In the system</Heading>
        <Note>
          A surface (lg) pads by --msui-surface-pad; its rows and controls take md = lg − pad. Another level composes
          the same way: max(0px, calc(parent radius − inset)); an inset of the radius or more gives a square (or sm)
          corner.
        </Note>
        <div style="display: flex; flex-wrap: wrap; gap: var(--msui-space-5); align-items: start;">
          <div class="msui-surface" style="width: 240px;">
            {['Polymer', 'Ligand', 'Water'].map((l, i) => <div class="msui-row msui-row-plain" style={i === 1 ? 'background: var(--msui-control-hover)' : ''}>
                <span>{l}</span>
              </div>)}
          </div>
          <div class="msui-surface" style="width: 240px; padding-block: var(--msui-surface-pad);">
            <div style="padding: var(--msui-surface-pad); border-radius: var(--msui-radius-md); background: var(--msui-surface-sunken);">
              <div style="height: 48px; border-radius: max(0px, calc(var(--msui-radius-md) - var(--msui-surface-pad))); background: var(--msui-control-active);" />
            </div>
          </div>
        </div>
        <Heading>Corner shape</Heading>
        <Note>
          {squircles ? 'The same surface with round corners and with squircles (--msui-corner-shape on a subtree).' : 'This browser has no corner-shape: both look round here.'}
        </Note>
        <div style="display: flex; gap: var(--msui-space-5);">
          {(['round', 'squircle'] as const).map(shape => <div style={{
        '--msui-corner-shape': shape,
        display: 'grid',
        gap: 'var(--msui-space-2)',
        width: '240px'
      }}>
              <b>{shape}</b>
              <div class="msui-surface">
                {['Polymer', 'Ligand'].map((l, i) => <div class="msui-row msui-row-plain" style={i === 0 ? 'background: var(--msui-control-hover)' : ''}>
                    <span>{l}</span>
                  </div>)}
              </div>
            </div>)}
        </div>
      </div>)
}`,...h.parameters?.docs?.source},description:{story:"Nested corners are concentric: inset by `p` inside a radius `R`, the inner radius is `R − p`, so both curves share\ntheir centers and the gap is even around the corner (styles §6). `--msui-radius-md` is derived that way from the\nsurface, so rows and controls in a surface are concentric by construction, with round corners and with squircles.",...h.parameters?.docs?.description}}}})))()}_();export{h as NestedCorners,m as RadiiAndElevation,g as __namedExportsOrder,u as default};