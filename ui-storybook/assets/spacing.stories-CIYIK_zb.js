import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n,t as r}from"./jsx-runtime-DeFC4CPr.js";import{n as i,t as a}from"./text-input-Bi_7FU7a.js";import{a as o,r as s}from"./select-4A6YXplx.js";import{a as c,c as l,l as u,n as d,s as f,t as p}from"./support-CYVrEnc0.js";var m,h,g,_,v,y;function b(){return(b=e((()=>{o(),i(),f(),r(),m={title:`Foundations/Spacing`},h=[[`--msui-unit`,`The grid: every padding, margin, gap and size is a multiple (hairlines apart)`],[`--msui-space-1`,`Inside a row (icon to text); a label to its hint`],[`--msui-space-2`,`Between controls in a group; a control's text inset`],[`--msui-space-3`,`The inset; between groups of a form`],[`--msui-space-4`,`A card's padding; between sections`],[`--msui-space-5`,`Between blocks of a page`],[`--msui-space-6`,`Empty states; large separations`]],g=[[`--msui-row`,`A row of a list or tree`],[`--msui-control-height`,`Fields, selects, buttons: a unit less than a row, centered in it`],[`--msui-header`,`A surface's header`],[`--msui-icon`,`An icon`]],_={name:`Scale`,render:()=>u(()=>t(`div`,{style:l,children:t(c,{rows:h,bars:!0})}))},v={name:`Sizes`,render:()=>u(()=>n(`div`,{style:l,children:[t(c,{rows:g,bars:!0}),t(p,{children:`A list beside a form`}),t(d,{children:`A form row is a list row (a control sits in it): the two columns line up row by row.`}),n(`div`,{style:`display: grid; grid-template-columns: 1fr 1fr; gap: var(--msui-space-4); max-width: 640px;`,children:[t(`div`,{class:`msui-surface`,children:[`Polymer`,`Ligand`,`Water`,`Ions`].map(e=>n(`div`,{class:`msui-row msui-row-plain`,children:[t(`span`,{children:e}),t(`span`,{class:`msui-num`,style:`color: var(--msui-text-subtle)`,children:e.length*37})]}))}),t(`div`,{class:`msui-surface`,children:n(`div`,{class:`msui-form`,children:[t(`span`,{class:`msui-label`,children:`Color`}),t(s,{size:`sm`,"aria-label":`Color`,value:`auto`,options:[[`auto`,`Auto`],[`uniform`,`Uniform`]]}),t(`span`,{class:`msui-label`,children:`Size`}),t(s,{size:`sm`,"aria-label":`Size`,value:`auto`,options:[[`auto`,`Auto`],[`uniform`,`Uniform`]]}),t(`span`,{class:`msui-label`,children:`Opacity`}),t(a,{size:`sm`,"aria-label":`Opacity`,value:`0.8`}),t(`span`,{class:`msui-label`,children:`Quality`}),t(s,{size:`sm`,"aria-label":`Quality`,value:`auto`,options:[[`auto`,`Auto`],[`high`,`High`]]})]})})]})]}))},y=[`Scale_`,`Sizes_`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Scale',
  render: () => story(() => <div style={page}>
        <TokenTable rows={Scale} bars />
      </div>)
}`,..._.parameters?.docs?.source},description:{story:`The spacing scale on one 4px unit (styles §3): every step is on the grid, so anything placed by the scale lands where
something else placed by it does.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => story(() => <div style={page}>
        <TokenTable rows={Sizes} bars />
        <Heading>A list beside a form</Heading>
        <Note>A form row is a list row (a control sits in it): the two columns line up row by row.</Note>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--msui-space-4); max-width: 640px;">
          <div class="msui-surface">
            {['Polymer', 'Ligand', 'Water', 'Ions'].map(l => <div class="msui-row msui-row-plain">
                <span>{l}</span>
                <span class="msui-num" style="color: var(--msui-text-subtle)">
                  {l.length * 37}
                </span>
              </div>)}
          </div>
          <div class="msui-surface">
            <div class="msui-form">
              <span class="msui-label">Color</span>
              <Select size="sm" aria-label="Color" value="auto" options={[['auto', 'Auto'], ['uniform', 'Uniform']]} />
              <span class="msui-label">Size</span>
              <Select size="sm" aria-label="Size" value="auto" options={[['auto', 'Auto'], ['uniform', 'Uniform']]} />
              <span class="msui-label">Opacity</span>
              <TextInput size="sm" aria-label="Opacity" value="0.8" />
              <span class="msui-label">Quality</span>
              <Select size="sm" aria-label="Quality" value="auto" options={[['auto', 'Auto'], ['high', 'High']]} />
            </div>
          </div>
        </div>
      </div>)
}`,...v.parameters?.docs?.source},description:{story:`The sizes: rows, controls and headers are grid multiples, and a control sits in a row (styles §4).`,...v.parameters?.docs?.description}}}})))()}b();export{_ as Scale_,v as Sizes_,y as __namedExportsOrder,m as default};