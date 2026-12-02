import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{R as n,lt as r,s as i}from"./registry-CwTs2_wf.js";import{i as a,t as o}from"./builder-Dxzgd0AM.js";import{a as s,c}from"./lazy-kinds-9utVQEv2.js";import{r as l,t as u}from"./theme-builder-CxHd-9V5.js";import{g as d,t as f,y as p}from"./src-D4D9o02-.js";import{n as m,t as h}from"./viewer-USzfYhPG.js";import{n as g,t as _}from"./default-spec-Bqc7sKRF.js";import{r as v,t as y}from"./sexpr-DXZqI-ba.js";import{n as b,t as x}from"./ui-element-D1c3UJq1.js";import{n as S,t as C}from"./follow-svg-RG-UE6QF.js";import{a as w,i as T}from"./example-layout-aJhnwS-1.js";import{n as E,t as D}from"./view-registry-ChnZkqBh.js";function O(e,t){let n=document.createElement(`div`);n.style.cssText=`display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--msui-space-2); min-width: 0;`;let r=document.createElement(`p`);return r.style.cssText=j,r.textContent=e,n.append(r,t),n}function k(e,t){let n=document.createElement(`pre`);return n.style.cssText=M,n.tabIndex=0,n.setAttribute(`aria-label`,e),n.textContent=t,n}function A(e,t={}){let n=document.createElement(N.tag);return n.model={...e,...t},n}var j,M,N;function P(){return(P=e((()=>{y(),c(),g(),m(),i(),b(),S(),T(),D(),j=`margin: 0; font-size: var(--msui-text-sm); font-weight: var(--msui-weight-strong); color: var(--msui-text-muted);`,M=`margin: 0; padding: var(--msui-space-3); overflow: auto; max-height: 320px; font: var(--msui-text-xs) / var(--msui-leading-xs) var(--msui-font-mono); background: var(--msui-surface, transparent); color: var(--msui-text); border: 1px solid var(--msui-line);`,N=class extends x{static{this.tag=`seq-docs-live`}render(e){let t=document.createElement(`div`);t.style.cssText=`display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--msui-space-4); padding: var(--msui-space-4); min-width: 0; background: var(--msui-bg); color: var(--msui-text); font: var(--msui-text-sm) / var(--msui-leading-sm) var(--msui-font-sans);`;let n=e.build();e.code&&t.append(O(`The code`,k(`The code`,e.code)));let i=document.createElement(`div`);i.style.cssText=`min-width: 0;`;let a=document.createElement(`div`);if(a.style.cssText=`min-width: 0; overflow-x: auto;`,e.svg){let e=document.createElement(`div`);e.style.cssText=w(!1),e.append(O(`Canvas`,i),O(`SVG export`,a)),t.append(e)}else t.append(i);let o=document.createElement(`p`);o.style.cssText=`margin: 0; color: var(--msui-text-muted);`,o.setAttribute(`role`,`status`),t.append(o);for(let r of e.printed??[]){let e=r===`json`?JSON.stringify(n,null,2):v(n,{language:s}),i=r===`json`?`The spec as JSON`:`The spec as an S-expression`;t.append(O(i,k(i,e)))}let c=_(),l=h({...c,registry:E(c.registry??[],e.registry?.()??[])},i);r(()=>l.retire());let u=e.svg?C(l,a,{prefix:`docs`}):void 0;u&&r(()=>u.dispose());let d=()=>{let e=l.modelIssues.value;o.textContent=`${e.length} issue${e.length===1?``:`s`}${e.length?`: ${e.map(e=>e.message).join(`; `)}`:``}`};return r(l.modelIssues.listen(d)),o.textContent=`Opening…`,l.load(n).then(()=>l.settle()).then(()=>(d(),u?.draw())),t}},n([N])})))()}function F(){let e=o({title:`A small spec`}),t=e.data.sequence(`p53`,{alphabet:`protein`,letters:`MEEPQSDPSVEPPLSQETFSDLWKLLPENNVLSPLPSQAMDDLMLSPDDIEQWFTEDPGP`}),n=e.data.ranges(`domains`,{target:t,rows:{start:[0,39],end:[23,57],label:[`TAD1`,`TAD2`],category:[`tad`,`tad`]}}),r=e.data.values(`signal`,{target:t,values:Float32Array.from({length:60},(e,t)=>50+40*Math.sin(t/5))});return e.views.view(`main`,e=>{let i=e.section(`protein`,{of:t});i.track(`letters`).layer(`letters`,{type:`letters`,color:l.scheme(`zappo`)}),i.track(`domains`).layer(`domains`,{type:`ranges`,data:n,color:l.field(`category`)}),i.track(`signal`).layer(`signal`,{type:`values`,data:r,domain:[0,100],encoding:`line`})}),e.build()}function I(){return(I=e((()=>{a(),u()})))()}var L;function R(){return(R=e((()=>{L=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

import type { Node } from '@molstar/core/repr/tree';
import { createSeqSpec, theme } from '@molstar/seq-core/lang';

// A small spec: a protein, its domains and a signal as data; one view of one section with three tracks.

export function build(): Node {
  const b = createSeqSpec({ title: 'A small spec' });
  const letters = 'MEEPQSDPSVEPPLSQETFSDLWKLLPENNVLSPLPSQAMDDLMLSPDDIEQWFTEDPGP';
  const p53 = b.data.sequence('p53', { alphabet: 'protein', letters });
  const domains = b.data.ranges('domains', {
    target: p53,
    rows: { start: [0, 39], end: [23, 57], label: ['TAD1', 'TAD2'], category: ['tad', 'tad'] },
  });
  const signal = b.data.values('signal', {
    target: p53,
    values: Float32Array.from({ length: letters.length }, (_, i) => 50 + 40 * Math.sin(i / 5)),
  });
  b.views.view('main', (v) => {
    const section = v.section('protein', { of: p53 });
    section.track('letters').layer('letters', { type: 'letters', color: theme.scheme('zappo') });
    section.track('domains').layer('domains', { type: 'ranges', data: domains, color: theme.field('category') });
    section.track('signal').layer('signal', { type: 'values', data: signal, domain: [0, 100], encoding: 'line' });
  });
  return b.build();
}
`})))()}var z=t({ASmallSpec:()=>G,CanvasAndSvg:()=>q,GeneByRegion:()=>K,ProteinOnItsGene:()=>U,TenMillionRows:()=>J,TextUnderTracks:()=>W,Tracks:()=>H,__namedExportsOrder:()=>Y,default:()=>B}),B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{f(),P(),I(),R(),B={title:`Docs/Live`,tags:[`!dev`]},V=(e,t)=>e.find(e=>e.id===t),H={render:()=>A(V(p,`tracks`))},U={render:()=>A(V(p,`protein-on-gene`))},W={render:()=>A(V(p,`text-under-tracks`))},G={render:()=>A({dataset:`docs`,id:`small-spec`,title:`A small spec`,summary:`A protein, its domains and a signal, one section of three tracks.`,build:F},{code:L.replace(/^\/\*\*[\s\S]*?\*\/\s*/,``),printed:[`sexpr`,`json`]})},K={render:()=>A(V(p,`gene-by-region`))},q={render:()=>A(V(p,`tracks`),{svg:!0})},J={render:()=>A(V(d,`lazy`))},Y=[`Tracks`,`ProteinOnItsGene`,`TextUnderTracks`,`ASmallSpec`,`GeneByRegion`,`CanvasAndSvg`,`TenMillionRows`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => liveStory(view(P53Views, 'tracks'))
}`,...H.parameters?.docs?.source},description:{story:`p53's letters, its domains in lanes and a conservation signal: the Introduction's view.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => liveStory(view(P53Views, 'protein-on-gene'))
}`,...U.parameters?.docs?.source},description:{story:`The gene's section following the protein's through the codon map: Concepts' coordinate systems and maps.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => liveStory(view(P53Views, 'text-under-tracks'))
}`,...W.parameters?.docs?.source},description:{story:`A tracks overview and the protein as text under it, one view of two layouts: Concepts' sections and layouts.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => liveStory({
    dataset: 'docs',
    id: 'small-spec',
    title: 'A small spec',
    summary: 'A protein, its domains and a signal, one section of three tracks.',
    build: smallSpec.build
  }, {
    code: smallSpecSource.replace(/^\\/\\*\\*[\\s\\S]*?\\*\\/\\s*/, ''),
    printed: ['sexpr', 'json']
  })
}`,...G.parameters?.docs?.source},description:{story:`The language page's spec: the code, the view, and the spec printed as an S-expression and as JSON.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => liveStory(view(P53Views, 'gene-by-region'))
}`,...K.parameters?.docs?.source},description:{story:`The gene's region read region by region, transcripts arriving as nodes: the Data page's pending and arriving.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => liveStory(view(P53Views, 'tracks'), {
    svg: true
  })
}`,...q.parameters?.docs?.source},description:{story:`The canvas and the SVG export of one spec, side by side: the Embedding page's two backends.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => liveStory(view(GlobinsViews, 'lazy'))
}`,...J.parameters?.docs?.source},description:{story:`Ten million alignment rows, only those in view ever made: the Performance page's cost by pixels.`,...J.parameters?.docs?.description}}}})))()}export{J as a,X as c,U as i,z as l,q as n,W as o,K as r,H as s,G as t};