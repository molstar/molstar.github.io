import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./param-definition-BKZBiBLv.js";import{n as r,t as i}from"./params-form-Okq4NrQz.js";import{J as a}from"./registry-CwTs2_wf.js";import{n as o,r as s,t as c}from"./jsx-runtime-DeFC4CPr.js";import{i as l,r as u}from"./params-form-Cq6WLdXL.js";import{d,f,m as p}from"./view-frame-i1yurYjp.js";import{i as m}from"./support-CirYzH7h.js";import{c as h,d as g,f as _,i as v,o as y,s as b,u as x}from"./support-DFf7-7Vb.js";function S(e,t,n){let r=[],i=e*9301+49297;for(let e=0;e<t;e++)i=(i*9301+49297)%233280,r.push(i%n);return r}function C(e){let t=Math.min(e.chain.length,160),n=e.chain.rna?N:M,r=S(e.seed,t,n.length),i=e.hover;return s(`svg`,{class:`mk-band-track`,viewBox:`0 0 ${t} 12`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[r.map((e,t)=>o(`rect`,{x:t,y:`0`,width:`1`,height:`12`,fill:n[e]})),i===void 0?null:o(`rect`,{x:i/e.chain.length*t-1,y:`0.5`,width:`3`,height:`11`,fill:`none`,stroke:`var(--msui-text)`,"stroke-width":`1`,"vector-effect":`non-scaling-stroke`})]})}function w(e){if(e.chain.rna)return o(`svg`,{class:`mk-band-track`,viewBox:`0 0 1 12`,"aria-hidden":`true`});let t=S(e.seed+7,80,6),n=[];for(let e=0;e<80;e+=4){let r=t[e];r<2?n.push(o(`rect`,{x:e,y:`2`,width:`3.4`,height:`8`,rx:`0.6`,fill:P})):r<3&&n.push(o(`rect`,{x:e,y:`3`,width:`2.6`,height:`6`,fill:F}))}return o(`svg`,{class:`mk-band-track`,viewBox:`0 0 80 12`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:n})}function T(e){let{length:t}=e.chain,n=e.chain.start??1,r=t>1500?500:t>600?200:t>250?100:50,i=[];for(let e=Math.ceil(n/r)*r;e<n+t-r/3;e+=r){let a=(e-n+1)/t*100;a<12||i.push(o(`span`,{class:`mk-band-tick`,"data-minor":e/r%2?``:void 0,style:`left: ${a}%;`,children:String(e)}))}return o(a,{children:i})}function E(e){let{chains:t}=e,n=e=>`--n: ${e.length};`,r=(r,i)=>o(`div`,{class:i&&e.wells?`mk-band-row mk-band-well`:`mk-band-row`,children:t.map((e,t)=>o(`div`,{style:n(e),children:r(e,t)}))}),i=t.reduce((e,t)=>e+t.length,0),c=e.rail===`zoomed`;return s(`div`,{class:`mk-band`,"data-join":e.join??`seamless`,style:`position: relative;`,children:[e.nav===`two`?s(a,{children:[r(e=>o(`div`,{class:`mk-band-cell`,children:o(`span`,{class:`mk-band-chain`,"data-today":``,children:e.name})})),r(e=>o(`div`,{class:`mk-band-cell`,children:o(T,{chain:e})}))]}):r(e=>s(`div`,{class:`mk-band-cell`,"data-tip":e.copies?`${e.name}: ${e.copies} identical copies, one row for them all`:e.name,children:[s(`span`,{class:`mk-band-chain`,children:[e.name,e.copies?s(`span`,{class:`mk-band-more`,children:[` ×`,e.copies]}):null]}),o(T,{chain:e})]})),o(`div`,{class:`mk-band-rail`,"data-faint":e.rail===`faint`?``:void 0,"data-hover":e.rail===`hover`?``:void 0,title:c?`Residues ${Math.round(i*.3)}–${Math.round(i*.55)}`:`Every residue: drag an end to zoom`,children:o(`span`,{class:`mk-band-thumb`,style:c?`left: 30%; width: 25%;`:`left: 5px; right: 5px;`})}),r((t,n)=>o(C,{chain:t,seed:n+1,hover:e.hover?.chain===n?e.hover.residue:void 0}),!0),r((e,t)=>o(w,{chain:e,seed:t+1}),!0),e.hover?.at===`cursor`?o(`span`,{class:`mk-band-label`,style:`left: ${D(t,e.hover)}%; top: calc(100% - 4px);`,children:e.hover.label}):null]})}function D(e,t){let n=e.reduce((e,t)=>e+t.length,0),r=e.slice(0,t.chain).reduce((e,t)=>e+t.length,0);return Math.min(60,(r+t.residue)/n*100)}function O(e){return s(x,{width:e.width??720,height:e.height??300,children:[o(E,{...e}),o(`div`,{class:`mk-band-split`,"data-hover":e.splitHover?``:void 0,title:`Drag to resize the band`}),o(`div`,{style:`flex: 1; display: grid; place-items: center; min-height: 0;`,children:o(b,{size:170})}),e.hover?.at===`corner`?o(`span`,{class:`mk-band-label`,style:`right: var(--msui-space-3); bottom: var(--msui-space-3);`,children:e.hover.label}):null]})}function k(){let e=new i({copies:n.Select(`one`,[[`one`,`One block per chain`],[`all`,`Every copy`]],{label:`Copies`}),shown:n.Select(`1`,Array.from({length:60},(e,t)=>[String(t+1),`Copy ${t+1} (1_555-${t+1})`]),{label:`Shown copy`}),letters:n.Boolean(!1,{label:`Letters`})});return o(v,{width:280,height:300,children:o(m,{title:`Scene`,view:()=>s(f,{children:[o(`div`,{class:`msui-list`,children:o(d,{icon:`sequence`,label:`Sequence`,description:`3 tracks · 1 block of 60 copies`})}),o(u,{form:e})]})})})}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{t(),l(),r(),p(),g(),c(),A={title:`Viewer/Design/Mocks/Sequence band`,parameters:{layout:`fullscreen`}},j=`
struct-mocks-root .mk-band { display: grid; gap: var(--msui-space-1); padding: var(--msui-space-2) var(--msui-space-3) var(--msui-space-1); min-width: 0; }
struct-mocks-root .mk-band[data-join="border"] { box-shadow: inset 0 -2px 0 var(--msui-focus); }
struct-mocks-root .mk-band-row { display: flex; gap: 3px; min-width: 0; }
struct-mocks-root .mk-band-row > * { flex: var(--n) 1 0; min-width: 2px; }
struct-mocks-root .mk-band-well { padding: 3px; border-radius: var(--msui-radius-md); background: color-mix(in oklab, var(--msui-text), transparent 92%); }
struct-mocks-root .mk-band-cell { position: relative; height: var(--msui-leading-xs); container-type: inline-size; overflow: hidden; font-size: var(--msui-text-xs); line-height: var(--msui-leading-xs); }
struct-mocks-root .mk-band-chain { position: absolute; inset-inline-start: 0; font-weight: var(--msui-weight-strong); white-space: nowrap; }
struct-mocks-root .mk-band-more { color: var(--msui-text-muted); font-weight: var(--msui-weight-regular); }
struct-mocks-root .mk-band-tick { position: absolute; transform: translateX(-50%); color: var(--msui-text-subtle); font-family: var(--msui-font-mono); white-space: nowrap; }
@container (width < 18px) { struct-mocks-root .mk-band-chain:not([data-today]) { display: none; } }
@container (width < 72px) { struct-mocks-root .mk-band-more { display: none; } }
@container (width < 140px) { struct-mocks-root .mk-band-tick { display: none; } }
@container (width < 280px) { struct-mocks-root .mk-band-tick[data-minor] { display: none; } }
struct-mocks-root .mk-band-rail { position: relative; height: 10px; }
struct-mocks-root .mk-band-rail::before { content: ""; position: absolute; inset-inline: 0; top: 4px; height: 2px; border-radius: 1px; background: var(--msui-line-strong); }
struct-mocks-root .mk-band-rail[data-faint]::before { background: var(--msui-line); height: 1px; }
struct-mocks-root .mk-band-thumb { position: absolute; top: 3px; height: 4px; border-radius: 2px; background: var(--msui-text-subtle); }
struct-mocks-root .mk-band-thumb::before, struct-mocks-root .mk-band-thumb::after { content: ""; position: absolute; top: -3px; width: 10px; height: 10px; border-radius: 50%; background: var(--msui-surface-raised); box-shadow: inset 0 0 0 2px var(--msui-text-subtle); }
struct-mocks-root .mk-band-thumb::before { left: -5px; }
struct-mocks-root .mk-band-thumb::after { right: -5px; }
struct-mocks-root .mk-band-rail[data-hover] .mk-band-thumb { background: var(--msui-text-muted); }
struct-mocks-root .mk-band-rail[data-faint] .mk-band-thumb { display: none; }
struct-mocks-root .mk-band-track { display: block; width: 100%; height: 12px; }
struct-mocks-root .mk-band-split { flex: none; height: 6px; cursor: row-resize; }
struct-mocks-root .mk-band-split[data-hover] { background: linear-gradient(var(--msui-line-strong), var(--msui-line-strong)) center / 32px 2px no-repeat; }
struct-mocks-root .mk-band-label { position: absolute; z-index: 1; padding: 0 var(--msui-space-2); border-radius: var(--msui-radius-md); background: var(--msui-surface-raised); box-shadow: var(--msui-shadow-float); font-size: var(--msui-text-xs); line-height: var(--msui-leading-sm); white-space: nowrap; }
`,M=[`#8dd3c7`,`#ffffb3`,`#bebada`,`#fb8072`,`#80b1d3`,`#fdb462`,`#b3de69`,`#fccde5`,`#d9d9d9`,`#bc80bd`,`#ccebc5`,`#ffed6f`,`#a6cee3`,`#1f78b4`,`#b2df8a`,`#33a02c`,`#fb9a99`,`#e31a1c`,`#cab2d6`,`#6a3d9a`],N=[`#e6ab02`,`#a6761d`,`#66a61e`,`#7570b3`],P=`#e7298a`,F=`#ffc800`,I=[{name:`A`,length:486,start:27}],L=[{name:`0`,length:2922,rna:!0},{name:`9`,length:122,rna:!0},...`ABCDEFGHIJKLMNOPQRSTUVXYZ`.split(``).map((e,t)=>({name:e,length:60+S(t+3,1,280)[0]})),{name:`AA`,length:92},{name:`CA`,length:75}],R=[`the band joins the canvas seamlessly: the canvas’s ink, no border, no active-panel line, no panel surface; the split stays draggable.`,`navigation in one row: each chain’s name at its block’s start on the ruler’s line, the residue numbers clear of it; where a block is narrow its numbers go first, then its name (by Seq*’s stride; the name in the tooltip).`,`the rail is always shown: the window’s segment and its two knobs at every zoom, the fit too; hovering it grows and lights it, dragging an end zooms.`,`the tracks sit in wells (Seq*’s): a quiet rounded background per track, the canvas’s color under the text at 8 %.`,`hovering a residue outlines it and shows the canvas’s hover label (residue, number, chain, entry), at the canvas’s bottom end or beside the pointer (kept in the stage, under the band), per the hover label’s setting.`,`the band scrolls only past its height; a plain vertical wheel over it is the page’s otherwise (Text scrolls its lines inside about the tracks’ height: one scrollbar).`],z=[],B={name:`Band, one chain`,render:()=>_(()=>s(a,{children:[o(`style`,{children:j}),o(y,{decides:R,questions:z,children:()=>s(a,{children:[o(h,{label:`Built: seamless, one-row navigation, rail shown, wells`,children:o(O,{chains:I,wells:!0})}),o(h,{label:`Built: a residue hovered, the label over the cursor; the split’s grip on hover`,children:o(O,{chains:I,wells:!0,rail:`hover`,splitHover:!0,hover:{chain:0,residue:263,label:`SER 290 | A · 1TQN`,at:`cursor`}})}),o(h,{label:`Built: zoomed, the label at the canvas’s corner`,children:o(O,{chains:I,wells:!0,rail:`zoomed`,hover:{chain:0,residue:180,label:`PHE 207 | A · 1TQN`,at:`corner`}})}),o(h,{label:`Today (for compare): the border, the faint rail, no wells`,children:o(O,{chains:I,join:`border`,nav:`two`,rail:`faint`})})]})})]}))},V={name:`Band, many chains`,render:()=>_(()=>s(a,{children:[o(`style`,{children:j}),o(y,{decides:R,questions:z,children:()=>s(a,{children:[o(h,{label:`Built: 29 chains, names and numbers in one row`,children:o(O,{chains:L,wells:!0})}),o(h,{label:`Built: narrow (names only where they fit)`,children:o(O,{chains:L,wells:!0,width:340})}),o(h,{label:`Today (for compare): two rows`,children:o(O,{chains:L,join:`border`,nav:`two`,rail:`faint`})})]})})]}))},H=Array.from({length:60},()=>({name:`A`,length:245})),U=[{name:`A`,length:245,copies:60}],W=[`identical copies of a chain (one entity, ten units or more) are one block: its name, “×60” after it, one ruler; its hover and selection mark every copy.`,`hover and selection in the band act on the shown copy only (a residue and a secondary element alike): one instance lit on the canvas, never sixty.`,`which copy is shown, or every copy as its own block, set in the Sequence node’s inspector (Copies): not built yet, the first copy shown.`,`chains that differ stay blocks of their own; a structure without copies (fewer than ten) looks as before.`],G=[],K={name:`Large assembly`,render:()=>_(()=>s(a,{children:[o(`style`,{children:j}),o(y,{decides:W,questions:G,children:()=>s(a,{children:[o(h,{label:`Built: 60 copies of A as one block, a residue hovered on every copy`,children:o(O,{chains:U,wells:!0,hover:{chain:0,residue:120,label:`LYS 120 | A ×60 · 1RB8`,at:`cursor`}})}),o(h,{label:`Proposed, not built yet: the copies in the Sequence node’s inspector`,children:o(k,{})}),o(h,{label:`Today (for compare): sixty As`,children:o(O,{chains:H,join:`border`,nav:`two`,rail:`faint`})})]})})]}))},q=[`Band1TQN`,`BandManyChains`,`LargeAssembly`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Band, one chain',
  render: () => mocks(() => <>
        <style>{bandStyles}</style>
        <MockPage decides={bandDecides} questions={bandQuestions}>
          {() => <>
              <Place label="Built: seamless, one-row navigation, rail shown, wells">
                <BandStage chains={oneChain} wells />
              </Place>
              <Place label="Built: a residue hovered, the label over the cursor; the split’s grip on hover">
                <BandStage chains={oneChain} wells rail="hover" splitHover hover={{
            chain: 0,
            residue: 263,
            label: 'SER 290 | A · 1TQN',
            at: 'cursor'
          }} />
              </Place>
              <Place label="Built: zoomed, the label at the canvas’s corner">
                <BandStage chains={oneChain} wells rail="zoomed" hover={{
            chain: 0,
            residue: 180,
            label: 'PHE 207 | A · 1TQN',
            at: 'corner'
          }} />
              </Place>
              <Place label="Today (for compare): the border, the faint rail, no wells">
                <BandStage chains={oneChain} join="border" nav="two" rail="faint" />
              </Place>
            </>}
        </MockPage>
      </>)
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Band, many chains',
  render: () => mocks(() => <>
        <style>{bandStyles}</style>
        <MockPage decides={bandDecides} questions={bandQuestions}>
          {() => <>
              <Place label="Built: 29 chains, names and numbers in one row">
                <BandStage chains={manyChains} wells />
              </Place>
              <Place label="Built: narrow (names only where they fit)">
                <BandStage chains={manyChains} wells width={340} />
              </Place>
              <Place label="Today (for compare): two rows">
                <BandStage chains={manyChains} join="border" nav="two" rail="faint" />
              </Place>
            </>}
        </MockPage>
      </>)
}`,...V.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Large assembly',
  render: () => mocks(() => <>
        <style>{bandStyles}</style>
        <MockPage decides={assemblyDecides} questions={assemblyQuestions}>
          {() => <>
              <Place label="Built: 60 copies of A as one block, a residue hovered on every copy">
                <BandStage chains={oneOfSixty} wells hover={{
            chain: 0,
            residue: 120,
            label: 'LYS 120 | A ×60 · 1RB8',
            at: 'cursor'
          }} />
              </Place>
              <Place label="Proposed, not built yet: the copies in the Sequence node’s inspector">
                <SequenceInspector />
              </Place>
              <Place label="Today (for compare): sixty As">
                <BandStage chains={sixtyAs} join="border" nav="two" rail="faint" />
              </Place>
            </>}
        </MockPage>
      </>)
}`,...K.parameters?.docs?.source}}}})))()}J();export{B as Band1TQN,V as BandManyChains,K as LargeAssembly,q as __namedExportsOrder,A as default};