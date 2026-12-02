import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{i as t,t as n}from"./builder-Dxzgd0AM.js";import{a as r,c as i}from"./lazy-kinds-9utVQEv2.js";import{n as a,r as o,t as s}from"./theme-builder-CxHd-9V5.js";import{Mt as c,Nt as ee,jt as te}from"./src-D4D9o02-.js";import{r as ne,t as re}from"./sexpr-DXZqI-ba.js";import{n as ie,t as ae}from"./example-root-4abE7Iih.js";function l(){let e=n({title:`build() as data`}),t=e.data.sequence(`hello`,{alphabet:`protein`,letters:`MKTAYIAKQRQISFVKSHFSRQ`});return e.views.view(`main`,e=>{e.section(`seq`,{of:t}).track(`letters`).layer(`letters`,{type:`letters`})}),e.build()}function u(){return(u=e((()=>{t()})))()}var d;function f(){return(f=e((()=>{d=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

import type { Node } from '@molstar/core/repr/tree';
import { createSeqSpec } from '@molstar/seq-core/lang';

// \`build()\` is the spec as data: a normalized tree, JSON by default, and what \`printSexpr\` prints. A host that never
// writes with the builder sends the same.

export function build(): Node {
  const b = createSeqSpec({ title: 'build() as data' });
  const seq = b.data.sequence('hello', { alphabet: 'protein', letters: 'MKTAYIAKQRQISFVKSHFSRQ' });
  b.views.view('main', (v) => {
    v.section('seq', { of: seq }).track('letters').layer('letters', { type: 'letters' });
  });
  return b.build();
}
`})))()}function p(){let e=n({title:`check()`}),t=e.data.sequence(`hello`,{alphabet:`protein`,letters:`MKTAYIAKQRQISFVKSHFSRQ`});return e.views.view(`main`,e=>{let n=e.section(`seq`,{of:t});n.track(`letters`).layer(`letters`,{type:`letters`}),n.track(`hits`).layer(`hits`,{type:`ranges`,data:`/data/helo`})}),e}var m,h;function g(){return(g=e((()=>{t(),m=()=>p().build(),h=()=>p().check()})))()}var _;function v(){return(v=e((()=>{_=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

import type { Node } from '@molstar/core/repr/tree';
import { createSeqSpec } from '@molstar/seq-core/lang';

// A mistake the types cannot catch: an address written out as a string that names nothing. \`check()\` lists the issues
// of the spec so far.

function write() {
  const b = createSeqSpec({ title: 'check()' });
  const seq = b.data.sequence('hello', { alphabet: 'protein', letters: 'MKTAYIAKQRQISFVKSHFSRQ' });
  b.views.view('main', (v) => {
    const section = v.section('seq', { of: seq });
    section.track('letters').layer('letters', { type: 'letters' });
    // any string is a reference, so this compiles; /data/helo names nothing
    section.track('hits').layer('hits', { type: 'ranges', data: '/data/helo' });
  });
  return b;
}

export const build = (): Node => write().build();
export const issues = () => write().check();
`})))()}function oe(){let e=n({title:`A first view`}),t=e.data.sequence(`hello`,{alphabet:`protein`,letters:`MKTAYIAKQRQISFVKSHFSRQ`});return e.views.view(`main`,e=>{e.section(`seq`,{of:t}).track(`letters`).layer(`letters`,{type:`letters`})}),e.build()}function y(){return(y=e((()=>{t()})))()}var b;function x(){return(x=e((()=>{b=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

import type { Node } from '@molstar/core/repr/tree';
import { createSeqSpec } from '@molstar/seq-core/lang';

// The smallest spec that draws: letters, one track, one layer.

export function build(): Node {
  const b = createSeqSpec({ title: 'A first view' });
  const seq = b.data.sequence('hello', { alphabet: 'protein', letters: 'MKTAYIAKQRQISFVKSHFSRQ' });
  b.views.view('main', (v) => {
    const section = v.section('seq', { of: seq });
    section.track('letters').layer('letters', { type: 'letters' });
  });
  return b.build();
}
`})))()}function S(){let e=n({title:`A genome view`}),t=e.data.assembly(`toy`,te(`Toy1`,[{name:`chr1`,length:48e6},{name:`chr2`,length:36e6},{name:`chr3`,length:22e6},{name:`chrM`,length:16569,cyclic:!0}])),r=e.data.pairs(`link`,{a:t,rows:{a_start:[12e6],a_end:[14e6],a_name:[`chr1`],b_start:[5e6],b_end:[7e6],b_name:[`chr3`]}});return e.views.view(`main`,e=>{c(e,`all`,t,{},e=>e.track(`link`).layer(`link`,{type:`pairs`,data:r,legend:`none`})),c(e,`locus`,t,{include:[`chr2`]})}),e.build()}function C(){return(C=e((()=>{ee(),t()})))()}var w;function T(){return(T=e((()=>{w=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

import type { Node } from '@molstar/core/repr/tree';
import { assembly, createSeqSpec, genome } from '@molstar/seq-core/lang';

// A genome: an assembly from its sequences, and a genome section of it (a block a sequence, a ruler in bases); the
// second section's \`include\` shows one chromosome (a locus is a query, not a builder call). A link over the assembly
// names its ends' sequences, \`a_name\` and \`b_name\`, as a map's runs name theirs.

export function build(): Node {
  const b = createSeqSpec({ title: 'A genome view' });
  const toy = b.data.assembly(
    'toy',
    assembly('Toy1', [
      { name: 'chr1', length: 48_000_000 },
      { name: 'chr2', length: 36_000_000 },
      { name: 'chr3', length: 22_000_000 },
      { name: 'chrM', length: 16_569, cyclic: true },
    ]),
  );
  const link = b.data.pairs('link', {
    a: toy,
    rows: {
      a_start: [12_000_000],
      a_end: [14_000_000],
      a_name: ['chr1'],
      b_start: [5_000_000],
      b_end: [7_000_000],
      b_name: ['chr3'],
    },
  });
  b.views.view('main', (v) => {
    genome(v, 'all', toy, {}, (s) => s.track('link').layer('link', { type: 'pairs', data: link, legend: 'none' }));
    genome(v, 'locus', toy, { include: ['chr2'] });
  });
  return b.build();
}
`})))()}function se(){let e=n({title:`Handles`}),t,r=e.data.sequence(`hello`,{alphabet:`protein`,letters:`MKTAYIAKQRQISFVKSHFSRQ`},e=>{t=e.numbering(`author`,{method:`labels`,labels:Array.from({length:22},(e,t)=>`${101+t}`)})}),i=e.data.ranges(`hits`,{target:r,rows:{start:[2,12],end:[8,18],id:[`a`,`b`]}});return e.refs.ref(`author-labels`,{to:t,label:`Author numbering`}),e.views.view(`main`,e=>{let t=e.section(`seq`,{of:r});t.track(`ruler`).layer(`ruler`,{type:`ruler`,numbering:`author`}),t.track(`letters`).layer(`letters`,{type:`letters`}),t.track(`hits`).layer(`hits`,{type:`ranges`,data:i})}),e.build()}function E(){return(E=e((()=>{t()})))()}var D;function O(){return(O=e((()=>{D=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

import type { Node } from '@molstar/core/repr/tree';
import { type Address, createSeqSpec, type SectionBuilder, type TrackBuilder } from '@molstar/seq-core/lang';

// Every call returns the address of what it adds, typed by its kind: pass it where a reference is wanted.

export function build(): Node {
  const b = createSeqSpec({ title: 'Handles' });
  let author!: Address<'numbering'>;
  const seq = b.data.sequence('hello', { alphabet: 'protein', letters: 'MKTAYIAKQRQISFVKSHFSRQ' }, (s) => {
    // a numbering is written in the sequence's body; the call returns its address
    author = s.numbering('author', { method: 'labels', labels: Array.from({ length: 22 }, (_, i) => \`\${101 + i}\`) });
  });
  const hits = b.data.ranges('hits', {
    target: seq, // the sequence's handle, where a \`ranges\` node names its target
    rows: { start: [2, 12], end: [8, 18], id: ['a', 'b'] },
  });
  // the numbering's handle where a reference is wanted: a name for what it addresses (the ruler below reads a
  // numbering by its name, \`author\`, the id it was written with)
  b.refs.ref('author-labels', { to: author, label: 'Author numbering' });
  b.views.view('main', (v) => {
    const section = v.section('seq', { of: seq });
    section.track('ruler').layer('ruler', { type: 'ruler', numbering: 'author' });
    section.track('letters').layer('letters', { type: 'letters' });
    section.track('hits').layer('hits', { type: 'ranges', data: hits });
  });
  return b.build();
}

/** Never called: a layer's \`data\` takes a sequence, ranges, values…, and a section is none of them. */
export function wrongKind(section: SectionBuilder, track: TrackBuilder) {
  // @ts-expect-error Address<'section'> is not a RefValue of a data kind
  track.layer('wrong', { type: 'ranges', data: section.address });
}
`})))()}function ce(){let e=n({title:`Layers and themes`}),t=e.data.sequence(`hello`,{alphabet:`protein`,letters:`MKTAYIAKQRQISFVKSHFSRQMKTAYIAKQRQISFVKSHFSRQ`}),r=e.data.ranges(`regions`,{target:t,rows:{start:[0,10,24],end:[8,22,40],category:[`helix`,`strand`,`helix`]}}),i=e.data.values(`signal`,{target:t,values:Float32Array.from({length:44},(e,t)=>Math.round(50+45*Math.sin(t/4)))});return e.views.view(`main`,e=>{let n=e.section(`seq`,{of:t});n.track(`letters`).layer(`letters`,{type:`letters`,color:o.scheme(`zappo`)}),n.track(`regions`).layer(`regions`,{type:`ranges`,data:r,color:o.field(`category`)}),n.track(`signal`).layer(`signal`,{type:`values`,data:i,domain:[0,100],color:o.rules([o.rule([o.gt(a.value(),80)],`#d62728`,`high`)],`#4682b4`)})}),e.build()}function k(){return(k=e((()=>{t(),s()})))()}var A;function j(){return(j=e((()=>{A=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

import type { Node } from '@molstar/core/repr/tree';
import { createSeqSpec, measure, theme } from '@molstar/seq-core/lang';

// A layer's channels take themes: a scheme, a field of its data (categorical), rules over a measure (a value).

export function build(): Node {
  const b = createSeqSpec({ title: 'Layers and themes' });
  const letters = 'MKTAYIAKQRQISFVKSHFSRQMKTAYIAKQRQISFVKSHFSRQ';
  const seq = b.data.sequence('hello', { alphabet: 'protein', letters });
  const regions = b.data.ranges('regions', {
    target: seq,
    rows: { start: [0, 10, 24], end: [8, 22, 40], category: ['helix', 'strand', 'helix'] },
  });
  const signal = b.data.values('signal', {
    target: seq,
    values: Float32Array.from({ length: letters.length }, (_, i) => Math.round(50 + 45 * Math.sin(i / 4))),
  });
  b.views.view('main', (v) => {
    const section = v.section('seq', { of: seq });
    section.track('letters').layer('letters', { type: 'letters', color: theme.scheme('zappo') });
    // categorical: a color for each value of the column \`category\`
    section.track('regions').layer('regions', { type: 'ranges', data: regions, color: theme.field('category') });
    // values: the bars in the alert color where the value is over 80, in the base color elsewhere
    section.track('signal').layer('signal', {
      type: 'values',
      data: signal,
      domain: [0, 100],
      color: theme.rules([theme.rule([theme.gt(measure.value(), 80)], '#d62728', 'high')], '#4682b4'),
    });
  });
  return b.build();
}
`})))()}function le(){let e=n({title:`Tooltips`}),t=e.data.sequence(`p53`,{alphabet:`protein`,letters:`MEEPQSDPSVEPPLSQETFSDLWKLLPENNVLSPLPSQAMDDLMLSPDDIEQWFTEDPGPDEAPRMPEAAPPVAPAPAAPTPAAPAPAPSWPLSSSVPSQKTYQGSYGFRLGFLHSGTAKSVTCTYSPALNKMFCQLAKTCPVQLWVDSTPPPGTRVRAMAIYKQSQHMTEVVRRCPHHERCSDSDGLAPPQHLIRVEGNLRVEYLDDRNTFRHSVVVPYEPPEVGSDCTTIHYNYMCNSSCMGGMNRRPILTIITLEDSSGNLLGRNSFEVRVCACPGRDRRTEEENLRKKGEPHHELPPGSTKRALPNNTSSSPQPKKKPLDGEYFTLQIRGRERFEMFRELNEALELKDAQAGKEPGGSRAHSSHLKSKKGQSTSRHKKLMFKTEGPDSD`}),r=e.data.ranges(`domains`,{target:t,rows:{start:[0,93,324],end:[61,292,355],label:[`TAD`,`DBD`,`TET`],uniprot:[`PF08563`,`PF00870`,`PF07710`]}});return e.refs.ref(`hotspot`,{to:`${t}/(range :from 175 :to 175)`}),e.views.tooltip(`domains`,{on:r,label:`Pfam`,text:"`{uniprot}`"}),e.views.tooltip(`notes`,{target:t,rows:{start:[174,247],end:[175,248],tooltip:[`R175H`,`R248Q`]},label:`Hotspot`,text:`**{}**, [show all](!seq-focus=/refs/hotspot)`}),e.views.view(`main`,e=>{let n=e.section(`p53`,{of:t});n.track(`letters`).layer(`letters`,{type:`letters`}),n.track(`domains`,{label:`Domains`}).layer(`domains`,{type:`ranges`,data:r}),e.tooltip(`dbd`,{on:`${t}/(range :from 94 :to 292)`,text:`binds *DNA*`})}),e.build()}function M(){return(M=e((()=>{t()})))()}var N;function P(){return(P=e((()=>{N=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

import type { Node } from '@molstar/core/repr/tree';
import { createSeqSpec } from '@molstar/seq-core/lang';

// Words on rendered marks: \`views.tooltip\` for every view, \`view.tooltip\` for one. By data, a node's items speak their
// own fields; by range, a table's rows speak on every mark they cover. Markdown is the template's; values are text.

export function build(): Node {
  const b = createSeqSpec({ title: 'Tooltips' });
  const p53 = b.data.sequence('p53', {
    alphabet: 'protein',
    letters:
      'MEEPQSDPSVEPPLSQETFSDLWKLLPENNVLSPLPSQAMDDLMLSPDDIEQWFTEDPGPDEAPRMPEAAPPVAPAPAAPTPAAPAPAPSWPLSSSVPSQKTYQGSYGFRLGFLHSGTAKSVTCTYSPALNKMFCQLAKTCPVQLWVDSTPPPGTRVRAMAIYKQSQHMTEVVRRCPHHERCSDSDGLAPPQHLIRVEGNLRVEYLDDRNTFRHSVVVPYEPPEVGSDCTTIHYNYMCNSSCMGGMNRRPILTIITLEDSSGNLLGRNSFEVRVCACPGRDRRTEEENLRKKGEPHHELPPGSTKRALPNNTSSSPQPKKKPLDGEYFTLQIRGRERFEMFRELNEALELKDAQAGKEPGGSRAHSSHLKSKKGQSTSRHKKLMFKTEGPDSD',
  });
  const domains = b.data.ranges('domains', {
    target: p53,
    rows: {
      start: [0, 93, 324],
      end: [61, 292, 355],
      label: ['TAD', 'DBD', 'TET'],
      uniprot: ['PF08563', 'PF00870', 'PF07710'],
    },
  });
  b.refs.ref('hotspot', { to: \`\${p53}/(range :from 175 :to 175)\` });
  // by data: each domain's own fields, on its own marks
  b.views.tooltip('domains', { on: domains, label: 'Pfam', text: '\`{uniprot}\`' });
  // by range: a table of rows on the protein, a row each on every mark it covers (the letters, the domains)
  b.views.tooltip('notes', {
    target: p53,
    rows: { start: [174, 247], end: [175, 248], tooltip: ['R175H', 'R248Q'] },
    label: 'Hotspot',
    text: '**{}**, [show all](!seq-focus=/refs/hotspot)',
  });
  b.views.view('main', (v) => {
    const s = v.section('p53', { of: p53 });
    s.track('letters').layer('letters', { type: 'letters' });
    s.track('domains', { label: 'Domains' }).layer('domains', { type: 'ranges', data: domains });
    // this view's alone: an address is a one-row table
    v.tooltip('dbd', { on: \`\${p53}/(range :from 94 :to 292)\`, text: 'binds *DNA*' });
  });
  return b.build();
}
`})))()}var F,I,L,R;function z(){return(z=e((()=>{re(),i(),u(),f(),g(),v(),y(),x(),C(),T(),E(),O(),k(),j(),M(),P(),F=e=>e.replace(/^\/\*\*[\s\S]*?\*\/\s*/,``),I=e=>e.length?e.map(e=>`${e.severity} ${e.code}${e.address?` at ${e.address}`:``}\n  ${e.message}`).join(`
`):`No issues.`,L=(e,t,n,r,i,a=()=>[])=>({dataset:`builder`,id:e,title:t,summary:n,build:r,source:F(i),panels:a}),R=[L(`first-view`,`A first view`,`The smallest spec that draws: a sequence from letters, one track, one layer.`,oe,b),L(`handles`,`Handles and references`,`Every call returns the address of what it adds, typed by its kind; pass it where a reference is wanted (a layer over its data, the data over its sequence). A section handed to a data reference is a type error.`,se,D),L(`themes`,`Layers and themes`,`A layer’s channels take themes: a scheme on the letters, a field of the data (categorical) on the ranges, rules over a measure on the values.`,ce,A),L(`genome`,`A genome view`,"An assembly from its sequences, a genome section of it (a block a sequence, a ruler in bases) with a link between two chromosomes (`a_name`, `b_name`: its ends’ sequences), and a section of one chromosome of it.",S,w),L(`tooltips`,`Tooltips`,"`views.tooltip` and `view.tooltip`: by data (a node’s items speak their own fields), by range (a table’s rows speak on every mark they cover), an address as a one-row table; Markdown in the template, values as text, an in-view link.",le,N),L(`check`,`check()`,"A mistake the types cannot catch: any string is a reference, so an address written out that names nothing compiles. `check()` says what is wrong. The spec has an error; the export draws what resolves, as the canvas does, and says the issues in the SVG’s description.",m,_,()=>[{title:`check()`,text:I(h())}]),L(`as-data`,`build() as data`,"The spec is data: `build()` is a normalized tree (JSON, or the S-expression), the same a host sends without the builder.",l,d,()=>{let e=l();return[{title:`JSON`,text:JSON.stringify(e,null,2)},{title:`S-expression`,text:ne(e,{language:r})}]})]})))()}function B(e,t){let n=document.createElement(`div`);n.style.cssText=`display: grid; gap: var(--msui-space-2); min-width: 0; align-content: start;`;let r=document.createElement(`h4`);r.style.cssText=`margin: 0; font-size: var(--msui-text-sm); font-weight: var(--msui-weight-strong); color: var(--msui-text-muted);`,r.textContent=e;let i=document.createElement(`pre`);return i.style.cssText=V,i.textContent=t,n.append(r,i),n}function ue(e,t=e.panels()){let n=document.createElement(`div`);n.style.cssText=`display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: var(--msui-space-5); align-items: start; background: var(--msui-bg);`;let r=document.createElement(`div`);return r.style.cssText=`display: grid; gap: var(--msui-space-5); padding: var(--msui-space-5); min-width: 0;`,r.append(B(`The code`,e.source),...t.map(e=>B(e.title,e.text))),n.append(r,ae(e)),n}var V;function H(){return(H=e((()=>{ie(),V=`margin: 0; padding: var(--msui-space-3); overflow: auto; font: var(--msui-text-xs) / var(--msui-leading-xs) var(--msui-font-mono); background: var(--msui-surface, transparent); border: 1px solid var(--msui-line); color: var(--msui-text);`})))()}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{z(),H(),U={title:`Features/Builder`},W=e=>{let t=R.find(t=>t.id===e);return{render:()=>ue(t)}},G=W(`first-view`),K=W(`handles`),q=W(`themes`),J=W(`genome`),Y=W(`check`),X=W(`as-data`),Z=W(`tooltips`),Q=[`FirstView`,`HandlesAndReferences`,`LayersAndThemes`,`AGenomeView`,`Check`,`BuildAsData`,`Tooltips`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`story('first-view')`,...G.parameters?.docs?.source},description:{story:`The smallest spec that draws: a sequence from letters, one track, one layer.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`story('handles')`,...K.parameters?.docs?.source},description:{story:"Every call returns the address of what it adds, typed by its kind: the sequence's handle is the ranges' target, the\nranges' handle the layer's data. The last line is a type error, kept under `@ts-expect-error` so the typecheck proves it.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`story('themes')`,...q.parameters?.docs?.source},description:{story:"`theme(...)` and `measure(...)`: a scheme, a categorical field, rules over a value.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`story('genome')`,...J.parameters?.docs?.source},description:{story:"An assembly with the genome builder, a genome section of it with a link between two chromosomes (`a_name`,\n`b_name`), and a section of one chromosome of it.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`story('check')`,...Y.parameters?.docs?.source},description:{story:"A spec with a mistake the types cannot catch: `check()`'s issues are listed beside the view; the SVG export draws what resolves, as the canvas does, and says the issues in its `<desc>`.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`story('as-data')`,...X.parameters?.docs?.source},description:{story:"`build()` as data: the normalized tree printed as JSON and as the S-expression, beside the view; the SVG export draws what resolves, as the canvas does, and says the issues in its `<desc>`.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`story('tooltips')`,...Z.parameters?.docs?.source},description:{story:"`views.tooltip` and `view.tooltip`: words on rendered marks, by data and by range, Markdown in the template, an in-view link. Rest on a domain or residue 175.",...Z.parameters?.docs?.description}}}})))()}$();export{J as AGenomeView,X as BuildAsData,Y as Check,G as FirstView,K as HandlesAndReferences,q as LayersAndThemes,Z as Tooltips,Q as __namedExportsOrder,U as default};