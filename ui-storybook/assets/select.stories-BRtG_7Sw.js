import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n}from"./state-C4ROSwJx.js";import{n as r,r as i,t as a}from"./jsx-runtime-DeFC4CPr.js";import{a as o,r as s}from"./select-4A6YXplx.js";import{l as c,s as l}from"./support-CYVrEnc0.js";var u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{l(),t(),o(),a(),u={title:`Components/Select`},d=`width: 320px; margin: 128px var(--msui-space-4) var(--msui-space-4);`,f=[[`cartoon`,`Cartoon`],[`ball-and-stick`,`Ball & Stick`],[`spacefill`,`Spacefill`],[`molecular-surface`,`Molecular Surface`]],p=[`atom-id`,`carbohydrate-symbol`,`chain-id`,`element-index`,`element-symbol`,`entity-id`,`entity-source`,`hydrophobicity`,`illumination`,`model-index`,`molecule-type`,`occupancy`,`operator-name`,`partial-charge`,`polymer-id`,`residue-name`,`secondary-structure`,`sequence-id`,`shape-group`,`uncertainty`,`uniform`].map(e=>[e,e.replace(/-/g,` `).replace(/^./,e=>e.toUpperCase())]),m=[[`uniform`,`Uniform`],[`element-symbol`,`Element Symbol`,`Atom Property`],[`occupancy`,`Occupancy`,`Atom Property`],[`chain-id`,`Chain Id`,`Chain Property`],[`entity-id`,`Entity Id`,`Chain Property`],[`secondary-structure`,`Secondary Structure`,`Residue Property`]],h={render:()=>c(()=>{let e=n(`cartoon`),t=n(`chain-id`);return r(`div`,{class:`msui-surface`,style:d,children:i(`div`,{class:`msui-form`,children:[r(`span`,{class:`msui-label`,children:`Type`}),r(s,{size:`sm`,"aria-label":`Type`,options:f,value:e,onChange:t=>e.set(t)}),r(`span`,{class:`msui-label`,children:`Color`}),r(s,{size:`sm`,"aria-label":`Color theme`,options:p,value:t,onChange:e=>t.set(e)}),r(`span`,{class:`msui-label`,children:`Value`}),i(`span`,{class:`msui-value`,children:[e,` · `,t]})]})})})},g={render:()=>c(()=>{let e=n(`entity-id`);return r(`div`,{class:`msui-surface`,style:d,children:i(`div`,{class:`msui-form`,children:[r(`span`,{class:`msui-label`,children:`Color`}),r(s,{size:`sm`,"aria-label":`Color theme`,options:m,value:e,onChange:t=>e.set(t)})]})})})},_={render:()=>c(()=>{let e=n(`chain-id`);return r(`div`,{class:`msui-surface`,style:d,children:i(`div`,{class:`msui-form`,children:[r(`span`,{class:`msui-label`,children:`Color`}),r(s,{size:`sm`,over:!1,"aria-label":`Color theme`,options:p,value:e,onChange:t=>e.set(t)}),r(`span`,{class:`msui-label`,children:`Below`}),r(`span`,{class:`msui-value`,children:`This row moves down while the options are open.`}),r(`span`,{class:`msui-label`,children:`Value`}),r(`span`,{class:`msui-value`,children:e})]})})})},v={render:()=>c(()=>{let e=n(`spin`);return r(`div`,{class:`msui-surface`,style:d,children:i(`div`,{class:`msui-form`,children:[r(`span`,{class:`msui-label`,children:`Animation`}),r(s,{size:`sm`,"aria-label":`Animation`,options:[[`spin`,`Spin`],[`rock`,`Rock`],[`story`,`Story`],[`trajectory`,`Trajectory`]],disabled:{story:`No story: add a step in Snapshots`,trajectory:`No structure has more than one frame`},value:e,onChange:t=>e.set(t)}),r(`span`,{class:`msui-label`,children:`Value`}),r(`span`,{class:`msui-value`,children:e})]})})})},y={render:()=>c(()=>{let e=n(`cartoon`),t=n(`spacefill`);return r(`div`,{class:`msui-surface`,style:d,children:i(`div`,{class:`msui-form`,children:[r(`span`,{class:`msui-label`,children:`md (24px)`}),r(s,{"aria-label":`Medium`,options:f,value:e,onChange:t=>e.set(t)}),r(`span`,{class:`msui-label`,children:`sm (20px)`}),r(s,{size:`sm`,"aria-label":`Small`,options:f,value:t,onChange:e=>t.set(e)})]})})})},b=[`InAForm`,`Groups`,`Inline`,`Unavailable`,`Sizes`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const repr = state('cartoon');
    const color = state('chain-id');
    return <div class="msui-surface" style={panel}>
          <div class="msui-form">
            <span class="msui-label">Type</span>
            <Select size="sm" aria-label="Type" options={representations} value={repr} onChange={v => repr.set(v)} />
            <span class="msui-label">Color</span>
            <Select size="sm" aria-label="Color theme" options={colorThemes} value={color} onChange={v => color.set(v)} />
            <span class="msui-label">Value</span>
            <span class="msui-value">
              {repr} · {color}
            </span>
          </div>
        </div>;
  })
}`,...h.parameters?.docs?.source},description:{story:`In a form (\`size="sm"\`): each select a control in its row; opened (the default placement), the options float over it,
the current option on the field's text, and the rows after it stay where they are. A long list scrolls the current
option to its middle.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const value = state('entity-id');
    return <div class="msui-surface" style={panel}>
          <div class="msui-form">
            <span class="msui-label">Color</span>
            <Select size="sm" aria-label="Color theme" options={grouped} value={value} onChange={v => value.set(v)} />
          </div>
        </div>;
  })
}`,...g.parameters?.docs?.source},description:{story:`Grouped options: each group a fold (a chevron in its slot), the current option's open, its options a level in.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const value = state('chain-id');
    return <div class="msui-surface" style={panel}>
          <div class="msui-form">
            <span class="msui-label">Color</span>
            <Select size="sm" over={false} aria-label="Color theme" options={colorThemes} value={value} onChange={v => value.set(v)} />
            <span class="msui-label">Below</span>
            <span class="msui-value">This row moves down while the options are open.</span>
            <span class="msui-label">Value</span>
            <span class="msui-value">{value}</span>
          </div>
        </div>;
  })
}`,..._.parameters?.docs?.source},description:{story:"Inline (`over={false}`), the other placement: the options open under the field, in the flow, pushing the rows after\nit down (a list meant to stay in a panel's flow).",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const value = state('spin');
    return <div class="msui-surface" style={panel}>
          <div class="msui-form">
            <span class="msui-label">Animation</span>
            <Select size="sm" aria-label="Animation" options={[['spin', 'Spin'], ['rock', 'Rock'], ['story', 'Story'], ['trajectory', 'Trajectory']]} disabled={{
          story: 'No story: add a step in Snapshots',
          trajectory: 'No structure has more than one frame'
        }} value={value} onChange={v => value.set(v)} />
            <span class="msui-label">Value</span>
            <span class="msui-value">{value}</span>
          </div>
        </div>;
  })
}`,...v.parameters?.docs?.source},description:{story:"Unavailable options (`disabled`): listed greyed with their reason under the label (its description and tooltip), not\npicked by a press, skipped by the arrows; the current one unavailable, the focus opens on the first that is not.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const md = state('cartoon');
    const sm = state('spacefill');
    return <div class="msui-surface" style={panel}>
          <div class="msui-form">
            <span class="msui-label">md (24px)</span>
            <Select aria-label="Medium" options={representations} value={md} onChange={v => md.set(v)} />
            <span class="msui-label">sm (20px)</span>
            <Select size="sm" aria-label="Small" options={representations} value={sm} onChange={v => sm.set(v)} />
          </div>
        </div>;
  })
}`,...y.parameters?.docs?.source},description:{story:"The two sizes, as Button's: `md` (default) a row's height, on its own; `sm` a control, in a form row.",...y.parameters?.docs?.description}}}})))()}x();export{g as Groups,h as InAForm,_ as Inline,y as Sizes,v as Unavailable,b as __namedExportsOrder,u as default};