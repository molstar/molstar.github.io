import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./model-BxDlfbum.js";import{t as r}from"./reactive-CC9dIcdU.js";import{lt as i,s as a}from"./registry-CwTs2_wf.js";import{n as o,r as s,t as c}from"./jsx-runtime-DeFC4CPr.js";import{n as l,t as u}from"./tooltip-BbqNqSrv.js";import{n as d,t as f}from"./status-model-CiivCj5z.js";import{r as p,t as m}from"./stepper-model-BA0UO9ic.js";import{S as h,a as g,l as _,x as v}from"./playback-CWSO8neX.js";import{a as y,n as b,r as x,t as S}from"./stage-model-DyM_wfF4.js";import{n as C,t as w}from"./toolbar-DNtDjMTY.js";import{a as T,r as E}from"./status-line-Cm-fKvu6.js";import{l as D,n as O,s as k,t as A}from"./support-CYVrEnc0.js";import{a as j,i as M,n as N,o as P}from"./demo-CesCMhBh.js";function F(e){let t=new v({steps:B,intervalMs:3500,...e});return i(()=>t.dispose()),t}function I(e){return o(`div`,{ref:e=>i(l(e)),style:`display: grid; gap: var(--msui-space-4); align-content: start; justify-items: start; padding: var(--msui-space-6); min-height: 100vh; background: var(--msui-surface-sunken);`,children:e.children})}function L(e,t=`full`){return o(g,{sequence:e.sequence,clip:e.clip,layout:t,label:`Story`})}function R(e){let n=new S({empty:!1});i(()=>n.dispose());let r=new f;i(()=>r.retire()),r.post(`Loaded the story · 5 steps`,`success`);let a=F({index:1}),s=t(n.compact,e=>e?`compact`:`full`);return o(M,{width:e.width,height:e.height,children:o(x,{model:n,canvas:o(N,{stage:n}),status:o(E,{status:r}),lead:o(g,{sequence:a.sequence,clip:a.clip,layout:s,foldable:!0,label:`Story`}),corner:o(w,{groups:j(),stage:n})})})}var z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{r(),k(),a(),P(),y(),b(),C(),T(),d(),u(),h(),_(),p(),c(),z={title:`Components/Playback bar`},B=[{title:`Overview`},{title:`The pocket opens`,clip:2.5},{title:`The ligand docks`,clip:1.5,autoplay:!1},{title:`Rock and roll`,clip:3,loop:!0},{title:`Summary`}],V={render:()=>D(()=>{let e=new n(!1);return s(I,{children:[o(O,{children:`The steps and, on a step with an animation, its control (the film): a press shows the scrubber, the time and the animation's button (a replay glyph, never the story's ▶); pressed again it folds. While the animation plays folded, a hairline under the film is its progress. Step 1 and 5 have none: nothing of it shows, and the step buttons stay put (the bar grows to the right). The two bars under the heading share one state, as a viewer keeps it.`}),(()=>{let e=F({index:1});return o(g,{sequence:e.sequence,clip:e.clip,foldable:!0,label:`Story`})})(),o(A,{children:`Unfolded (the same state, kept by the host)`}),(()=>{let t=F({index:3});return o(g,{sequence:t.sequence,clip:t.clip,foldable:!0,expanded:e,label:`Story`})})(),(()=>{let t=F({index:2});return o(g,{sequence:t.sequence,clip:t.clip,foldable:!0,expanded:e,label:`Story`})})(),o(A,{children:`One step with an animation: nothing to fold beside, the part shows`}),(()=>{let e=F({steps:[{title:`Opening`,clip:4,autoplay:!1}]});return o(g,{sequence:e.sequence,clip:e.clip,foldable:!0,label:`Story`})})()]})})},H={render:()=>D(()=>{let e=F({index:0}),t=F({index:0,keepClip:!0});return s(I,{children:[o(O,{children:`Step 1 of a story whose other steps have animations. Next shows step 2's control.`}),o(g,{sequence:e.sequence,clip:e.clip,foldable:!0,label:`Story`}),o(A,{children:`Kept: the part disabled with why (a host's option)`}),o(g,{sequence:t.sequence,clip:t.clip,label:`Story`})]})})},U={render:()=>D(()=>{let e=F({index:1});return o(I,{children:s(`div`,{style:`width: 340px; display: grid; gap: var(--msui-space-2); padding: var(--msui-space-3); background: var(--msui-surface); border: 1px solid var(--msui-line); border-radius: var(--msui-radius-lg);`,children:[o(`strong`,{children:`The pocket opens`}),o(g,{sequence:e.sequence,clip:e.clip,foldable:!0,variant:`inline`,label:`Story`}),o(`span`,{style:`color: var(--msui-text-muted);`,children:`The step's description follows the bar.`})]})})})},W={render:()=>D(()=>s(I,{children:[o(O,{children:`Unfolded, every part. Steps 1 and 5 have no animation: nothing of it shows. Steps 2 and 4 play on show (4 loops); step 3 waits for its play.`}),L(F({})),o(A,{children:`One step with an animation: only its part`}),L(F({steps:[{title:`Opening`,clip:4,autoplay:!1}]})),o(A,{children:`No animation anywhere: the steps only`}),L(F({steps:[{title:`A`},{title:`B`},{title:`C`}]}))]}))},G={render:()=>D(()=>s(I,{children:[L(F({index:1}),`compact`),o(A,{children:`At 280 px: the position goes too`}),o(`div`,{style:`width: 280px`,children:L(F({index:3}),`compact`)})]}))},K={render:()=>D(()=>{let e=F({index:2}),t=F({index:1}),n=F({index:2});n.clip.seek(1.5);let r=F({index:3}),i=F({index:0}),a=F({index:2,loopToggle:!0});return s(I,{children:[o(A,{children:`Idle: Play from here`}),L(e),o(A,{children:`Playing: Pause, the stop in view`}),L(t),o(A,{children:`At the end: Replay`}),L(n),o(A,{children:`Looping: the mark (the story's loop, read only)`}),L(r),o(A,{children:`No animation in this step: the steps only`}),L(i),o(A,{children:`The loop as a toggle (a model that offers one)`}),o(g,{sequence:a.sequence,clip:a.clip,label:`Story`})]})})},q={render:()=>D(()=>{let e=new m({steps:Array.from({length:10},(e,t)=>({title:`Model ${t+1}`})),intervalMs:300}),t=new m({steps:Array.from({length:1e5},(e,t)=>({title:`Frame ${t+1}`})),intervalMs:50});return i(()=>{e.dispose(),t.dispose()}),s(I,{children:[o(g,{sequence:e,frames:!0,label:`Trajectory`,labels:{frame:`Model`,countedValue:(e,t)=>`model ${e} of ${t}`}}),o(A,{children:`A hundred thousand frames`}),o(g,{sequence:t,frames:!0,label:`Frames`})]})})},J={parameters:{layout:`fullscreen`},render:()=>D(()=>o(R,{}))},Y={parameters:{layout:`fullscreen`},render:()=>D(()=>o(R,{width:`390px`,height:`700px`}))},X=[`Folded`,`NoAnimation`,`InCard`,`Full`,`Compact`,`States`,`Frames`,`InStage`,`InStagePhone`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const expanded = new State(false);
    return <Backdrop>
          <Note>
            The steps and, on a step with an animation, its control (the film): a press shows the scrubber, the time and
            the animation's button (a replay glyph, never the story's ▶); pressed again it folds. While the animation
            plays folded, a hairline under the film is its progress. Step 1 and 5 have none: nothing of it shows, and
            the step buttons stay put (the bar grows to the right). The two bars under the heading share one state, as a
            viewer keeps it.
          </Note>
          {(() => {
        const s = owned({
          index: 1
        });
        return <PlaybackBar sequence={s.sequence} clip={s.clip} foldable label="Story" />;
      })()}
          <Heading>Unfolded (the same state, kept by the host)</Heading>
          {(() => {
        const s = owned({
          index: 3
        });
        return <PlaybackBar sequence={s.sequence} clip={s.clip} foldable expanded={expanded} label="Story" />;
      })()}
          {(() => {
        const s = owned({
          index: 2
        });
        return <PlaybackBar sequence={s.sequence} clip={s.clip} foldable expanded={expanded} label="Story" />;
      })()}
          <Heading>One step with an animation: nothing to fold beside, the part shows</Heading>
          {(() => {
        const s = owned({
          steps: [{
            title: 'Opening',
            clip: 4,
            autoplay: false
          }]
        });
        return <PlaybackBar sequence={s.sequence} clip={s.clip} foldable label="Story" />;
      })()}
        </Backdrop>;
  })
}`,...V.parameters?.docs?.source},description:{story:`Folded (the default): the step controls and the animation's control; a press unfolds the scrubber.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const s = owned({
      index: 0
    });
    const kept = owned({
      index: 0,
      keepClip: true
    });
    return <Backdrop>
          <Note>Step 1 of a story whose other steps have animations. Next shows step 2's control.</Note>
          <PlaybackBar sequence={s.sequence} clip={s.clip} foldable label="Story" />
          <Heading>Kept: the part disabled with why (a host's option)</Heading>
          <PlaybackBar sequence={kept.sequence} clip={kept.clip} label="Story" />
        </Backdrop>;
  })
}`,...H.parameters?.docs?.source},description:{story:"A step with no animation: the steps only (nothing of the animation's), or, kept (`keepClip`), the part disabled.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const s = owned({
      index: 1
    });
    return <Backdrop>
          <div style="width: 340px; display: grid; gap: var(--msui-space-2); padding: var(--msui-space-3); background: var(--msui-surface); border: 1px solid var(--msui-line); border-radius: var(--msui-radius-lg);">
            <strong>The pocket opens</strong>
            <PlaybackBar sequence={s.sequence} clip={s.clip} foldable variant="inline" label="Story" />
            <span style="color: var(--msui-text-muted);">The step's description follows the bar.</span>
          </div>
        </Backdrop>;
  })
}`,...U.parameters?.docs?.source},description:{story:`In a card's step row (\`variant="inline"\`): no surface of its own, the row's width.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Backdrop>
        <Note>
          Unfolded, every part. Steps 1 and 5 have no animation: nothing of it shows. Steps 2 and 4 play on show (4
          loops); step 3 waits for its play.
        </Note>
        {bar(owned({}))}
        <Heading>One step with an animation: only its part</Heading>
        {bar(owned({
      steps: [{
        title: 'Opening',
        clip: 4,
        autoplay: false
      }]
    }))}
        <Heading>No animation anywhere: the steps only</Heading>
        {bar(owned({
      steps: [{
        title: 'A'
      }, {
        title: 'B'
      }, {
        title: 'C'
      }]
    }))}
      </Backdrop>)
}`,...W.parameters?.docs?.source},description:{story:`Full: previous, play, next and where it is; then the step's animation: loop, scrubber, time, play / replay.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Backdrop>
        {bar(owned({
      index: 1
    }), 'compact')}
        <Heading>At 280 px: the position goes too</Heading>
        <div style="width: 280px">{bar(owned({
        index: 3
      }), 'compact')}</div>
      </Backdrop>)
}`,...G.parameters?.docs?.source},description:{story:`Compact: no time and no loop mark (the scrubber says them, its tooltip the step's title): for a phone or a small stage.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const idle = owned({
      index: 2
    });
    const playing = owned({
      index: 1
    });
    const ended = owned({
      index: 2
    });
    ended.clip.seek(1.5);
    const looping = owned({
      index: 3
    });
    const none = owned({
      index: 0
    });
    const toggle = owned({
      index: 2,
      loopToggle: true
    });
    return <Backdrop>
          <Heading>Idle: Play from here</Heading>
          {bar(idle)}
          <Heading>Playing: Pause, the stop in view</Heading>
          {bar(playing)}
          <Heading>At the end: Replay</Heading>
          {bar(ended)}
          <Heading>Looping: the mark (the story's loop, read only)</Heading>
          {bar(looping)}
          <Heading>No animation in this step: the steps only</Heading>
          {bar(none)}
          <Heading>The loop as a toggle (a model that offers one)</Heading>
          <PlaybackBar sequence={toggle.sequence} clip={toggle.clip} label="Story" />
        </Backdrop>;
  })
}`,...K.parameters?.docs?.source},description:{story:`Every state, side by side: idle, playing, at the end (Replay), looping, no animation, the loop as a toggle.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const models = new Stepper({
      steps: Array.from({
        length: 10
      }, (_, i) => ({
        title: \`Model \${i + 1}\`
      })),
      intervalMs: 300
    });
    const long = new Stepper({
      steps: Array.from({
        length: 100_000
      }, (_, i) => ({
        title: \`Frame \${i + 1}\`
      })),
      intervalMs: 50
    });
    onCleanup(() => {
      models.dispose();
      long.dispose();
    });
    const labels = {
      frame: 'Model',
      countedValue: (f: number, n: number) => \`model \${f} of \${n}\`
    };
    return <Backdrop>
          <PlaybackBar sequence={models} frames label="Trajectory" labels={labels} />
          <Heading>A hundred thousand frames</Heading>
          <PlaybackBar sequence={long} frames label="Frames" />
        </Backdrop>;
  })
}`,...q.parameters?.docs?.source},description:{story:`Frames (a trajectory, a particle list's): the scrubber goes over the frames, a pixel a fraction for long ones.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: () => story(() => <StageWithBar />)
}`,...J.parameters?.docs?.source},description:{story:"In the stage's top-left corner (`lead`), folded: clear of the status, the toolbar and the hover label.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: () => story(() => <StageWithBar width="390px" height="700px" />)
}`,...Y.parameters?.docs?.source},description:{story:`A phone (390 × 700): the same corner; unfolded, the compact layout, never wider than the stage.`,...Y.parameters?.docs?.description}}}})))()}Z();export{G as Compact,V as Folded,q as Frames,W as Full,U as InCard,J as InStage,Y as InStagePhone,H as NoAnimation,K as States,X as __namedExportsOrder,z as default};