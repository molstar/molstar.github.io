import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,o as n,s as r}from"./protocol-Crpk8dHt.js";import{f as i,n as a}from"./location-CsUCu_73.js";import{a as o,i as s,n as c,o as l,r as u,s as d,t as f}from"./src-D4D9o02-.js";import{n as p,t as m}from"./example-root-4abE7Iih.js";async function h(e,r,i,a){if(a.aborted)throw n();let o=r.trim(),s=Math.max(0,Math.floor(i.max??20));if(!o||s===0)return[];let c={max:s,prefix:i.prefix??!1},l=[];for(let{address:r,source:i}of e)i.findNames&&l.push(i.findNames(o,c,a).then(e=>e.slice(0,s).map(e=>({...e,source:r})),e=>{if(t(e)||a.aborted)throw n();return[]}));let u=await Promise.all(l);if(a.aborted)throw n();let d=[];for(let e of u)for(let t of e){if(d.length>=s)return d;d.push(t)}return d}function g(){return(g=e((()=>{r()})))()}function _(e){return`"${e.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`)}"`}function v(e){let t=e.spec.model.value,n=e.spec.shown.value;for(let r of e.view.resolved.value?.sections??[]){let e=n;for(let t of r.address.split(`/`).filter(Boolean))e=e.children?.find(e=>e.id===t)??e;let i=e.params?.of,a=(Array.isArray(i)?i:[i]).filter(e=>typeof e==`string`);if(a.length&&a.every(e=>t.assemblies.has(e)))return r.address}}async function y(e,t,n={}){let r=t.trim();if(!r)return{kind:`none`,message:`Nothing typed`};let a=n.section??v(e);if(a){let{resolution:t,location:n}=e.addresses.locate(`${a}/(locus :text ${_(r)})`);if(n.parts.length)return e.addresses.focusLocation(n),{kind:`locus`};if(!t.issues.some(e=>e.code===`seq.query.locus.name`))return{kind:`none`,message:t.issues[0]?.message??`Not a locus`}}let o=n.signal??new AbortController().signal,s;try{s=await h(e.store.store.named(),r,{max:20},o)}catch(e){if(o.aborted)return{kind:`cancelled`};throw e}if(o.aborted)return{kind:`cancelled`};let c=e.spec.model.value,l;for(let t of s){let n=c.systems.has(t.system)?t.system:x(e,t.system);if(n){if(!b(e,n))l??={hit:t,system:n};else return e.addresses.focusLocation(i(n,[t.start,t.end])),{kind:`name`,hit:t}}}if(l){let e=c.systems.get(l.system)?.name??l.hit.system;return{kind:`hidden`,hit:l.hit,message:`${r} is on ${e}, which no section shows`}}return{kind:`none`,message:`Nothing is named ${r}`}}function b(e,t){for(let n of e.view.resolved.value?.sections??[])if(n.axis.system===t||n.blocks?.some(e=>e.axis.system===t||e.systems.includes(t)))return!0;return!1}function x(e,t){let n=e.spec.model.value;for(let e of n.assemblies.keys()){let r=n.assemblySequence?.(e,t);if(r&&r!==`pending`)return r.address}}function S(){return(S=e((()=>{g(),a()})))()}var C,w;function T(){return(T=e((()=>{d(),S(),C=e=>y(e,l,{section:s}),w=e=>y(e,o,{section:u})})))()}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{f(),p(),T(),E=e=>c.find(t=>t.id===e),D={title:`Features/Across sections`},O={render:()=>m(E(`across-fit`),{stacked:!0})},k={render:()=>m(E(`across-bins`),{stacked:!0})},A={render:()=>m(E(`across-zoomed`),{stacked:!0,opening:C})},j={render:()=>m(E(`across-bins`),{stacked:!0,opening:w})},M={render:()=>m(E(`across-stub`),{stacked:!0})},N={render:()=>m(E(`across-pending`),{stacked:!0})},P={render:()=>m(E(`across-hidden`),{stacked:!0})},F={render:()=>m(E(`across-self`),{stacked:!0})},I={render:()=>m(E(`across-chain`),{stacked:!0})},L={render:()=>m(E(`across-dot-plot`),{stacked:!0})},R={render:()=>m(E(`across-contacts`),{stacked:!0})},z={render:()=>m(E(`across-liftover`),{stacked:!0})},B={render:()=>m(E(`across-kinship`),{stacked:!0})},V=[`TwoGenomesAtTheFit`,`ZoomedOutBins`,`OneSideZoomedIn`,`OneSideZoomedInTheOtherWay`,`AStub`,`PendingASideAtATime`,`AReaderWithoutBridges`,`OneGenomeAgainstItself`,`ThreeGenomesChained`,`TwoGenomesAsADotPlot`,`ContactsBetweenTwoChromosomes`,`Liftover`,`KinshipBesideTheGenotypes`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-fit'), {
    stacked: true
  })
}`,...O.parameters?.docs?.source},description:{story:`Peach above, grape below, a 96 px band between (generated genomes; the alignment’s blocks as pairs in the \`seq\`
format, read as the sides need them): each block a ribbon filled at 0.35 in its peach chromosome’s hue; Pp02’s
inversion crossed, Pp03’s tail carried to grape’s chr4 (a translocation), Pp01’s lost stretch no ribbon (a gap).
Drag or wheel over the band: both genomes move; Shift+A at a side brings the other to what it shows (EC-206, EC-218).`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-bins'), {
    stacked: true
  })
}`,...k.parameters?.docs?.source},description:{story:`The same genomes aligned in about 6,000 blocks: past the 4,096 a band draws, bin pairs of each side’s width, their
opacity by the bases aligned; zoom in past the gate and the blocks replace them with no gap (EC-129).`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-zoomed'), {
    stacked: true,
    opening: openZoomed
  })
}`,...A.parameters?.docs?.source},description:{story:`Peach zoomed into Pp02 from 1.2 to 1.5 Mb, grape at the fit: the zoomed side’s blocks fan to their true x on grape,
narrowing to grape’s 300 kb; grape reads its own blocks, so every block is drawn once, those anchored in peach’s
window by peach, the rest by grape, leaving the band sideways.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-bins'), {
    stacked: true,
    opening: openZoomedGrape
  })
}`,...j.parameters?.docs?.source},description:{story:`The other way, over the dense alignment: grape zoomed into chr2 from 1.2 to 1.5 Mb, its blocks; peach at the fit,
its bin pairs. Each block is drawn once: grape’s window (widened to peach’s bins) by grape, the rest by peach’s bins.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-stub'), {
    stacked: true
  })
}`,...M.parameters?.docs?.source},description:{story:"Grape without its chr4 (its `include`): the ribbons of peach Pp03’s tail have no place below, each a quarter-height\ntaper from its peach end, never an issue.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-pending'), {
    stacked: true
  })
}`,...N.parameters?.docs?.source},description:{story:`One chromosome each, grape’s reads answered after peach’s: the pending hatch along the edge of the side not loaded,
then the ribbons (EC-209).`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-hidden'), {
    stacked: true
  })
}`,...P.parameters?.docs?.source},description:{story:`The bridge hidden (kept in the spec): the two genomes stacked with the sections’ gap, the band gone.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-self'), {
    stacked: true
  })
}`,...F.parameters?.docs?.source},description:{story:"Peach above and below, its duplications drawn both ways (`mirror`): one within Pp02, one onto Pp03, one reversed\nonto Pp04; the lower section follows the upper, so the two move together.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-chain'), {
    stacked: true
  })
}`,...I.parameters?.docs?.source},description:{story:`Peach, grape and plum, a bridge between each two: grape’s chr1 tail carried reversed onto plum’s Pd4, its chr3 and
chr4 fused in plum’s Pd3. Shift+A on grape brings both of its neighbours over in one step (EC-235).`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-dot-plot'), {
    stacked: true
  })
}`,...L.parameters?.docs?.source},description:{story:`Peach across, grape down: a grid over two sections of blocks, a cell a pair of chromosomes (EC-209). Each alignment
block a diagonal; Pp02’s inversion an anti-diagonal in Pp02 × chr2, Pp03’s tail in Pp03 × chr4 (a translocation),
Pp01’s lost stretch a break in its diagonal. Pan either genome and its axis of the plot follows.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-contacts'), {
    stacked: true
  })
}`,...R.parameters?.docs?.source},description:{story:`chr1’s section across, chr4’s down (a block each), their contacts a grid following both (EC-223): two hotspots where
the chromosomes touch, over a low floor.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-liftover'), {
    stacked: true
  })
}`,...z.parameters?.docs?.source},description:{story:`A liftover (EC-212): Rose v1 above with its genes, the chain to v2 as ribbons (a map read by region, its runs a sided
pairs source’s rows), v2 below with v1’s genes drawn through the same chain. chr1’s 1.2–2.0 Mb fans to two places (a
duplication: its gene drawn twice, EC-20), chr2’s lost stretch has no ribbon and its gene is not drawn (EC-21), chr2’s
inversion crosses, chr3’s tail lands at the end of v2’s chr1. Hover a gene: its images light below, and the card of
the duplicated one lists its two places.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('across-kinship'), {
    stacked: true
  })
}`,...B.parameters?.docs?.source},description:{story:`Twelve samples’ genotypes as a matrix (a row a sample, in data order) and their kinship on the same samples as a
grid on categorical axes, ordered by label (\`member_order\`, EC-35): the three families gather into blocks along the
diagonal. The members’ labels run down the side and at 45° along the top; a click on one selects the sample.`,...B.parameters?.docs?.description}}}})))()}H();export{P as AReaderWithoutBridges,M as AStub,R as ContactsBetweenTwoChromosomes,B as KinshipBesideTheGenotypes,z as Liftover,F as OneGenomeAgainstItself,A as OneSideZoomedIn,j as OneSideZoomedInTheOtherWay,N as PendingASideAtATime,I as ThreeGenomesChained,L as TwoGenomesAsADotPlot,O as TwoGenomesAtTheFit,k as ZoomedOutBins,V as __namedExportsOrder,D as default};