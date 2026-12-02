import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{lt as t,s as n}from"./registry-CwTs2_wf.js";import{n as r,r as i}from"./state-C4ROSwJx.js";import{n as a,r as o,t as s}from"./jsx-runtime-DeFC4CPr.js";import{n as c,t as l}from"./segmented-DndDAx9q.js";import{n as u,t as d}from"./tooltip-BbqNqSrv.js";import{i as f,l as p,n as m,s as h,t as g}from"./support-CYVrEnc0.js";function _(e){return a(`div`,{ref:e=>t(u(e)),class:`msui-surface`,style:`display: grid; gap: var(--msui-space-4); width: ${e.width??320}px; margin: var(--msui-space-4); padding: var(--msui-space-3); border-radius: var(--msui-radius-lg);`,children:e.children})}var v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),h(),r(),d(),c(),s(),v={title:`Components/Segmented`},y=[{value:`cartoon`,label:`Cartoon`,icon:`cartoon`},{value:`ball-and-stick`,label:`Ball & stick`,icon:`ball-and-stick`},{value:`spacefill`,label:`Spacefill`,icon:`spacefill`},{value:`molecular-surface`,label:`Surface`,icon:`surface`},{value:`gaussian-surface`,label:`Gaussian surface`,icon:`volume`},{value:`putty`,label:`Putty`,icon:`worm`},{value:`line`,label:`Line`,icon:`line-squiggle`}],b={render:()=>p(()=>{let e=i(`ball-and-stick`);return a(_,{children:a(l,{label:`Type`,options:y,value:e,iconOnly:!0})})})},x={render:()=>p(()=>{let e=i(`auto`),t=i(`ortho`);return o(_,{children:[a(l,{label:`Quality`,value:e,options:[{value:`auto`,label:`Auto`},{value:`low`,label:`Low`},{value:`medium`,label:`Medium`},{value:`high`,label:`High`}]}),a(l,{label:`Camera`,value:t,options:[{value:`ortho`,label:`Orthographic`,icon:`box`},{value:`persp`,label:`Perspective`,icon:`axis-3d`}]})]})})},S={render:()=>p(()=>{let e=i(`cartoon`),t=i(`left`);return o(_,{width:360,children:[a(g,{children:`md`}),a(l,{"aria-label":`Type`,options:y.slice(0,4),value:e,iconOnly:!0}),a(g,{children:`sm, in a form row`}),o(`div`,{class:`msui-form`,children:[a(`span`,{class:`msui-label`,children:`Label position`}),a(l,{size:`sm`,"aria-label":`Label position`,value:t,options:[{value:`left`,label:`Left`},{value:`center`,label:`Center`},{value:`right`,label:`Right`}]}),a(`span`,{class:`msui-label`,children:`Type`}),a(l,{size:`sm`,"aria-label":`Type`,options:y.slice(0,4),value:e,iconOnly:!0})]})]})})},C={render:()=>p(()=>{let e=i(`cartoon`),t=y.map(e=>e.value===`gaussian-surface`?{...e,disabled:`Gaussian surface: too many atoms`}:e.value===`putty`?{...e,disabled:!0}:e);return a(_,{children:a(l,{label:`Type`,options:t,value:e,iconOnly:!0})})})},w={render:()=>p(()=>{let e=i(`gaussian-surface`);return o(_,{width:200,children:[a(l,{label:`Representation type`,options:y,value:e,iconOnly:!0}),a(m,{children:`200px wide: seven 24px segments and the well's padding fit in its 176px.`})]})})},T={render:()=>p(()=>a(f,{children:()=>{let e=i(`cartoon`),t=i(`image`);return o(_,{children:[a(l,{label:`Type`,options:y.slice(0,5),value:e,iconOnly:!0,size:`lg`}),a(l,{label:`Type`,options:y.slice(0,5),value:`backbone`,valueLabel:`Backbone`,iconOnly:!0,size:`lg`}),a(l,{options:[{value:`image`,label:`Image`,icon:`image`},{value:`animation`,label:`Animation`,icon:`clapperboard`}],value:t,"aria-label":`Output`})]})}}))},E=[`RepresentationType`,`Text`,`Sizes`,`Disabled`,`NarrowPanel`,`Strip`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const type = state('ball-and-stick');
    return <Panel>
          <Segmented label="Type" options={types} value={type} iconOnly />
        </Panel>;
  })
}`,...b.parameters?.docs?.source},description:{story:`A representation's type: the types as their icons, the chosen one raised in the well; the heading names it. Hover a
segment for its name; Tab reaches the chosen one, the arrows, Home and End move and pick.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const quality = state('auto');
    const view = state('ortho');
    return <Panel>
          <Segmented label="Quality" value={quality} options={[{
        value: 'auto',
        label: 'Auto'
      }, {
        value: 'low',
        label: 'Low'
      }, {
        value: 'medium',
        label: 'Medium'
      }, {
        value: 'high',
        label: 'High'
      }]} />
          <Segmented label="Camera" value={view} options={[{
        value: 'ortho',
        label: 'Orthographic',
        icon: 'box'
      }, {
        value: 'persp',
        label: 'Perspective',
        icon: 'axis-3d'
      }]} />
        </Panel>;
  })
}`,...x.parameters?.docs?.source},description:{story:`Text segments: the labels themselves, equal while they fit. With icons and text, the icon leads.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const type = state('cartoon');
    const align = state('left');
    return <Panel width={360}>
          <Heading>md</Heading>
          <Segmented aria-label="Type" options={types.slice(0, 4)} value={type} iconOnly />
          <Heading>sm, in a form row</Heading>
          <div class="msui-form">
            <span class="msui-label">Label position</span>
            <Segmented size="sm" aria-label="Label position" value={align} options={[{
          value: 'left',
          label: 'Left'
        }, {
          value: 'center',
          label: 'Center'
        }, {
          value: 'right',
          label: 'Right'
        }]} />
            <span class="msui-label">Type</span>
            <Segmented size="sm" aria-label="Type" options={types.slice(0, 4)} value={type} iconOnly />
          </div>
        </Panel>;
  })
}`,...S.parameters?.docs?.source},description:{story:"The sizes: `md` (segments a row high in a well a header high, 16px icons) on its own; `sm` (segments a control high in\na well a row high, 12px icons) in a form row, its label in the label column.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const type = state('cartoon');
    const options: SegmentedOption<string>[] = types.map(o => o.value === 'gaussian-surface' ? {
      ...o,
      disabled: 'Gaussian surface: too many atoms'
    } : o.value === 'putty' ? {
      ...o,
      disabled: true
    } : o);
    return <Panel>
          <Segmented label="Type" options={options} value={type} iconOnly />
        </Panel>;
  })
}`,...C.parameters?.docs?.source},description:{story:`Types that do not apply to this structure: greyed, never picked, skipped by the arrows; one says why in its tooltip.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const type = state('gaussian-surface');
    return <Panel width={200}>
          <Segmented label="Representation type" options={types} value={type} iconOnly />
          <Note>200px wide: seven 24px segments and the well's padding fit in its 176px.</Note>
        </Panel>;
  })
}`,...w.parameters?.docs?.source},description:{story:`In a narrow panel (a docked side panel): the segments shrink to squares and stay whole; the heading's value wraps
under its label when they do not fit on one line.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <ThemePair>
        {() => {
      const type = state('cartoon');
      const tab = state('image');
      return <Panel>
              <Segmented label="Type" options={types.slice(0, 5)} value={type} iconOnly size="lg" />
              <Segmented label="Type" options={types.slice(0, 5)} value="backbone" valueLabel="Backbone" iconOnly size="lg" />
              <Segmented options={[{
          value: 'image',
          label: 'Image',
          icon: 'image'
        }, {
          value: 'animation',
          label: 'Animation',
          icon: 'clapperboard'
        }]} value={tab} aria-label="Output" />
            </Panel>;
    }}
      </ThemePair>)
}`,...T.parameters?.docs?.source},description:{story:"A strip of primary choices (`lg`: 32 px segments, 20 px icons in a 40 px well) at its column's full width, the\nsegments equal; its caption names the value, also one the strip has no shortcut for (`valueLabel`). Under it, tabs of\nan icon and a word. Light and dark.",...T.parameters?.docs?.description}}}})))()}D();export{C as Disabled,w as NarrowPanel,b as RepresentationType,S as Sizes,T as Strip,x as Text,E as __namedExportsOrder,v as default};