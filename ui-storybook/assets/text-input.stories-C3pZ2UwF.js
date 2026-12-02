import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n}from"./state-C4ROSwJx.js";import{n as r,r as i,t as a}from"./jsx-runtime-DeFC4CPr.js";import{n as o,t as s}from"./text-input-Bi_7FU7a.js";import{l as c,s as l}from"./support-CYVrEnc0.js";var u,d,f,p,m;function h(){return(h=e((()=>{l(),t(),o(),a(),u={title:`Components/Text input`},d=`width: 320px; margin: var(--msui-space-4);`,f={render:()=>c(()=>{let e=n(`1tqn`),t=n(``);return r(`div`,{class:`msui-surface`,style:d,children:i(`div`,{class:`msui-form`,children:[r(`span`,{class:`msui-label`,children:`PDB ID`}),r(s,{size:`sm`,"aria-label":`PDB ID`,placeholder:`e.g. 1tqn`,value:e,onInput:t=>e.set(t)}),r(`span`,{class:`msui-label`,children:`Value`}),r(`span`,{class:`msui-value`,children:e}),r(`span`,{class:`msui-label`,children:`API key`}),r(s,{size:`sm`,type:`password`,"aria-label":`API key`,value:t,onInput:e=>t.set(e)}),r(`span`,{class:`msui-label`,children:`Disabled`}),r(s,{size:`sm`,"aria-label":`Disabled`,value:`read only`,disabled:!0})]})})})},p={render:()=>c(()=>{let e=n(``),t=n(``);return i(`div`,{class:`msui-surface`,style:d,children:[r(`div`,{style:`display: grid; padding: var(--msui-space-1) var(--msui-inner);`,children:r(s,{search:!0,placeholder:`Filter, then Enter`,"aria-label":`Filter`,value:e,onInput:t=>e.set(t),onSubmit:e=>t.set(e)})}),i(`div`,{class:`msui-form`,children:[r(`span`,{class:`msui-label`,children:`Typed`}),r(`span`,{class:`msui-value`,children:e}),r(`span`,{class:`msui-label`,children:`Submitted`}),r(`span`,{class:`msui-value`,children:t})]})]})})},m=[`InAForm`,`Search`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const id = state('1tqn');
    const key = state('');
    return <div class="msui-surface" style={panel}>
          <div class="msui-form">
            <span class="msui-label">PDB ID</span>
            <TextInput size="sm" aria-label="PDB ID" placeholder="e.g. 1tqn" value={id} onInput={v => id.set(v)} />
            <span class="msui-label">Value</span>
            <span class="msui-value">{id}</span>
            <span class="msui-label">API key</span>
            <TextInput size="sm" type="password" aria-label="API key" value={key} onInput={v => key.set(v)} />
            <span class="msui-label">Disabled</span>
            <TextInput size="sm" aria-label="Disabled" value="read only" disabled />
          </div>
        </div>;
  })
}`,...f.parameters?.docs?.source},description:{story:'In a form (`size="sm"`): the field is a control in its row, its text where a plain value\'s starts; the value follows the typing.',...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const query = state('');
    const submitted = state('');
    return <div class="msui-surface" style={panel}>
          <div style="display: grid; padding: var(--msui-space-1) var(--msui-inner);">
            <TextInput search placeholder="Filter, then Enter" aria-label="Filter" value={query} onInput={v => query.set(v)} onSubmit={v => submitted.set(v)} />
          </div>
          <div class="msui-form">
            <span class="msui-label">Typed</span>
            <span class="msui-value">{query}</span>
            <span class="msui-label">Submitted</span>
            <span class="msui-value">{submitted}</span>
          </div>
        </div>;
  })
}`,...p.parameters?.docs?.source},description:{story:`On its own (the default size, a row's height: 24px), a search field: Escape empties it; Enter submits (echoed below).`,...p.parameters?.docs?.description}}}})))()}h();export{f as InAForm,p as Search,m as __namedExportsOrder,u as default};