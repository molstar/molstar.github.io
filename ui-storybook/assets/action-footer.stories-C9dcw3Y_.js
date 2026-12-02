import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{o as n,t as r}from"./reactive-CC9dIcdU.js";import{n as i,r as a}from"./state-C4ROSwJx.js";import{n as o,t as s}from"./icon-BU2fdh5s.js";import{n as c,r as l,t as u}from"./jsx-runtime-DeFC4CPr.js";import{n as d,t as f}from"./action-footer-ZQh6Mths.js";import{n as p,t as m}from"./tooltip-BbqNqSrv.js";import{c as h,i as g,l as _,n as v,s as y,t as b}from"./support-CYVrEnc0.js";function x(e){return l(`div`,{style:`display: grid; gap: var(--msui-space-1);`,children:[c(b,{children:e.title}),l(`div`,{class:`msui-surface`,style:`width: 320px;`,children:[l(`div`,{class:`msui-row`,children:[c(`span`,{class:`msui-slot`,children:c(s,{name:`camera`})}),c(`span`,{children:`Image`})]}),l(`div`,{class:`msui-form`,children:[c(`label`,{class:`msui-label`,htmlFor:`story-af-name`,children:`Name`}),c(`input`,{id:`story-af-name`,class:`msui-control`,value:`1cbs`})]}),e.children]})]})}var S,C,w,T,E;function D(){return(D=e((()=>{r(),y(),i(),o(),m(),d(),u(),S={title:`Components/Action footer`},C={render:()=>_(()=>{let e=a(`none`),t=t=>()=>e.set(t);return l(`div`,{style:h,children:[c(x,{title:`Plain`,children:c(f,{label:`Download`,onApply:t(`download`)})}),c(x,{title:`Reset and info`,children:c(f,{label:`Save`,info:`1920 × 1080 px`,onReset:t(`reset`),onApply:t(`save`)})}),c(x,{title:`Secondary action`,children:c(f,{label:`Download`,secondary:{label:`Copy`,onClick:t(`copy`)},onApply:t(`download`)})}),l(v,{children:[`last: `,e.asReadonly,` (Enter in the field applies too)`]})]})})},w={render:()=>_(()=>{let e=a(!1);return l(`div`,{style:h,children:[c(x,{title:`Busy (press Apply)`,children:c(f,{label:`Apply`,busy:e.asReadonly,secondary:{label:`Copy`,onClick:()=>{}},onReset:()=>{},onApply:()=>{e.set(!0),setTimeout(()=>e.set(!1),1500)}})}),c(x,{title:`Disabled`,children:c(f,{label:`Apply`,disabled:n(!0),onApply:()=>{}})})]})})},T={render:()=>_(()=>c(`div`,{style:h,ref:e=>p(e),children:c(g,{children:()=>{let e=a(!1),n=a(`none`);return l(`div`,{style:`display: grid; gap: var(--msui-space-2);`,children:[c(x,{title:`Disabled, with its reason`,children:c(f,{label:`Apply`,disabled:t(e,e=>!e),reason:`Select something first.`,title:`Color the selection`,info:t(e,e=>e?`12 residues`:`Nothing selected`),onReset:()=>n.set(`reset`),onApply:()=>n.set(`apply`)})}),l(`label`,{style:`display: flex; gap: var(--msui-space-2); align-items: center;`,children:[c(`input`,{type:`checkbox`,onChange:t=>e.set(t.currentTarget.checked)}),`Something is selected`]}),c(x,{title:`No apply action`,children:c(f,{info:`Applied as you edit`,onReset:()=>n.set(`reset`)})}),l(v,{children:[`last: `,n.asReadonly]})]})}})}))},E=[`Layouts`,`States`,`DisabledReason`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const last = state('none');
    const did = (what: string) => () => last.set(what);
    return <div style={page}>
          <Block title="Plain">
            <ActionFooter label="Download" onApply={did('download')} />
          </Block>
          <Block title="Reset and info">
            <ActionFooter label="Save" info="1920 × 1080 px" onReset={did('reset')} onApply={did('save')} />
          </Block>
          <Block title="Secondary action">
            <ActionFooter label="Download" secondary={{
          label: 'Copy',
          onClick: did('copy')
        }} onApply={did('download')} />
          </Block>
          <Note>last: {last.asReadonly} (Enter in the field applies too)</Note>
        </div>;
  })
}`,...C.parameters?.docs?.source},description:{story:`A plain footer, one with reset and an info line, and one with a secondary action; each echoes what it did.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const busy = state(false);
    const apply = () => {
      busy.set(true);
      setTimeout(() => busy.set(false), 1500);
    };
    return <div style={page}>
          <Block title="Busy (press Apply)">
            <ActionFooter label="Apply" busy={busy.asReadonly} secondary={{
          label: 'Copy',
          onClick: () => {}
        }} onReset={() => {}} onApply={apply} />
          </Block>
          <Block title="Disabled">
            <ActionFooter label="Apply" disabled={of(true)} onApply={() => {}} />
          </Block>
        </div>;
  })
}`,...w.parameters?.docs?.source},description:{story:`Busy: applying shows a spinner and disables the action for 1.5 s; disabled: not possible yet, no spinner.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={page} ref={(el: HTMLElement) => installTooltips(el)}>
        <ThemePair>
          {() => {
        const selected = state(false);
        const last = state('none');
        return <div style="display: grid; gap: var(--msui-space-2);">
                <Block title="Disabled, with its reason">
                  <ActionFooter label="Apply" disabled={derive(selected, s => !s)} reason="Select something first." title="Color the selection" info={derive(selected, s => s ? '12 residues' : 'Nothing selected')} onReset={() => last.set('reset')} onApply={() => last.set('apply')} />
                </Block>
                <label style="display: flex; gap: var(--msui-space-2); align-items: center;">
                  <input type="checkbox" onChange={e => selected.set((e.currentTarget as HTMLInputElement).checked)} />
                  Something is selected
                </label>
                <Block title="No apply action">
                  <ActionFooter info="Applied as you edit" onReset={() => last.set('reset')} />
                </Block>
                <Note>last: {last.asReadonly}</Note>
              </div>;
      }}
        </ThemePair>
      </div>)
}`,...T.parameters?.docs?.source},description:{story:'A disabled action that says why (`reason`): hover it, or Tab to it, and its tooltip says "Select something first."\n(it stays focusable, `aria-disabled`, the reason its accessible description); tick "Something is selected" and it\napplies, its own tooltip (`title`) instead. Then a footer with no apply action (a block that applies as it is edited):\nset defaults and its info line only. Light and dark.',...T.parameters?.docs?.description}}}})))()}D();export{T as DisabledReason,C as Layouts,w as States,E as __namedExportsOrder,S as default};