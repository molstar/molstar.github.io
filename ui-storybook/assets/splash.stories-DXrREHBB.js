import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{F as t,H as n,lt as r,s as i}from"./registry-CwTs2_wf.js";import{t as a}from"./frame-BiimKDba.js";import{n as o,r as s}from"./state-C4ROSwJx.js";import{i as c,n as l}from"./button-DQVqugRL.js";import{n as u,r as d,t as f}from"./jsx-runtime-DeFC4CPr.js";import{n as p,t as m}from"./splash-1VSoinvv.js";import{a as h,n as g,r as _,t as v}from"./stage-model-DyM_wfF4.js";import{l as y,s as b}from"./support-CYVrEnc0.js";import{n as x,r as S}from"./placeholders-DqRy1knR.js";var C,w,T,E;function D(){return(D=e((()=>{b(),i(),o(),c(),h(),g(),S(),p(),f(),C={title:`Components/Splash`},w={render:()=>y(()=>{let e=new v({background:`#f4f5f7`});return r(()=>e.dispose()),u(`div`,{style:`position: relative; display: flex; height: 100vh`,children:u(_,{model:e,canvas:u(x,{}),lead:d(`div`,{style:`display: flex; gap: var(--msui-space-2)`,children:[u(l,{size:`sm`,onClick:()=>e.setEmpty(!1),children:`Load`}),u(l,{size:`sm`,onClick:()=>e.setEmpty(!0),children:`Clear`})]})})})})},T={render:()=>y(()=>{let e=s(!0),r=s(0),i=t(()=>{r.set(a.requested),i.start(1e3)});return i.start(0),d(`div`,{style:`display: grid; gap: var(--msui-space-4); justify-items: center; padding: calc(24 * var(--msui-unit)) var(--msui-space-5)`,children:[u(n,{when:e,children:()=>u(m,{})}),d(`span`,{style:`color: var(--msui-text-muted)`,class:`msui-num`,children:[`frames asked for on the page: `,r]}),u(l,{size:`sm`,onClick:()=>e.set(!e.value),children:`Show or hide`})]})})},E=[`Glass`,`Idle`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const stage = new StageModel({
      background: '#f4f5f7'
    });
    onCleanup(() => stage.dispose());
    return <div style="position: relative; display: flex; height: 100vh">
          <Stage model={stage} canvas={<StagePlaceholder />} lead={<div style="display: flex; gap: var(--msui-space-2)">
                <Button size="sm" onClick={() => stage.setEmpty(false)}>
                  Load
                </Button>
                <Button size="sm" onClick={() => stage.setEmpty(true)}>
                  Clear
                </Button>
              </div>} />
        </div>;
  })
}`,...w.parameters?.docs?.source},description:{story:`The stage empty: after its wait the glass assembles; press it, it shatters and gathers again. Load and Clear.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const shown = state(true);
    const counted = state(0);
    // Read once a second (a timer, not a frame: reading must not keep frames coming).
    const read = restartable(() => {
      counted.set(FrameCounts.requested);
      read.start(1000);
    });
    read.start(0);
    return <div style="display: grid; gap: var(--msui-space-4); justify-items: center; padding: calc(24 * var(--msui-unit)) var(--msui-space-5)">
          <Show when={shown}>{() => <GlassSplash />}</Show>
          <span style="color: var(--msui-text-muted)" class="msui-num">
            frames asked for on the page: {counted}
          </span>
          <Button size="sm" onClick={() => shown.set(!shown.value)}>
            Show or hide
          </Button>
        </div>;
  })
}`,...T.parameters?.docs?.source},description:{story:`At rest: once assembled it asks for no frames (the count stops); hover it and it moves, then rests again.`,...T.parameters?.docs?.description}}}})))()}D();export{w as Glass,T as Idle,E as __namedExportsOrder,C as default};