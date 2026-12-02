import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{lt as r,s as i}from"./registry-CwTs2_wf.js";import{n as a,r as o,t as s}from"./jsx-runtime-DeFC4CPr.js";import{n as c,t as l}from"./tooltip-BbqNqSrv.js";import{r as u,t as d}from"./stepper-model-BA0UO9ic.js";import{c as f,d as p,f as m,l as h,m as g,n as _,o as v,p as y,s as b}from"./playback-CWSO8neX.js";import{n as x,t as S}from"./timeline-row-TGQUkhH5.js";import{l as C,n as w,s as T,t as E}from"./support-CYVrEnc0.js";function D(e){return a(`div`,{ref:e=>r(c(e)),style:`display: grid; gap: var(--msui-space-4); align-content: start; padding: var(--msui-space-6); min-height: 100vh; background: var(--msui-surface-sunken);`,children:a(`div`,{style:`display: grid; gap: var(--msui-space-4); width: ${e.width??360}px;`,children:e.children})})}function O(e){return r(()=>e.dispose()),e}var k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{n(),T(),i(),l(),h(),x(),u(),g(),s(),k={title:`Components/Playback`},A=[{title:`Overview`,description:`# Overview

The whole assembly, colored by chain. Use **next** to step through, or [jump to the site](#3).`},{title:`The binding pocket`,description:`A deep cleft between the two domains, lined with *hydrophobic* residues.`},{title:`The ligand`,description:`## The ligand

Held by three hydrogen bonds and a salt bridge.`},{title:`Conservation`,description:`Residues colored from variable (light) to conserved (dark).`},{title:`Summary`,description:`Back to the whole assembly.`}],j=Array.from({length:32},(e,t)=>({title:`Scene ${t+1}: ${[`Overview`,`Pocket`,`Ligand`,`Interface`,`Surface`,`Cavity`][t%6]}`})),M={frames:`Models`,frame:`Model`,previousFrame:`Previous model`,nextFrame:`Next model`,countedValue:(e,t)=>`model ${e} of ${t}`},N={render:()=>C(()=>{let e=new t(!1);return o(D,{children:[a(E,{children:`Five steps`}),a(v,{children:a(f,{model:O(new d({steps:A,intervalMs:2e3})),actions:()=>a(_,{muted:e,onClick:()=>e.set(!e.value)})})}),a(E,{children:`Thirty-two scenes`}),a(v,{children:a(f,{model:O(new d({steps:j,index:11})),label:`Scenes`})})]})})},P={render:()=>C(()=>o(D,{children:[a(E,{children:`Timed`}),a(v,{children:a(S,{model:O(new y({duration:2.4})),label:`Transition`})}),a(E,{children:`By count, with a speed`}),a(v,{children:a(S,{model:O(new y({count:50,speeds:p})),label:`1ABC`,labels:M})})]}))},F={render:()=>C(()=>{let e=O(new m({speeds:p}));e.play();let t=O(new m({speeds:p}));for(let e=0;e<340;e++)t.stepOnce?.();let n=O(new m({elapsed:!1,restart:!1})),r=O(new m({steps:!1,stepOnce:!1,restart:!1}));return r.play(),o(D,{children:[a(E,{children:`Running`}),a(v,{children:a(S,{model:e,label:`Simulation`,icon:`orbit`})}),a(E,{children:`Paused at a step`}),a(v,{children:a(S,{model:t,label:`Simulation`,icon:`orbit`})}),a(E,{children:`Steps only`}),a(v,{children:a(S,{model:n,label:`Stream`,icon:`refresh-cw`})}),a(E,{children:`A spin: play and its time`}),a(v,{children:a(S,{model:r,label:`Spin`,icon:`rotate-3d`})})]})})},I={render:()=>C(()=>o(D,{children:[a(b,{model:O(new d({steps:A})),label:`Tour`}),a(w,{children:`One step: the title and the description, nothing to step through.`}),a(b,{model:O(new d({steps:A.slice(0,1)})),label:`Tour`})]}))},L={render:()=>C(()=>a(D,{width:400,children:o(v,{children:[a(f,{model:O(new d({steps:A}))}),a(S,{model:O(new y({duration:1.6})),label:`Transition`}),a(S,{model:O(new y({count:20})),label:`1ABC`,labels:M}),a(S,{model:O(new m({steps:!1,speeds:p})),label:`Spin`})]})}))},R=[`Stepper`,`Timeline`,`Durationless`,`StepCard`,`Deck`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const muted = new State(false);
    return <Backdrop>
          <Heading>Five steps</Heading>
          <PlaybackDeck>
            <StepperRow model={owned(new StepperRef({
          steps: Tour,
          intervalMs: 2000
        }))} actions={() => <MuteButton muted={muted} onClick={() => muted.set(!muted.value)} />} />
          </PlaybackDeck>
          <Heading>Thirty-two scenes</Heading>
          <PlaybackDeck>
            <StepperRow model={owned(new StepperRef({
          steps: many,
          index: 11
        }))} label="Scenes" />
          </PlaybackDeck>
        </Backdrop>;
  })
}`,...N.parameters?.docs?.source},description:{story:`Stepped: dots up to seven; past that "i / N" opens a filterable list. A mute at the end.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Backdrop>
        <Heading>Timed</Heading>
        <PlaybackDeck>
          <TimelineRow model={owned(new TimelineRef({
        duration: 2.4
      }))} label="Transition" />
        </PlaybackDeck>
        <Heading>By count, with a speed</Heading>
        <PlaybackDeck>
          <TimelineRow model={owned(new TimelineRef({
        count: 50,
        speeds: DefaultSpeeds
      }))} label="1ABC" labels={ModelLabels} />
        </PlaybackDeck>
      </Backdrop>)
}`,...P.parameters?.docs?.source},description:{story:`Timed (a length in seconds: the scrubber is a time) and counted (frames: the scrubber is an index).`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const running = owned(new DurationlessRef({
      speeds: DefaultSpeeds
    }));
    running.play();
    const paused = owned(new DurationlessRef({
      speeds: DefaultSpeeds
    }));
    for (let i = 0; i < 340; i++) paused.stepOnce?.();
    const steps = owned(new DurationlessRef({
      elapsed: false,
      restart: false
    }));
    const spin = owned(new DurationlessRef({
      steps: false,
      stepOnce: false,
      restart: false
    }));
    spin.play();
    return <Backdrop>
          <Heading>Running</Heading>
          <PlaybackDeck>
            <TimelineRow model={running} label="Simulation" icon="orbit" />
          </PlaybackDeck>
          <Heading>Paused at a step</Heading>
          <PlaybackDeck>
            <TimelineRow model={paused} label="Simulation" icon="orbit" />
          </PlaybackDeck>
          <Heading>Steps only</Heading>
          <PlaybackDeck>
            <TimelineRow model={steps} label="Stream" icon="refresh-cw" />
          </PlaybackDeck>
          <Heading>A spin: play and its time</Heading>
          <PlaybackDeck>
            <TimelineRow model={spin} label="Spin" icon="rotate-3d" />
          </PlaybackDeck>
        </Backdrop>;
  })
}`,...F.parameters?.docs?.source},description:{story:`Durationless: no length, so no scrubber; play, what it ran (time, steps), one step while paused, restart, a speed.
Running, paused, steps only, a spin with only play and its time.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Backdrop>
        <StepCardView model={owned(new StepperRef({
      steps: Tour
    }))} label="Tour" />
        <Note>One step: the title and the description, nothing to step through.</Note>
        <StepCardView model={owned(new StepperRef({
      steps: Tour.slice(0, 1)
    }))} label="Tour" />
      </Backdrop>)
}`,...I.parameters?.docs?.source},description:{story:`A step's card: its title, its position, its description (markdown; a heading that repeats the title is dropped).`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Backdrop width={400}>
        <PlaybackDeck>
          <StepperRow model={owned(new StepperRef({
        steps: Tour
      }))} />
          <TimelineRow model={owned(new TimelineRef({
        duration: 1.6
      }))} label="Transition" />
          <TimelineRow model={owned(new TimelineRef({
        count: 20
      }))} label="1ABC" labels={ModelLabels} />
          <TimelineRow model={owned(new DurationlessRef({
        steps: false,
        speeds: DefaultSpeeds
      }))} label="Spin" />
        </PlaybackDeck>
      </Backdrop>)
}`,...L.parameters?.docs?.source},description:{story:`The deck with all three kinds, a row each.`,...L.parameters?.docs?.description}}}})))()}z();export{L as Deck,F as Durationless,I as StepCard,N as Stepper,P as Timeline,R as __namedExportsOrder,k as default};