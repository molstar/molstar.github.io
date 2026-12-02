import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./history-model-D8cDPn5b.js";import{lt as r,s as i}from"./registry-CwTs2_wf.js";import{i as a,n as o}from"./button-DQVqugRL.js";import{n as s,r as c,t as l}from"./jsx-runtime-DeFC4CPr.js";import{n as u,t as d}from"./tooltip-BbqNqSrv.js";import{n as f,t as p}from"./status-model-CiivCj5z.js";import{a as m,r as h}from"./status-line-Cm-fKvu6.js";import{i as g,r as _}from"./history-view-BycMAnaV.js";import{c as v,l as y,n as b,s as x}from"./support-CYVrEnc0.js";async function S(e,t){let n=(e,n)=>async()=>{t.value={...t.value,[e]:n}};await e.run(`Load 1tqn`,w,n(`structure`,`1tqn`)),await e.run(`Color by chain`,w,n(`color`,`chain`)),e.invalidate(`The scene changed outside the history: a plugin call`),await e.run(`Change the background`,w,n(`background`,`white`));let r=e.beginGroup(`Make the ligand stand out`,T);await e.run(`Select HEM`,T,n(`selection`,`HEM`)),await e.run(`Ball and stick on HEM`,T,n(`ligand`,`ball-and-stick`)),await e.run(`Focus HEM`,T,n(`focus`,`HEM`)),r(),await e.group(`Apply the preset`,E,async t=>{await e.run(`Cartoon`,E,n(`polymer`,`cartoon`),{within:t}),await e.run(`Surface`,E,n(`surface`,`molecular`),{within:t})}),await e.run(`Hide the water`,w,n(`water`,`hidden`)),await e.undo()}var C,w,T,E,D,O;function k(){return(k=e((()=>{x(),a(),d(),i(),m(),f(),t(),g(),l(),C={title:`Views/History`},w={kind:`person`},T={kind:`agent`,turn:`turn-1`},E={kind:`script`},D={render:()=>y(()=>{let e={value:{}},t=new n({checkpoint:()=>e.value,restore:async t=>{e.value=t}}),i=new p;r(()=>{i.retire(),t.dispose()}),S(t,e);let a=0;return c(`div`,{style:v,children:[s(`div`,{ref:e=>r(u(e)),class:`msui-surface`,"data-tip-edge":`right`,style:`display: flex; flex-direction: column; width: 340px; height: 420px;`,children:s(_,{history:t,onResult:e=>{e.ok||i.post(e.reason,`warning`)}})}),c(`div`,{style:`display: flex; gap: var(--msui-space-2);`,children:[s(o,{onClick:()=>void t.run(`Change ${++a}`,w,async()=>void(e.value={n:`${a}`})),children:`A new step`}),s(o,{variant:`ghost`,onClick:()=>t.clear(),children:`Clear`})]}),s(h,{status:i}),s(b,{children:`The first two steps were made before a change outside the history: their warning says why they cannot be undone; undo back to them and Undo says so.`})]})})},O=[`Steps`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const scene = {
      value: {} as Record<string, string>
    };
    const history = new HistoryModel<Record<string, string>>({
      checkpoint: () => scene.value,
      restore: async c => {
        scene.value = c;
      }
    });
    const status = new StatusModel();
    onCleanup(() => {
      status.retire();
      history.dispose();
    });
    void session(history, scene);
    let n = 0;
    return <div style={page}>
          <div ref={(el: HTMLElement) => onCleanup(installTooltips(el))} class="msui-surface" data-tip-edge="right" style="display: flex; flex-direction: column; width: 340px; height: 420px;">
            <HistoryView history={history} onResult={r => {
          if (!r.ok) status.post(r.reason, 'warning');
        }} />
          </div>
          <div style="display: flex; gap: var(--msui-space-2);">
            <Button onClick={() => void history.run(\`Change \${++n}\`, person, async () => void (scene.value = {
          n: \`\${n}\`
        }))}>
              A new step
            </Button>
            <Button variant="ghost" onClick={() => history.clear()}>
              Clear
            </Button>
          </div>
          <StatusLine status={status} />
          <Note>
            The first two steps were made before a change outside the history: their warning says why they cannot be
            undone; undo back to them and Undo says so.
          </Note>
        </div>;
  })
}`,...D.parameters?.docs?.source},description:{story:`A session's steps: the position marked, Undo and Redo with their keys, "Undo to here" and "Redo to here" on the rows
(on hover or focus), an agent's turn grouped, a step that cannot be undone and why.`,...D.parameters?.docs?.description}}}})))()}k();export{D as Steps,O as __namedExportsOrder,C as default};