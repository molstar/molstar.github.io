import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{B as r,H as i,J as a,lt as o,s}from"./registry-CwTs2_wf.js";import{n as c,r as l}from"./state-C4ROSwJx.js";import{n as u,t as d}from"./icon-BU2fdh5s.js";import{i as f,n as p}from"./button-DQVqugRL.js";import{n as m,r as h,t as g}from"./jsx-runtime-DeFC4CPr.js";import{d as _,m as v}from"./view-frame-i1yurYjp.js";import{n as y,t as b}from"./tree-BKnDndoX.js";import{n as x,t as S}from"./pending-DgtSVALM.js";import{n as C,t as w}from"./tooltip-BbqNqSrv.js";import{n as T,t as E}from"./view-split-CP1AUPZu.js";import{c as D,i as O,l as k,n as A,s as j,t as M}from"./support-CYVrEnc0.js";function N(e){return m(`div`,{ref:e=>o(C(e)),class:`msui-surface`,style:`width: 300px; padding: var(--msui-space-1) var(--msui-surface-pad); display: grid; gap: var(--msui-space-2);`,children:e.children})}var P,F,I,L,R,z;function B(){return(B=e((()=>{n(),j(),f(),x(),u(),w(),y(),s(),c(),T(),v(),g(),P={title:`Shell/Row patterns`,parameters:{docs:{description:{component:`The row and part patterns every view shares (styles §8.4, §8.5): where a row's actions show, a view's split.`}}}},F=e=>h(a,{children:[m(p,{variant:`ghost`,size:`xs`,icon:`sliders-horizontal`,title:`Options of ${e}`}),m(p,{variant:`ghost`,size:`xs`,icon:`trash-2`,title:`Remove ${e}`})]}),I={render:()=>k(()=>h(`div`,{style:D,children:[m(A,{children:`A list shows its rows' actions; a tree shows them on hover.`}),m(O,{children:()=>h(N,{children:[m(M,{children:`A list (Cuts)`}),m(`div`,{class:`msui-list`,children:[`Plane 1`,`Sphere 2`].map(e=>m(_,{icon:`scissors`,label:e,description:`Cartoon of Polymer`,trailing:F(e)}))}),m(M,{children:`A tree (Scene)`}),m(`div`,{style:`display: flex; flex-direction: column; height: 96px;`,children:m(b,{rows:l([{id:`Polymer`},{id:`Ligand`},{id:`Water`}]),rowKey:e=>e.id,level:()=>0,render:e=>({icon:`cartoon`,label:e.id,trailing:m(p,{variant:`ghost`,size:`xs`,icon:`ellipsis`,title:`More for ${e.id}`})}),"aria-label":`Scene`})})]})})]}))},L={render:()=>k(()=>h(`div`,{style:D,children:[m(A,{children:`Adding or removing rows above never moves the divider; each part scrolls inside its share.`}),m(O,{children:()=>{let e=l(6),n=l(void 0),i=m(`div`,{class:`msui-list`,style:`overflow: auto; min-height: 0;`,children:m(r,{each:t(e,e=>Array.from({length:e},(e,t)=>t+1)),by:e=>e,children:e=>m(_,{icon:`box`,label:`Row ${e}`})})});return h(`div`,{class:`msui-surface`,style:`width: 300px; height: 360px; display: flex; flex-direction: column;`,children:[h(`div`,{style:`display: flex; gap: var(--msui-space-1); padding: var(--msui-space-1);`,children:[m(p,{size:`sm`,onClick:()=>e.set(e.value+6),children:`Add rows`}),m(p,{size:`sm`,onClick:()=>e.set(Math.max(1,e.value-6)),children:`Fewer rows`})]}),E({top:i,bottom:h(`div`,{style:`overflow: auto; min-height: 0;`,children:[m(M,{children:`Inspector`}),m(A,{children:`The picked row's details.`})]}),size:n,onResize:e=>n.set(e),label:`Resize the inspector`})]})}})]}))},R={render:()=>k(()=>h(`div`,{style:D,children:[m(A,{children:`Press an eye: the row is busy until its work settles (two seconds here).`}),m(O,{children:()=>{let e=new S,n=new Map([`Density`,`Polymer`,`Ligand`].map(e=>[e,l(!0)])),r=r=>m(p,{variant:`ghost`,size:`xs`,icon:m(i,{when:n.get(r),fallback:()=>m(d,{name:`eye-off`}),children:()=>m(d,{name:`eye`})}),title:`Show or hide ${r}`,busy:e.busy(r),rowState:t(n.get(r),e=>!e),onClick:()=>void e.run(r,()=>new Promise(e=>setTimeout(e,2e3))).then(()=>n.get(r).set(!n.get(r).value))});return h(N,{children:[m(M,{children:`A list`}),m(`div`,{class:`msui-list`,children:m(_,{icon:`cloud`,label:`Density`,trailing:r(`Density`),"aria-busy":t(e.busy(`Density`),e=>e?`true`:void 0)})}),m(M,{children:`A tree`}),m(`div`,{style:`display: flex; flex-direction: column; height: 64px;`,children:m(b,{rows:l([{id:`Polymer`},{id:`Ligand`}]),rowKey:e=>e.id,level:()=>0,render:t=>({icon:`cartoon`,label:t.id,trailing:r(t.id),working:e.busy(t.id)}),"aria-label":`Scene`})})]})}})]}))},z=[`RowActions`,`FixedSplit`,`RowBusy`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={page}>
        <Note>A list shows its rows' actions; a tree shows them on hover.</Note>
        <ThemePair>
          {() => <Panel>
              <Heading>A list (Cuts)</Heading>
              <div class="msui-list">
                {['Plane 1', 'Sphere 2'].map(n => <ViewRow icon="scissors" label={n} description="Cartoon of Polymer" trailing={actions(n)} />)}
              </div>
              <Heading>A tree (Scene)</Heading>
              <div style="display: flex; flex-direction: column; height: 96px;">
                <Tree rows={state([{
            id: 'Polymer'
          }, {
            id: 'Ligand'
          }, {
            id: 'Water'
          }])} rowKey={r => r.id} level={() => 0} render={r => ({
            icon: 'cartoon',
            label: r.id,
            trailing: <Button variant="ghost" size="xs" icon="ellipsis" title={\`More for \${r.id}\`} /> as Child
          })} aria-label="Scene" />
              </div>
            </Panel>}
        </ThemePair>
      </div>)
}`,...I.parameters?.docs?.source},description:{story:"A list's rows show their trailing actions always (Cuts, Measurements, Snapshots); a dense tree's rows (`Tree`, Scene)\non the row's hover, its focus or while picked; an eye or another row state always. Light and dark.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={page}>
        <Note>Adding or removing rows above never moves the divider; each part scrolls inside its share.</Note>
        <ThemePair>
          {() => {
        const count = state(6);
        const size = state<number | undefined>(undefined);
        const rows = <div class="msui-list" style="overflow: auto; min-height: 0;">
                <For each={derive(count, n => Array.from({
            length: n
          }, (_, i) => i + 1))} by={i => i}>
                  {i => <ViewRow icon="box" label={\`Row \${i}\`} />}
                </For>
              </div> as HTMLElement;
        const inspector = <div style="overflow: auto; min-height: 0;">
                <Heading>Inspector</Heading>
                <Note>The picked row's details.</Note>
              </div> as HTMLElement;
        return <div class="msui-surface" style="width: 300px; height: 360px; display: flex; flex-direction: column;">
                <div style="display: flex; gap: var(--msui-space-1); padding: var(--msui-space-1);">
                  <Button size="sm" onClick={() => count.set(count.value + 6)}>
                    Add rows
                  </Button>
                  <Button size="sm" onClick={() => count.set(Math.max(1, count.value - 6))}>
                    Fewer rows
                  </Button>
                </div>
                {ViewSplit({
            top: rows,
            bottom: inspector,
            size,
            onResize: share => size.set(share),
            label: 'Resize the inspector'
          })}
              </div>;
      }}
        </ThemePair>
      </div>)
}`,...L.parameters?.docs?.source},description:{story:"A tree over its inspector on one ratio (`ViewSplit`, styles §8.4): fold or open rows (Add rows, Fewer rows) and the\ndivider stays; drag it or use the arrow keys, Home and End; the panel resized keeps the ratio. Light and dark.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={page}>
        <Note>Press an eye: the row is busy until its work settles (two seconds here).</Note>
        <ThemePair>
          {() => {
        const pending = new Pending<string>();
        const shown = new Map(['Density', 'Polymer', 'Ligand'].map(k => [k, state(true)]));
        const eye = (key: string) => <Button variant="ghost" size="xs" icon={<Show when={shown.get(key)!} fallback={() => <Icon name="eye-off" />}>
                    {() => <Icon name="eye" />}
                  </Show>} title={\`Show or hide \${key}\`} busy={pending.busy(key)} rowState={derive(shown.get(key)!, v => !v)} onClick={() => void pending.run(key, () => new Promise<void>(go => setTimeout(go, 2000))).then(() => shown.get(key)!.set(!shown.get(key)!.value))} />;
        return <Panel>
                <Heading>A list</Heading>
                <div class="msui-list">
                  <ViewRow icon="cloud" label="Density" trailing={eye('Density')} aria-busy={derive(pending.busy('Density'), b => b ? 'true' : undefined)} />
                </div>
                <Heading>A tree</Heading>
                <div style="display: flex; flex-direction: column; height: 64px;">
                  <Tree rows={state([{
              id: 'Polymer'
            }, {
              id: 'Ligand'
            }])} rowKey={r => r.id} level={() => 0} render={r => ({
              icon: 'cartoon',
              label: r.id,
              trailing: eye(r.id),
              working: pending.busy(r.id)
            })} aria-label="Scene" />
                </div>
              </Panel>;
      }}
        </ThemePair>
      </div>)
}`,...R.parameters?.docs?.source},description:{story:"A row's async state (styles §8.5, `Pending`): press an eye; for two seconds its work runs, a spinner in its place,\nthe eye disabled, the row `aria-busy`; a list row and a tree row the same. Light and dark.",...R.parameters?.docs?.description}}}})))()}B();export{L as FixedSplit,I as RowActions,R as RowBusy,z as __namedExportsOrder,P as default};