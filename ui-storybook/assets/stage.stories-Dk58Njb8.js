import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{lt as r,s as i}from"./registry-CwTs2_wf.js";import{i as a,n as o}from"./button-DQVqugRL.js";import{n as s,r as c,t as l}from"./jsx-runtime-DeFC4CPr.js";import{n as u,t as d}from"./status-model-CiivCj5z.js";import{r as f,t as p}from"./stepper-model-BA0UO9ic.js";import{c as m,f as h,l as g,m as _,o as v,p as y}from"./playback-CWSO8neX.js";import{n as b,t as x}from"./glass-empty-mark-BLqWB8Pk.js";import{a as S,n as ee,r as C,t as w}from"./stage-model-DyM_wfF4.js";import{n as T,t as E}from"./toolbar-DNtDjMTY.js";import{a as D,n as O,r as k}from"./status-line-Cm-fKvu6.js";import{n as A,t as j}from"./timeline-row-TGQUkhH5.js";import{l as M,s as N}from"./support-CYVrEnc0.js";import{a as P,i as F,n as I,o as L,r as R,t as z}from"./demo-CesCMhBh.js";function B(e){let t=new w(e);return r(()=>t.dispose()),t}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),N(),a(),g(),A(),f(),_(),i(),D(),u(),b(),S(),ee(),T(),L(),l(),V={title:`Stage/Stage`},H={render:()=>M(()=>{let e=B({empty:!1}),t=new d;return r(()=>t.retire()),t.post(`1CBS loaded`,`success`),s(F,{children:s(C,{model:e,canvas:s(I,{stage:e}),status:s(k,{status:t}),corner:s(E,{groups:P(),stage:e})})})})},U={render:()=>M(()=>{let e=B({});return s(F,{children:s(C,{model:e,emptyMark:x,canvas:s(I,{stage:e}),lead:c(`div`,{style:`display: flex; gap: var(--msui-space-2)`,children:[s(o,{size:`sm`,onClick:()=>e.setEmpty(!1),children:`Load`}),s(o,{size:`sm`,onClick:()=>e.setEmpty(!0),children:`Clear`})]}),status:s(R,{children:t(e.mark,e=>`mark: ${e}`)}),corner:s(E,{groups:P(),stage:e})})})})},W={render:()=>M(()=>{let e=B({empty:!1,hoverPlacement:`cursor`});return s(F,{children:s(C,{model:e,canvas:s(I,{stage:e}),corner:s(E,{groups:P(),stage:e})})})})},G={render:()=>M(()=>{let e=B({empty:!1});return s(F,{children:s(C,{model:e,canvas:s(I,{stage:e}),top:s(z,{stage:e}),lead:c(`div`,{style:`display: flex; gap: var(--msui-space-2); align-items: center`,children:[s(R,{children:t(e.topInset,e=>`topInset: ${e}px`)}),s(o,{size:`sm`,onClick:()=>e.showBand(!e.band.value),children:`Toggle the band`})]}),corner:s(E,{groups:P(),stage:e})})})})},K={render:()=>M(()=>{let e=B({});return e.setBusy(!0),s(F,{children:s(C,{model:e,emptyMark:x,canvas:s(I,{stage:e}),lead:s(o,{size:`sm`,onClick:()=>e.setBusy(!e.busy.value),children:t(e.busy,e=>e?`End the work`:`Start work`)}),status:s(R,{children:t(e.busy,e=>e?`Loading…`:`Idle`)})})})})},q=[[`White`,`#ffffff`],[`Light grey`,`#e4e7eb`],[`Mid grey`,`#767676`],[`Teal`,`#2f6f8f`],[`Night`,`#0f1115`]],J={render:()=>M(()=>{let e=B({empty:!1,background:`#0f1115`});return s(F,{children:s(C,{model:e,canvas:s(I,{stage:e}),top:s(z,{stage:e,rows:1}),lead:s(`div`,{style:`display: flex; flex-wrap: wrap; gap: var(--msui-space-1)`,children:q.map(([n,r])=>s(o,{size:`sm`,pressed:t(e.background,e=>e===r),onClick:()=>e.setBackground(r),children:n}))}),status:s(R,{children:t(e.ink,e=>`${e.color}: ${e.theme} chrome`)}),corner:s(E,{groups:P(),stage:e})})})})},Y={render:()=>M(()=>{let e=B({empty:!1});return s(F,{width:`360px`,height:`560px`,children:s(C,{model:e,canvas:s(I,{stage:e}),status:s(R,{children:`1CBS loaded, 1 chain`}),chips:s(R,{children:`Residue 42`}),corner:s(E,{groups:P(),stage:e})})})})},X={render:()=>M(()=>{let e=B({empty:!1}),t=new d;r(()=>t.retire());let n=0,i=setInterval(()=>{n=(n+.05)%1.05,t.putTask({id:`load`,label:`Loading 1CBS`,progress:n,abort:()=>t.removeTask(`load`)})},300);r(()=>clearInterval(i));let a=()=>t.setChips([{id:`sel`,label:`12 residues`,activate:()=>t.post(`Focused 12 residues`),dismiss:()=>t.setChips([])}]);return a(),s(F,{children:s(C,{model:e,canvas:s(I,{stage:e}),lead:c(`div`,{style:`display: flex; flex-wrap: wrap; gap: var(--msui-space-1)`,children:[s(o,{size:`sm`,onClick:()=>t.post(`Saved the session`,`success`),children:`Message`}),s(o,{size:`sm`,onClick:()=>t.post(`Could not read 1xyz.cif`,`error`,{detail:`line 12`}),children:`Error`}),s(o,{size:`sm`,onClick:a,children:`Select`})]}),status:s(k,{status:t}),chips:s(O,{status:t}),corner:s(E,{groups:P(),stage:e})})})})},Z={render:()=>M(()=>{let e=B({empty:!1}),t=[`Overview`,`The pocket`,`The ligand`,`Summary`].map(e=>({title:e})),n=new p({steps:t,intervalMs:2e3}),i=new y({duration:4}),a=new h({});return r(()=>{n.dispose(),i.dispose(),a.dispose()}),s(F,{children:s(C,{model:e,canvas:s(I,{stage:e}),top:s(z,{stage:e,rows:1}),lead:c(v,{children:[s(m,{model:n,label:`Tour`}),s(j,{model:i}),s(j,{model:a})]}),corner:s(E,{groups:P(),stage:e})})})})},Q=[`Loaded`,`Empty`,`HoverAtCursor`,`BandOnTop`,`Busy`,`Ink`,`Compact`,`StatusAndChips`,`Playback`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const stage = model({
      empty: false
    });
    const status = new StatusModel();
    onCleanup(() => status.retire());
    status.post('1CBS loaded', 'success');
    return <StageBox>
          <Stage model={stage} canvas={<DemoCanvas stage={stage} />} status={<StatusLine status={status} />} corner={<StageToolbar groups={demoGroups()} stage={stage} />} />
        </StageBox>;
  })
}`,...H.parameters?.docs?.source},description:{story:`Loaded: the canvas stand-in, the toolbar in the corner; hover a bead: its label shows in the corner above it.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const stage = model({});
    return <StageBox>
          <Stage model={stage} emptyMark={GlassEmptyMark} canvas={<DemoCanvas stage={stage} />} lead={<div style="display: flex; gap: var(--msui-space-2)">
                <Button size="sm" onClick={() => stage.setEmpty(false)}>
                  Load
                </Button>
                <Button size="sm" onClick={() => stage.setEmpty(true)}>
                  Clear
                </Button>
              </div>} status={<Pill>{derive(stage.mark, m => \`mark: \${m}\`)}</Pill>} corner={<StageToolbar groups={demoGroups()} stage={stage} />} />
        </StageBox>;
  })
}`,...U.parameters?.docs?.source},description:{story:`Empty: after 700 ms, the glass wordmark (press it); the canvas is quiet. Load fills it, Clear empties it again.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const stage = model({
      empty: false,
      hoverPlacement: 'cursor'
    });
    return <StageBox>
          <Stage model={stage} canvas={<DemoCanvas stage={stage} />} corner={<StageToolbar groups={demoGroups()} stage={stage} />} />
        </StageBox>;
  })
}`,...W.parameters?.docs?.source},description:{story:`The hover label beside the pointer: one read and one write a frame, flipped near the edges.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const stage = model({
      empty: false
    });
    return <StageBox>
          <Stage model={stage} canvas={<DemoCanvas stage={stage} />} top={<DemoBand stage={stage} />} lead={<div style="display: flex; gap: var(--msui-space-2); align-items: center">
                <Pill>{derive(stage.topInset, px => \`topInset: \${px}px\`)}</Pill>
                <Button size="sm" onClick={() => stage.showBand(!stage.band.value)}>
                  Toggle the band
                </Button>
              </div>} corner={<StageToolbar groups={demoGroups()} stage={stage} />} />
        </StageBox>;
  })
}`,...G.parameters?.docs?.source},description:{story:"A band on top (a sequence's shape): the canvas's color behind it, fading out below it (the faded part lets the\npointer through to the canvas); the chrome starts under it (`topInset`, shown top left). Hover a residue.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const stage = model({});
    stage.setBusy(true);
    return <StageBox>
          <Stage model={stage} emptyMark={GlassEmptyMark} canvas={<DemoCanvas stage={stage} />} lead={<Button size="sm" onClick={() => stage.setBusy(!stage.busy.value)}>
                {derive(stage.busy, b => b ? 'End the work' : 'Start work')}
              </Button>} status={<Pill>{derive(stage.busy, b => b ? 'Loading…' : 'Idle')}</Pill>} />
        </StageBox>;
  })
}`,...K.parameters?.docs?.source},description:{story:`Busy: work under way on an empty stage holds the mark back; it comes 700 ms after the work ends.`,...K.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const stage = model({
      empty: false,
      background: '#0f1115'
    });
    return <StageBox>
          <Stage model={stage} canvas={<DemoCanvas stage={stage} />} top={<DemoBand stage={stage} rows={1} />} lead={<div style="display: flex; flex-wrap: wrap; gap: var(--msui-space-1)">
                {Backgrounds.map(([label, color]) => <Button size="sm" pressed={derive(stage.background, b => b === color)} onClick={() => stage.setBackground(color)}>
                    {label}
                  </Button>)}
              </div>} status={<Pill>{derive(stage.ink, i => \`\${i.color}: \${i.theme} chrome\`)}</Pill>} corner={<StageToolbar groups={demoGroups()} stage={stage} />} />
        </StageBox>;
  })
}`,...J.parameters?.docs?.source},description:{story:`The ink: pick a background; the chrome over it (toolbar, label, band) takes the theme that reads on it.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const stage = model({
      empty: false
    });
    return <StageBox width="360px" height="560px">
          <Stage model={stage} canvas={<DemoCanvas stage={stage} />} status={<Pill>1CBS loaded, 1 chain</Pill>} chips={<Pill>Residue 42</Pill>} corner={<StageToolbar groups={demoGroups()} stage={stage} />} />
        </StageBox>;
  })
}`,...Y.parameters?.docs?.source},description:{story:`Compact (narrow): the toolbar folds into one button, the status takes a row of its own above.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const stage = model({
      empty: false
    });
    const status = new StatusModel();
    onCleanup(() => status.retire());
    let progress = 0;
    const timer = setInterval(() => {
      progress = (progress + 0.05) % 1.05;
      status.putTask({
        id: 'load',
        label: 'Loading 1CBS',
        progress,
        abort: () => status.removeTask('load')
      });
    }, 300);
    onCleanup(() => clearInterval(timer));
    const select = () => status.setChips([{
      id: 'sel',
      label: '12 residues',
      activate: () => status.post('Focused 12 residues'),
      dismiss: () => status.setChips([])
    }]);
    select();
    return <StageBox>
          <Stage model={stage} canvas={<DemoCanvas stage={stage} />} lead={<div style="display: flex; flex-wrap: wrap; gap: var(--msui-space-1)">
                <Button size="sm" onClick={() => status.post('Saved the session', 'success')}>
                  Message
                </Button>
                <Button size="sm" onClick={() => status.post('Could not read 1xyz.cif', 'error', {
          detail: 'line 12'
        })}>
                  Error
                </Button>
                <Button size="sm" onClick={select}>
                  Select
                </Button>
              </div>} status={<StatusLine status={status} />} chips={<StatusChips status={status} />} corner={<StageToolbar groups={demoGroups()} stage={stage} />} />
        </StageBox>;
  })
}`,...X.parameters?.docs?.source},description:{story:`The status and chips: a message that fades, an error that stays, a task with progress and Cancel, a selection chip.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const stage = model({
      empty: false
    });
    const steps = ['Overview', 'The pocket', 'The ligand', 'Summary'].map(title => ({
      title
    }));
    const stepper = new Stepper({
      steps,
      intervalMs: 2000
    });
    const timed = new Timeline({
      duration: 4
    });
    const free = new Durationless({});
    onCleanup(() => {
      stepper.dispose();
      timed.dispose();
      free.dispose();
    });
    return <StageBox>
          <Stage model={stage} canvas={<DemoCanvas stage={stage} />} top={<DemoBand stage={stage} rows={1} />} lead={<PlaybackDeck>
                <StepperRow model={stepper} label="Tour" />
                <TimelineRow model={timed} />
                <TimelineRow model={free} />
              </PlaybackDeck>} corner={<StageToolbar groups={demoGroups()} stage={stage} />} />
        </StageBox>;
  })
}`,...Z.parameters?.docs?.source},description:{story:`Playback: a deck top-left, under a band (a tour's steps, a timed animation, a simulation without an end).`,...Z.parameters?.docs?.description}}}})))()}$();export{G as BandOnTop,K as Busy,Y as Compact,U as Empty,W as HoverAtCursor,J as Ink,H as Loaded,Z as Playback,X as StatusAndChips,Q as __namedExportsOrder,V as default};