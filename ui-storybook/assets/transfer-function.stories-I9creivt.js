import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{lt as r,s as i}from"./registry-CwTs2_wf.js";import{n as a,r as o}from"./state-C4ROSwJx.js";import{n as s,r as c,t as l}from"./jsx-runtime-DeFC4CPr.js";import{n as u,t as d}from"./tooltip-BbqNqSrv.js";import{n as f,t as p}from"./transfer-function-DIXRNBHL.js";import{l as m,s as h}from"./support-CYVrEnc0.js";import{t as g}from"./density-BeLA_kVx.js";function _(e,t,n,r){let i=t=>e.mean+t*e.sigma,a=(t+n)/2;return[{x:i(t),alpha:0},{x:i(t+(a-t)/2),alpha:r},{x:i(n-(n-a)/2),alpha:r},{x:i(n),alpha:0}]}var v,y,b,x,S,C;function w(){return(w=e((()=>{n(),i(),h(),a(),d(),f(),l(),v={title:`Components/Transfer function`},y=`width: 320px; margin: var(--msui-space-4);`,b=[{label:`Categorical`,colors:[2062260,16744206,2924588,14034728,9725885]},{label:`Viridis`,colors:[4456788,3887755,2199948,6211938,16639781],sequential:!0},{label:`Red to blue`,colors:[14034728,16250871,2062260],sequential:!0}],x={render:()=>m(()=>{let{stats:e,histogram:n}=g(),i=[{label:`Above 1 σ`,points:[..._(e,.8,2,.05),..._(e,2.2,6,.2)]},{label:`Narrow at 2 σ`,points:_(e,1.6,2.4,.1)},{label:`Ramp`,points:[{x:e.mean,alpha:0},{x:e.max,alpha:1}]}],a=o([..._(e,.8,2,.05).map(e=>({...e,color:3367602})),..._(e,2.2,6,.2).map(e=>({...e,color:16744206}))]),l=o(0);return c(`div`,{ref:e=>r(u(e)),class:`msui-surface`,style:y,children:[s(p,{stats:e,histogram:n,points:a,logMin:.001,presets:i,palettes:b,onChange:e=>a.set(e),onCommit:()=>l.set(l.value+1)}),c(`div`,{class:`msui-form`,children:[s(`span`,{class:`msui-label`,children:`Points`}),s(`span`,{class:`msui-value`,children:t(a,e=>String(e.length))}),s(`span`,{class:`msui-label`,children:`Steps`}),s(`span`,{class:`msui-value`,children:t(l,String)})]})]})})},S={render:()=>m(()=>{let{stats:e,histogram:t}=g(),n=o([{x:e.mean,alpha:0,color:4456788},{x:e.mean+2*e.sigma,alpha:.4,color:2199948},{x:e.max,alpha:.9,color:16639781}]);return s(`div`,{ref:e=>r(u(e)),class:`msui-surface`,style:y,children:s(p,{title:`Opacity`,stats:e,histogram:t,points:n,onChange:e=>n.set(e)})})})},C=[`DirectVolume`,`LinearRamp`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const {
      stats,
      histogram
    } = densityData();
    const presets: TransferPreset[] = [{
      label: 'Above 1 σ',
      points: [...peak(stats, 0.8, 2, 0.05), ...peak(stats, 2.2, 6, 0.2)]
    }, {
      label: 'Narrow at 2 σ',
      points: peak(stats, 1.6, 2.4, 0.1)
    }, {
      label: 'Ramp',
      points: [{
        x: stats.mean,
        alpha: 0
      }, {
        x: stats.max,
        alpha: 1
      }]
    }];
    const points = state<readonly TransferPoint[]>([...peak(stats, 0.8, 2, 0.05).map(p => ({
      ...p,
      color: 0x3362b2
    })), ...peak(stats, 2.2, 6, 0.2).map(p => ({
      ...p,
      color: 0xff7f0e
    }))]);
    const commits = state(0);
    return <div ref={(el: HTMLElement) => onCleanup(installTooltips(el))} class="msui-surface" style={panel}>
          <TransferFunction stats={stats} histogram={histogram} points={points} logMin={1e-3} presets={presets} palettes={Palettes} onChange={p => points.set(p)} onCommit={() => commits.set(commits.value + 1)} />
          <div class="msui-form">
            <span class="msui-label">Points</span>
            <span class="msui-value">{derive(points, p => String(p.length))}</span>
            <span class="msui-label">Steps</span>
            <span class="msui-value">{derive(commits, String)}</span>
          </div>
        </div>;
  })
}`,...x.parameters?.docs?.source},description:{story:`A direct volume of an electron density map: the opacity (a log axis) over the histogram's long right tail, two
peaks in their colors. Drag a point, press on the plot to add one, double-click or Delete to remove one; a handle
under the bar opens its point's color; Presets and the palette recolor or reshape the curve.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const {
      stats,
      histogram
    } = densityData();
    const points = state<readonly TransferPoint[]>([{
      x: stats.mean,
      alpha: 0,
      color: 0x440154
    }, {
      x: stats.mean + 2 * stats.sigma,
      alpha: 0.4,
      color: 0x21918c
    }, {
      x: stats.max,
      alpha: 0.9,
      color: 0xfde725
    }]);
    return <div ref={(el: HTMLElement) => onCleanup(installTooltips(el))} class="msui-surface" style={panel}>
          <TransferFunction title="Opacity" stats={stats} histogram={histogram} points={points} onChange={p => points.set(p)} />
        </div>;
  })
}`,...S.parameters?.docs?.source},description:{story:"A linear opacity axis (no `logMin`), a ramp in a sequential palette's colors; no presets or palettes.",...S.parameters?.docs?.description}}}})))()}w();export{x as DirectVolume,S as LinearRamp,C as __namedExportsOrder,v as default};