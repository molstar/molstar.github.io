import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{F as t,H as n,lt as r,s as i}from"./registry-CwTs2_wf.js";import{n as a,r as o}from"./state-C4ROSwJx.js";import{n as s,t as c}from"./icon-BU2fdh5s.js";import{i as l,n as u}from"./button-DQVqugRL.js";import{n as d,r as f,t as p}from"./jsx-runtime-DeFC4CPr.js";import{n as m,t as h}from"./tooltip-BbqNqSrv.js";import{n as g,t as _}from"./status-model-CiivCj5z.js";import{a as v,i as y,n as b,r as x}from"./status-line-Cm-fKvu6.js";import{n as S,t as C}from"./log-view-ZWb34mc1.js";import{c as w,l as T,n as E,s as D}from"./support-CYVrEnc0.js";function O(e){return f(`div`,{ref:e=>r(m(e)),style:`position: relative; display: flex; align-items: flex-end; justify-content: space-between; gap: var(--msui-space-4); height: 240px; padding: var(--msui-space-3); border-radius: var(--msui-radius-lg); background: radial-gradient(circle at 60% 40%, var(--msui-surface-raised), var(--msui-surface-sunken) 70%); overflow: hidden;`,children:[e.children,e.corner??null]})}var k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{D(),l(),s(),h(),i(),S(),a(),v(),g(),p(),k={title:`Stage/Status`},A=`display: flex; flex-wrap: wrap; gap: var(--msui-space-2);`,j={render:()=>T(()=>{let e=new _;return r(()=>e.retire()),e.post(`Opened 1tqn from the PDB`,`success`,{detail:`640 ms`}),f(`div`,{style:w,children:[d(O,{children:d(x,{status:e,onOpenLog:()=>e.announce(`The log shows the problems`)})}),f(`div`,{style:A,children:[d(u,{onClick:()=>e.post(`Colored the polymer by chain id`,`info`,{detail:`12 ms`}),children:`Info`}),d(u,{onClick:()=>e.post(`Saved the session`,`success`),children:`Success`}),d(u,{onClick:()=>e.post(`No such chain: B`,`warning`),children:`Warning`}),d(u,{variant:`danger`,onClick:()=>e.post(`Volume streaming failed: 503`,`error`),children:`Error`})]}),d(`div`,{class:`msui-surface`,style:`display: flex; flex-direction: column; width: 340px; height: 220px;`,children:d(C,{log:e.log})}),d(E,{children:`A message fades after 4 s; an error stays until its ✕. Each is said once by the polite region.`})]})})},M={name:`A failed command`,render:()=>T(()=>{let e=new _;r(()=>e.retire());let t=o(`9xyz`),n=o(!1),i;r(()=>clearTimeout(i));let a=()=>{n.set(!0),clearTimeout(i),i=setTimeout(()=>{n.set(!1);let r=t.value.trim().toUpperCase();r.startsWith(`9`)?e.post(`No entry ${r} in PDB.`,`error`,{detail:`Check the id, or try another source.`,actions:[{label:`Retry`,run:a},{label:`Show`,run:()=>e.announce(`Showed the Download structure form`)}]}):e.post(`Loaded ${r}`,`success`)},600)};return a(),f(`div`,{style:w,children:[d(O,{children:d(x,{status:e,onOpenLog:()=>e.announce(`The log shows the problems`)})}),f(`div`,{style:A,children:[f(u,{onClick:()=>t.set(t.value.startsWith(`9`)?`1cbs`:`9xyz`),children:[`Next id: `,d(`span`,{children:t})]}),d(u,{variant:`primary`,disabled:n,onClick:a,children:`Load`})]}),d(E,{children:`The error stays until its ✕; Retry runs the load again (the message goes, and comes back if it fails again); Tab reaches the message, Retry, Show, then the ✕. Switch the id to 1cbs and Retry: it loads.`})]})})},N={render:()=>T(()=>{let e=o(!0),t=o(!0);return f(`div`,{style:w,children:[d(O,{children:f(`div`,{style:`display: flex; flex-direction: column; align-items: flex-start;`,children:[d(n,{when:e,children:()=>d(y,{icon:d(c,{name:`circle-check`}),text:`The assistant finished its turn`,kind:`success`,tip:`Show the turn`,onClick:()=>{},onDismiss:()=>e.set(!1),autoDismiss:8e3})}),d(n,{when:t,children:()=>d(y,{icon:d(c,{name:`circle-alert`}),text:`The structure could not load`,kind:`error`,onDismiss:()=>t.set(!1)})})]})}),d(`div`,{style:A,children:d(u,{onClick:()=>{e.set(!0),t.set(!0)},children:`Show again`})}),d(E,{children:`The first goes after 8 s (hover it: the ring and the time hold). The error stays until its ✕.`})]})})},P={render:()=>T(()=>{let e=new _;r(()=>e.retire());let n=0,i=t(()=>{n=n>=1?0:n+.05,e.setTasks([{id:`download`,label:`Downloading 1tqn`,progress:n,abort:()=>e.post(`Download cancelled`,`warning`)},{id:`compute`,label:`Computing the surface`}]),i.start(400)});return i.start(0),e.putTask({id:`extension`,label:`Loading the video export`}),f(`div`,{style:w,children:[d(O,{children:d(x,{status:e})}),d(`div`,{style:A,children:d(u,{onClick:()=>e.removeTask(`extension`),children:`Finish the extension’s task`})}),d(E,{children:`The download’s pill keeps its spinner and Cancel while its progress moves (one pill per id). A task put by one writer stays when the mirrored ones change.`})]})})},F={render:()=>T(()=>{let e=new _;r(()=>e.retire());let t=()=>e.setChips([{id:`selection`,label:`12 residues selected`,activate:()=>e.announce(`Focused the selection`),dismiss:()=>e.setChips(e.chips.value.filter(e=>e.id!==`selection`))},{id:`focus`,label:`Focus: ligand HEM`,activate:()=>e.announce(`Focused HEM`)}]);return t(),f(`div`,{style:w,children:[d(O,{corner:d(b,{status:e}),children:d(x,{status:e})}),d(`div`,{style:A,children:d(u,{onClick:t,children:`Reset the chips`})})]})})},I=[`StatusLine`,`FailedCommand`,`StatusPill`,`TaskPills`,`Chips`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const status = new StatusModel();
    onCleanup(() => status.retire());
    status.post('Opened 1tqn from the PDB', 'success', {
      detail: '640 ms'
    });
    return <div style={page}>
          <Stage>
            <Line status={status} onOpenLog={() => status.announce('The log shows the problems')} />
          </Stage>
          <div style={row}>
            <Button onClick={() => status.post('Colored the polymer by chain id', 'info', {
          detail: '12 ms'
        })}>
              Info
            </Button>
            <Button onClick={() => status.post('Saved the session', 'success')}>Success</Button>
            <Button onClick={() => status.post('No such chain: B', 'warning')}>Warning</Button>
            <Button variant="danger" onClick={() => status.post('Volume streaming failed: 503', 'error')}>
              Error
            </Button>
          </div>
          <div class="msui-surface" style="display: flex; flex-direction: column; width: 340px; height: 220px;">
            <LogView log={status.log} />
          </div>
          <Note>A message fades after 4 s; an error stays until its ✕. Each is said once by the polite region.</Note>
        </div>;
  })
}`,...j.parameters?.docs?.source},description:{story:`The status line: a message (it fades), an error (it stays, opens the log at the problems), and the log beside.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'A failed command',
  render: () => story(() => {
    const status = new StatusModel();
    onCleanup(() => status.retire());
    const ids = state('9xyz');
    const busy = state(false);
    let timer: ReturnType<typeof setTimeout> | undefined;
    onCleanup(() => clearTimeout(timer));
    const load = () => {
      busy.set(true);
      clearTimeout(timer);
      timer = setTimeout(() => {
        busy.set(false);
        const id = ids.value.trim().toUpperCase();
        if (id.startsWith('9')) {
          status.post(\`No entry \${id} in PDB.\`, 'error', {
            detail: 'Check the id, or try another source.',
            actions: [{
              label: 'Retry',
              run: load
            }, {
              label: 'Show',
              run: () => status.announce('Showed the Download structure form')
            }]
          });
        } else status.post(\`Loaded \${id}\`, 'success');
      }, 600);
    };
    load();
    return <div style={page}>
          <Stage>
            <Line status={status} onOpenLog={() => status.announce('The log shows the problems')} />
          </Stage>
          <div style={row}>
            <Button onClick={() => ids.set(ids.value.startsWith('9') ? '1cbs' : '9xyz')}>
              {/* The next load fails or not. */}
              Next id: <span>{ids}</span>
            </Button>
            <Button variant="primary" disabled={busy} onClick={load}>
              Load
            </Button>
          </div>
          <Note>
            The error stays until its ✕; Retry runs the load again (the message goes, and comes back if it fails again);
            Tab reaches the message, Retry, Show, then the ✕. Switch the id to 1cbs and Retry: it loads.
          </Note>
        </div>;
  })
}`,...M.parameters?.docs?.source},description:{story:`A command that failed (status §1): its error in the status line with its hint muted after it and what it offers (Retry,
Show); never a line in the form it came from, so the form keeps its height.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const shown = state(true);
    const error = state(true);
    return <div style={page}>
          <Stage>
            <div style="display: flex; flex-direction: column; align-items: flex-start;">
              <Show when={shown}>
                {() => <Pill icon={<Icon name="circle-check" />} text="The assistant finished its turn" kind="success" tip="Show the turn" onClick={() => {}} onDismiss={() => shown.set(false)} autoDismiss={8000} />}
              </Show>
              <Show when={error}>
                {() => <Pill icon={<Icon name="circle-alert" />} text="The structure could not load" kind="error" onDismiss={() => error.set(false)} />}
              </Show>
            </div>
          </Stage>
          <div style={row}>
            <Button onClick={() => {
          shown.set(true);
          error.set(true);
        }}>
              Show again
            </Button>
          </div>
          <Note>The first goes after 8 s (hover it: the ring and the time hold). The error stays until its ✕.</Note>
        </div>;
  })
}`,...N.parameters?.docs?.source},description:{story:`A line of its own: dismissed after its time, a ring around its ✕ counting it down, held while hovered.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const status = new StatusModel();
    onCleanup(() => status.retire());
    let progress = 0;
    const tick = restartable(() => {
      progress = progress >= 1 ? 0 : progress + 0.05;
      status.setTasks([{
        id: 'download',
        label: 'Downloading 1tqn',
        progress,
        abort: () => status.post('Download cancelled', 'warning')
      }, {
        id: 'compute',
        label: 'Computing the surface'
      }]);
      tick.start(400);
    });
    tick.start(0);
    status.putTask({
      id: 'extension',
      label: 'Loading the video export'
    });
    return <div style={page}>
          <Stage>
            <Line status={status} />
          </Stage>
          <div style={row}>
            <Button onClick={() => status.removeTask('extension')}>Finish the extension’s task</Button>
          </div>
          <Note>
            The download’s pill keeps its spinner and Cancel while its progress moves (one pill per id). A task put by
            one writer stays when the mirrored ones change.
          </Note>
        </div>;
  })
}`,...P.parameters?.docs?.source},description:{story:`Running tasks: a pill each, made once and written on progress; Cancel while it can be.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const status = new StatusModel();
    onCleanup(() => status.retire());
    const reset = () => status.setChips([{
      id: 'selection',
      label: '12 residues selected',
      activate: () => status.announce('Focused the selection'),
      dismiss: () => status.setChips(status.chips.value.filter(c => c.id !== 'selection'))
    }, {
      id: 'focus',
      label: 'Focus: ligand HEM',
      activate: () => status.announce('Focused HEM')
    }]);
    reset();
    return <div style={page}>
          <Stage corner={<StatusChips status={status} />}>
            <Line status={status} />
          </Stage>
          <div style={row}>
            <Button onClick={reset}>Reset the chips</Button>
          </div>
        </div>;
  })
}`,...F.parameters?.docs?.source},description:{story:`What the person works on: chips at the stage's bottom right; a click activates one, its ✕ clears it.`,...F.parameters?.docs?.description}}}})))()}L();export{F as Chips,M as FailedCommand,j as StatusLine,N as StatusPill,P as TaskPills,I as __namedExportsOrder,k as default};