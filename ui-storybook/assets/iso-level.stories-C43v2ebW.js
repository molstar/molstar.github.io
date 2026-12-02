import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{lt as r,s as i}from"./registry-CwTs2_wf.js";import{n as a,r as o}from"./state-C4ROSwJx.js";import{n as s,r as c,t as l}from"./jsx-runtime-DeFC4CPr.js";import{n as u,t as d}from"./tooltip-BbqNqSrv.js";import{h as f,s as p}from"./histogram-DKNIEKD6.js";import{n as m,t as h}from"./iso-level-B-8BdY1e.js";import{l as g,s as _}from"./support-CYVrEnc0.js";import{n as v,t as y}from"./density-BeLA_kVx.js";function b(e=8e4){let t=v(e,0,11),n=v(e,1,13);return t.map((e,t)=>t%40==0?(t%80==0?1:-1)*(n[t]-.1)*.6:e)}var x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),_(),a(),p(),d(),m(),l(),x={title:`Components/Iso level`},S=`width: 320px; margin: var(--msui-space-4);`,C={render:()=>g(()=>{let{stats:e,histogram:n}=y(),i=o([{id:`surface`,label:`Surface`,value:e.mean+1.5*e.sigma,color:3367602}]),a=o(`sigma`),l=o(0);return c(`div`,{ref:e=>r(u(e)),class:`msui-surface`,style:S,children:[s(h,{stats:e,histogram:n,levels:i,unit:a,onChange:(e,t)=>i.set(i.value.map(n=>n.id===e?{...n,value:t}:n)),onCommit:()=>l.set(l.value+1)}),c(`div`,{class:`msui-form`,children:[s(`span`,{class:`msui-label`,children:`Iso value`}),s(`span`,{class:`msui-value msui-num`,style:`text-align: start;`,children:t([i,a],(t,n)=>f(n===`sigma`?`absolute`:`sigma`,t[0].value,e))}),s(`span`,{class:`msui-label`,children:`Steps`}),s(`span`,{class:`msui-value`,children:t(l,String)})]})]})})},w={render:()=>g(()=>{let{stats:e,histogram:t}=y(b()),n=o(`sigma`),i=o([{id:`plus`,label:`Fo-Fc (+)`,value:e.mean+3*e.sigma,color:2924588},{id:`minus`,label:`Fo-Fc (−)`,value:e.mean-3*e.sigma,color:14034728,hidden:!0}]),a=y(),l=o([{id:`surface`,label:`2Fo-Fc`,value:a.stats.mean+a.stats.sigma,color:3367602}]),d=e=>(t,n)=>e.set(e.value.map(e=>e.id===t?{...e,value:n}:e));return c(`div`,{ref:e=>r(u(e)),class:`msui-surface`,style:S,children:[s(h,{title:`Fo-Fc`,stats:e,histogram:t,levels:i,unit:n,onChange:d(i)}),s(h,{title:`2Fo-Fc`,stats:a.stats,histogram:a.histogram,levels:l,unit:n,onChange:d(l)})]})})},T={render:()=>g(()=>{let{stats:e}=y(),t=o([{id:`surface`,label:`Surface`,value:e.mean+e.sigma}]);return s(`div`,{class:`msui-surface`,style:S,children:s(h,{stats:e,levels:t,onChange:(e,n)=>t.set(t.value.map(t=>t.id===e?{...t,value:n}:t))})})})},E=[`Density`,`DifferenceMap`,`NoHistogramYet`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const {
      stats,
      histogram
    } = densityData();
    const levels = state<readonly IsoLevel[]>([{
      id: 'surface',
      label: 'Surface',
      value: stats.mean + 1.5 * stats.sigma,
      color: 0x3362b2
    }]);
    const unit = state<ValueUnit>('sigma');
    const commits = state(0);
    return <div ref={(el: HTMLElement) => onCleanup(installTooltips(el))} class="msui-surface" style={panel}>
          <IsoLevelControl stats={stats} histogram={histogram} levels={levels} unit={unit} onChange={(id, value) => levels.set(levels.value.map(l => l.id === id ? {
        ...l,
        value
      } : l))} onCommit={() => commits.set(commits.value + 1)} />
          <div class="msui-form">
            <span class="msui-label">Iso value</span>
            <span class="msui-value msui-num" style="text-align: start;">
              {derive([levels, unit], (ls, u) => valueText(u === 'sigma' ? 'absolute' : 'sigma', ls[0].value, stats))}
            </span>
            <span class="msui-label">Steps</span>
            <span class="msui-value">{derive(commits, String)}</span>
          </div>
        </div>;
  })
}`,...C.parameters?.docs?.source},description:{story:`An electron density map: one level at 1.5 σ on the long right tail. Drag on the plot or use the arrow keys.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const {
      stats,
      histogram
    } = densityData(differenceValues());
    const unit = state<ValueUnit>('sigma');
    const levels = state<readonly IsoLevel[]>([{
      id: 'plus',
      label: 'Fo-Fc (+)',
      value: stats.mean + 3 * stats.sigma,
      color: 0x2ca02c
    }, {
      id: 'minus',
      label: 'Fo-Fc (−)',
      value: stats.mean - 3 * stats.sigma,
      color: 0xd62728,
      hidden: true
    }]);
    const density = densityData();
    const second = state<readonly IsoLevel[]>([{
      id: 'surface',
      label: '2Fo-Fc',
      value: density.stats.mean + density.stats.sigma,
      color: 0x3362b2
    }]);
    const set = (s: typeof levels) => (id: string, value: number) => s.set(s.value.map(l => l.id === id ? {
      ...l,
      value
    } : l));
    return <div ref={(el: HTMLElement) => onCleanup(installTooltips(el))} class="msui-surface" style={panel}>
          <IsoLevelControl title="Fo-Fc" stats={stats} histogram={histogram} levels={levels} unit={unit} onChange={set(levels)} />
          <IsoLevelControl title="2Fo-Fc" stats={density.stats} histogram={density.histogram} levels={second} unit={unit} onChange={set(second)} />
        </div>;
  })
}`,...w.parameters?.docs?.source},description:{story:`A difference map: a level each side of the mean in its color (what each encloses tinted: above the + level, below
the − one), the − level hidden; the unit shared with a second control.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const {
      stats
    } = densityData();
    const levels = state<readonly IsoLevel[]>([{
      id: 'surface',
      label: 'Surface',
      value: stats.mean + stats.sigma
    }]);
    return <div class="msui-surface" style={panel}>
          <IsoLevelControl stats={stats} levels={levels} onChange={(id, value) => levels.set(levels.value.map(l => l.id === id ? {
        ...l,
        value
      } : l))} />
        </div>;
  })
}`,...T.parameters?.docs?.source},description:{story:`Before the values arrive (streamed density): an empty well; the marker (no color given: the text's) still moves.`,...T.parameters?.docs?.description}}}})))()}D();export{C as Density,w as DifferenceMap,T as NoHistogramYet,E as __namedExportsOrder,x as default};