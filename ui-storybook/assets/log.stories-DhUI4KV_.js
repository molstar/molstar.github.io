import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./log-model-B3URwCYW.js";import{F as i,lt as a,s as o}from"./registry-CwTs2_wf.js";import{i as s,n as c}from"./button-DQVqugRL.js";import{n as l,r as u,t as d}from"./jsx-runtime-DeFC4CPr.js";import{n as f,t as p}from"./tooltip-BbqNqSrv.js";import{n as m,t as h}from"./log-view-ZWb34mc1.js";import{c as g,l as _,n as v,s as y}from"./support-CYVrEnc0.js";function b(e){return l(`div`,{ref:e=>a(f(e)),class:`msui-surface`,"data-tip-edge":`right`,style:`display: flex; flex-direction: column; width: 340px; height: ${e.height??360}px;`,children:e.children})}function x(e){let t=C,n=()=>t+=1300;e.write({text:`Opened 1tqn from the PDB`,kind:`success`,time:n(),detail:`640 ms`});for(let[t,r]of[`Download`,`Parse CIF`,`Trajectory`,`Model`,`Structure`,`Polymer`,`Ligand`].entries())e.write({text:`Created ${r}`,source:`Transforms`,detail:`${3+t*7} ms`,time:n()});return e.write({text:`No such chain: B`,kind:`warning`,time:n()}),e.write({text:`Colored the polymer by chain id`,time:n(),detail:`12 ms`}),e.write({text:`Lost the WebGL context; restoring it`,kind:`warning`,source:`Plugin`,time:n()}),e.write({text:`Volume streaming failed: the server answered 503 Service Unavailable`,kind:`error`,time:n()}),e.write({text:`Frame 3 of 12 rendered in 18 ms`,kind:`debug`,source:`Renderer`,time:n()}),e.write({text:`A long line that does not fit the panel fades at its end, and its row’s side tooltip shows the whole of it`,time:n()}),e.flush(),e}var S,C,w,T,E,D,O;function k(){return(k=e((()=>{y(),s(),p(),o(),t(),m(),d(),S={title:`Views/Log`},C=Date.UTC(2026,10,17,9,30,0),w={render:()=>_(()=>u(`div`,{style:g,children:[l(b,{children:l(h,{log:x(new r),sourceIcons:{Transforms:`layers`,Plugin:`wrench`}})}),l(v,{children:`Hover a cut-off row: its side tooltip shows the whole text. More filters opens the other kinds and the sources; Escape or a press outside closes it. Type in the filter; Escape empties it.`})]}))},T={render:()=>_(()=>{let e=new r({size:5e3}),t=[`info`,`info`,`info`,`success`,`debug`,`warning`,`info`,`error`];for(let n=0;n<5e3;n++)e.write({text:`Updated cell ${n+1} of the representation tree`,kind:t[n%t.length],source:n%3?`Transforms`:`Plugin`,detail:`${n%17} ms`,time:C+n*250});return e.flush(),u(`div`,{style:g,children:[l(b,{height:480,children:l(h,{log:e,sourceIcons:{Transforms:`layers`,Plugin:`wrench`}})}),l(v,{children:`5,000 entries: scroll fast, only a screenful of rows is in the DOM.`})]})})},E={render:()=>_(()=>{let e=x(new r),t=0,n={on:!0},a=i(()=>{t++,e.write({text:t%6?`Received frame ${t}`:`Frame ${t} was late`,kind:t%6?`info`:`warning`,source:`Stream`,detail:`${t*37%90} ms`}),n.on&&a.start(700)});return a.start(700),u(`div`,{style:g,children:[l(b,{children:l(h,{log:e})}),u(`div`,{style:`display: flex; gap: var(--msui-space-2);`,children:[l(c,{onClick:()=>{n.on=!n.on,n.on?a.start(700):a.cancel()},children:`Pause or resume`}),l(c,{variant:`ghost`,onClick:()=>e.clear(),children:`Clear`})]}),l(v,{children:`An entry every 0.7 s. Scroll up: the list stays; back at the end, it follows again.`})]})})},D={render:()=>_(()=>{let e=x(new r);return e.setFilter(n),l(`div`,{style:g,children:l(b,{children:l(h,{log:e,sourceIcons:{Transforms:`layers`,Plugin:`wrench`}})})})})},O=[`Log`,`Long`,`Live`,`Problems`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={page}>
        <Panel>
          <LogView log={session(new LogModel())} sourceIcons={{
        Transforms: 'layers',
        Plugin: 'wrench'
      }} />
        </Panel>
        <Note>
          Hover a cut-off row: its side tooltip shows the whole text. More filters opens the other kinds and the
          sources; Escape or a press outside closes it. Type in the filter; Escape empties it.
        </Note>
      </div>)
}`,...w.parameters?.docs?.source},description:{story:`The filters: All, Errors, Warnings and Info as icons with their counts, the rest (Success, Debug, Messages, one per
source) under More filters; each named in its tooltip; and a text filter (Escape).`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const log = new LogModel({
      size: 5000
    });
    const kinds: LogKind[] = ['info', 'info', 'info', 'success', 'debug', 'warning', 'info', 'error'];
    for (let i = 0; i < 5000; i++) {
      log.write({
        text: \`Updated cell \${i + 1} of the representation tree\`,
        kind: kinds[i % kinds.length],
        source: i % 3 ? 'Transforms' : 'Plugin',
        detail: \`\${i % 17} ms\`,
        time: start + i * 250
      });
    }
    log.flush();
    return <div style={page}>
          <Panel height={480}>
            <LogView log={log} sourceIcons={{
          Transforms: 'layers',
          Plugin: 'wrench'
        }} />
          </Panel>
          <Note>5,000 entries: scroll fast, only a screenful of rows is in the DOM.</Note>
        </div>;
  })
}`,...T.parameters?.docs?.source},description:{story:`Thousands of entries: a recycled list of rows, a window of them in the DOM.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const log = session(new LogModel());
    let n = 0;
    const running = {
      on: true
    };
    const next = restartable(() => {
      n++;
      log.write({
        text: n % 6 ? \`Received frame \${n}\` : \`Frame \${n} was late\`,
        kind: n % 6 ? 'info' : 'warning',
        source: 'Stream',
        detail: \`\${n * 37 % 90} ms\`
      });
      if (running.on) next.start(700);
    });
    next.start(700);
    return <div style={page}>
          <Panel>
            <LogView log={log} />
          </Panel>
          <div style="display: flex; gap: var(--msui-space-2);">
            <Button onClick={() => {
          running.on = !running.on;
          if (running.on) next.start(700);else next.cancel();
        }}>
              Pause or resume
            </Button>
            <Button variant="ghost" onClick={() => log.clear()}>
              Clear
            </Button>
          </div>
          <Note>An entry every 0.7 s. Scroll up: the list stays; back at the end, it follows again.</Note>
        </div>;
  })
}`,...E.parameters?.docs?.source},description:{story:`Entries arriving: the list stays at its end, unless scrolled up (then it stays where it is).`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const log = session(new LogModel());
    log.setFilter(LogProblems);
    return <div style={page}>
          <Panel>
            <LogView log={log} sourceIcons={{
          Transforms: 'layers',
          Plugin: 'wrench'
        }} />
          </Panel>
        </div>;
  })
}`,...D.parameters?.docs?.source},description:{story:`The problems: warnings and errors only (an error on the status line opens the log here).`,...D.parameters?.docs?.description}}}})))()}k();export{E as Live,w as Log,T as Long,D as Problems,O as __namedExportsOrder,S as default};