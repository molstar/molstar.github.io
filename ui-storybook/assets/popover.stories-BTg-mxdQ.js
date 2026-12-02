import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{H as t,lt as n,s as r}from"./registry-CwTs2_wf.js";import{n as i,r as a}from"./state-C4ROSwJx.js";import{n as o,t as s}from"./icon-BU2fdh5s.js";import{i as c,n as l}from"./button-DQVqugRL.js";import{n as u,r as d,t as f}from"./jsx-runtime-DeFC4CPr.js";import{n as p,t as m}from"./text-input-Bi_7FU7a.js";import{a as h,r as g}from"./select-4A6YXplx.js";import{n as _,t as v}from"./popover-ChT0StYN.js";import{n as y,t as b}from"./tooltip-BbqNqSrv.js";import{l as x,s as S}from"./support-CYVrEnc0.js";var C,w,T;function E(){return(E=e((()=>{r(),S(),i(),c(),o(),h(),p(),b(),_(),f(),C={title:`Components/Popover`},w={render:()=>x(()=>{let e=a(!1),r=a(`auto`),i=a(`Scene`),o;return d(`div`,{ref:e=>n(y(e)),class:`msui-surface`,style:`width: 420px; margin: var(--msui-space-4);`,children:[d(`div`,{class:`msui-header`,style:`justify-content: space-between; padding-inline-end: var(--msui-space-1);`,children:[`Structure`,u(`span`,{ref:e=>o=e,children:u(l,{variant:`ghost`,icon:u(s,{name:`settings`}),title:`Scene defaults`,pressed:e,onClick:()=>e.set(!e.value)})})]}),u(t,{when:e,children:()=>u(v,{anchor:o,title:`Scene defaults`,onClose:()=>e.set(!1),children:d(`div`,{class:`msui-form`,children:[u(`span`,{class:`msui-label`,children:`Name`}),u(m,{size:`sm`,"aria-label":`Name`,value:i,onInput:e=>i.set(e)}),u(`span`,{class:`msui-label`,children:`Quality`}),u(g,{size:`sm`,over:!0,"aria-label":`Quality`,options:[[`auto`,`Auto`],[`low`,`Low`],[`medium`,`Medium`],[`high`,`High`]],value:r,onChange:e=>r.set(e)})]})})})]})})},T=[`Settings`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const open = state(false);
    const quality = state('auto');
    const name = state('Scene');
    let anchor!: HTMLElement;
    return <div ref={(el: HTMLElement) => onCleanup(installTooltips(el))} class="msui-surface" style="width: 420px; margin: var(--msui-space-4);">
          <div class="msui-header" style="justify-content: space-between; padding-inline-end: var(--msui-space-1);">
            Structure
            <span ref={(el: HTMLElement) => anchor = el}>
              <Button variant="ghost" icon={<Icon name="settings" />} title="Scene defaults" pressed={open} onClick={() => open.set(!open.value)} />
            </span>
          </div>
          <Show when={open}>
            {() => <Popover anchor={anchor} title="Scene defaults" onClose={() => open.set(false)}>
                <div class="msui-form">
                  <span class="msui-label">Name</span>
                  <TextInput size="sm" aria-label="Name" value={name} onInput={v => name.set(v)} />
                  <span class="msui-label">Quality</span>
                  <Select size="sm" over aria-label="Quality" options={[['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']]} value={quality} onChange={v => quality.set(v)} />
                </div>
              </Popover>}
          </Show>
        </div>;
  })
}`,...w.parameters?.docs?.source},description:{story:`A header's settings: the button opens a panel of controls under it, its right edge on the button's. Its title is a
header on the inset; the form in it puts its labels on the inset and its fields up to the inner padding. Escape or a
press outside closes it; a select opened from it keeps it.`,...w.parameters?.docs?.description}}}})))()}E();export{w as Settings,T as __namedExportsOrder,C as default};