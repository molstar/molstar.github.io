import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{lt as t,s as n}from"./registry-CwTs2_wf.js";import{n as r,r as i}from"./state-C4ROSwJx.js";import{n as a,r as o,t as s}from"./jsx-runtime-DeFC4CPr.js";import{n as c,t as l}from"./text-input-Bi_7FU7a.js";import{a as u,r as d}from"./select-4A6YXplx.js";import{n as f,t as p}from"./tooltip-BbqNqSrv.js";import{n as m,t as h}from"./choices-T0Tjleml.js";import{l as g,s as _}from"./support-CYVrEnc0.js";function v(e){return a(`div`,{ref:e=>t(f(e)),class:`msui-surface`,style:`width: ${e.width??360}px; margin: var(--msui-space-4);`,children:e.children})}var y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),_(),r(),u(),c(),p(),m(),s(),y={title:`Components/Choices`},b=[{id:`default`,label:`Default`},{id:`cartoon`,label:`Cartoon`},{id:`spacefill`,label:`Spacefill`},{id:`surface`,label:`Surface`}],x={render:()=>g(()=>{let e=i(`cartoon`),t=i(`1tqn`),n=i(`chain-id`);return a(v,{width:420,children:o(`div`,{class:`msui-form`,children:[a(`span`,{class:`msui-label`,children:`Name`}),a(l,{size:`sm`,"aria-label":`Name`,value:t,onInput:e=>t.set(e)}),a(h,{label:`Quick style`,choices:b,active:e,onPick:t=>e.set(t)}),a(`span`,{class:`msui-label`,children:`Color`}),a(d,{size:`sm`,"aria-label":`Color`,options:[[`chain-id`,`Chain Id`],[`uniform`,`Uniform`]],value:n,onChange:e=>n.set(e)}),a(`span`,{class:`msui-label`,children:`Active`}),a(`span`,{class:`msui-value`,children:e})]})})})},S={render:()=>g(()=>{let e=i(`none`);return a(v,{children:o(`div`,{class:`msui-form`,children:[a(h,{label:`Wiggle`,choices:[{id:`dynamics`,label:`Dynamics`},{id:`uncertainty`,label:`Uncertainty`},{id:`clear`,label:`Clear`,title:`Stop the wiggle`}],onPick:t=>e.set(t)}),a(`span`,{class:`msui-label`,children:`Picked`}),a(`span`,{class:`msui-value`,children:e})]})})})},C={render:()=>g(()=>{let e=i(`front`),t=i(`show`);return a(v,{children:o(`div`,{class:`msui-form`,children:[a(h,{label:`Visibility`,choices:[{id:`show`,label:`Show`,icon:`eye`},{id:`hide`,label:`Hide`,icon:`eye-off`}],active:t,onPick:e=>t.set(e)}),a(h,{label:`View`,iconOnly:!0,choices:[{id:`front`,label:`Front`,icon:`scan`},{id:`side`,label:`Side`,icon:`flip-vertical-2`},{id:`top`,label:`Top`,icon:`layers`},{id:`reset`,label:`Reset`,icon:`rotate-ccw`,title:`Reset the camera`}],active:e,onPick:t=>e.set(t)}),a(`span`,{class:`msui-label`,children:`View`}),a(`span`,{class:`msui-value`,children:e})]})})})},w={render:()=>g(()=>{let e=i(`cartoon`);return a(v,{children:a(`div`,{class:`msui-form`,children:a(h,{label:`Quick style`,choices:[{id:`default`,label:`Default`},{id:`cartoon`,label:`Cartoon`},{id:`spacefill`,label:`Spacefill`,disabled:`Too many atoms for spacefill`},{id:`surface`,label:`Surface`}],active:e,onPick:t=>e.set(t)})})})})},T=[`Cartoon`,`Backbone`,`Ball & Stick`,`Spacefill`,`Surface`,`Gaussian`,`Putty`,`Label`,`Ellipsoid`].map(e=>({id:e.toLowerCase(),label:e})),E={render:()=>g(()=>{let e=i(`cartoon`),t=i(`surface`);return a(v,{children:o(`div`,{class:`msui-form`,children:[a(h,{label:`As many as fit`,choices:T,active:e,onPick:t=>e.set(t)}),a(h,{label:`Three columns`,columns:3,choices:T,active:t,onPick:e=>t.set(e)}),a(`span`,{class:`msui-label`,children:`After`}),a(`span`,{class:`msui-value`,children:`on the row grid`})]})})})},D={render:()=>g(()=>{let e=i(`default`);return a(v,{width:240,children:a(`div`,{class:`msui-form`,children:a(h,{label:`Representation`,choices:[{id:`default`,label:`Default`},{id:`cartoon`,label:`Cartoon`},{id:`spacefill`,label:`Spacefill`},{id:`surface`,label:`Molecular surface`}],active:e,onPick:t=>e.set(t)})})})})},O={render:()=>g(()=>a(v,{children:a(`div`,{style:`padding-inline: var(--msui-inner);`,children:a(h,{"aria-label":`Quick style`,choices:b,onPick:()=>{}})})}))},k=[`InAForm`,`Actions`,`Icons`,`Disabled`,`Many`,`Narrow`,`Standalone`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const style = state<string | undefined>('cartoon');
    const name = state('1tqn');
    const color = state('chain-id');
    return <Panel width={420}>
          <div class="msui-form">
            <span class="msui-label">Name</span>
            <TextInput size="sm" aria-label="Name" value={name} onInput={v => name.set(v)} />
            <Choices label="Quick style" choices={quickStyles} active={style} onPick={id => style.set(id)} />
            <span class="msui-label">Color</span>
            <Select size="sm" aria-label="Color" options={[['chain-id', 'Chain Id'], ['uniform', 'Uniform']]} value={color} onChange={v => color.set(v)} />
            <span class="msui-label">Active</span>
            <span class="msui-value">{style}</span>
          </div>
        </Panel>;
  })
}`,...x.parameters?.docs?.source},description:{story:`In a form, with an active choice: a single-select group (a radio group: Tab reaches the checked choice, the arrows,
Home and End move and pick). Its label is in the form's label column and its choices start where the fields do and
end where they end; each line of choices is a form row.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const picked = state('none');
    return <Panel>
          <div class="msui-form">
            <Choices label="Wiggle" choices={[{
          id: 'dynamics',
          label: 'Dynamics'
        }, {
          id: 'uncertainty',
          label: 'Uncertainty'
        }, {
          id: 'clear',
          label: 'Clear',
          title: 'Stop the wiggle'
        }]} onPick={id => picked.set(id)} />
            <span class="msui-label">Picked</span>
            <span class="msui-value">{picked}</span>
          </div>
        </Panel>;
  })
}`,...S.parameters?.docs?.source},description:{story:`Without an active choice: a row of one-click actions (plain buttons, each a Tab stop); the pick echoed below.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const view = state<string | undefined>('front');
    const visibility = state<string | undefined>('show');
    return <Panel>
          <div class="msui-form">
            <Choices label="Visibility" choices={[{
          id: 'show',
          label: 'Show',
          icon: 'eye'
        }, {
          id: 'hide',
          label: 'Hide',
          icon: 'eye-off'
        }]} active={visibility} onPick={id => visibility.set(id)} />
            <Choices label="View" iconOnly choices={[{
          id: 'front',
          label: 'Front',
          icon: 'scan'
        }, {
          id: 'side',
          label: 'Side',
          icon: 'flip-vertical-2'
        }, {
          id: 'top',
          label: 'Top',
          icon: 'layers'
        }, {
          id: 'reset',
          label: 'Reset',
          icon: 'rotate-ccw',
          title: 'Reset the camera'
        }]} active={view} onPick={id => view.set(id)} />
            <span class="msui-label">View</span>
            <span class="msui-value">{view}</span>
          </div>
        </Panel>;
  })
}`,...C.parameters?.docs?.source},description:{story:`Icons with labels, and icon-only choices: each named by its label, which is also its tooltip.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const style = state<string | undefined>('cartoon');
    return <Panel>
          <div class="msui-form">
            <Choices label="Quick style" choices={[{
          id: 'default',
          label: 'Default'
        }, {
          id: 'cartoon',
          label: 'Cartoon'
        }, {
          id: 'spacefill',
          label: 'Spacefill',
          disabled: 'Too many atoms for spacefill'
        }, {
          id: 'surface',
          label: 'Surface'
        }]} active={style} onPick={id => style.set(id)} />
          </div>
        </Panel>;
  })
}`,...w.parameters?.docs?.source},description:{story:`A disabled choice: greyed, its reason in its tooltip, not picked, skipped by the arrows.`,...w.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const a = state<string | undefined>('cartoon');
    const b = state<string | undefined>('surface');
    return <Panel>
          <div class="msui-form">
            <Choices label="As many as fit" choices={many} active={a} onPick={id => a.set(id)} />
            <Choices label="Three columns" columns={3} choices={many} active={b} onPick={id => b.set(id)} />
            <span class="msui-label">After</span>
            <span class="msui-value">on the row grid</span>
          </div>
        </Panel>;
  })
}`,...E.parameters?.docs?.source},description:{story:"Many choices wrap into rows of equal columns (as many as fit, or `columns`); each line is a form row, so the rows\nafter them stay on the row grid.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const active = state<string | undefined>('default');
    return <Panel width={240}>
          <div class="msui-form">
            <Choices label="Representation" choices={[{
          id: 'default',
          label: 'Default'
        }, {
          id: 'cartoon',
          label: 'Cartoon'
        }, {
          id: 'spacefill',
          label: 'Spacefill'
        }, {
          id: 'surface',
          label: 'Molecular surface'
        }]} active={active} onPick={id => active.set(id)} />
          </div>
        </Panel>;
  })
}`,...D.parameters?.docs?.source},description:{story:`Narrow: the choices wrap into fewer columns, each still as wide as the widest label (never cut).`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Panel>
        <div style="padding-inline: var(--msui-inner);">
          <Choices aria-label="Quick style" choices={quickStyles} onPick={() => {}} />
        </div>
      </Panel>)
}`,...O.parameters?.docs?.source},description:{story:`On its own (no form, no label): the choices take the width they are given.`,...O.parameters?.docs?.description}}}})))()}A();export{S as Actions,w as Disabled,C as Icons,x as InAForm,E as Many,D as Narrow,O as Standalone,k as __namedExportsOrder,y as default};