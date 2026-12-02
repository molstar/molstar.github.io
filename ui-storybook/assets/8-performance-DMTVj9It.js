import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{a as s,c}from"./live.stories-BQ915Xgp.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{title:`Docs/Performance and limits`}),`
`,(0,d.jsx)(t.h1,{id:`performance-and-limits`,children:`Performance and limits`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Cost follows pixels, not data.`}),` A frame costs about what the screen shows. A frame of a whole genome and a frame of a
300-residue protein cost about the same; only the level of detail differs. Layers read from multi-resolution data
(summary pyramids, interval indexes, tiles by region), and the data's size is paid once, when it is read.`]}),`
`,(0,d.jsx)(t.p,{children:`Ten million alignment rows, generated: only the rows in view are ever made, and a row not yet read is labeled by its
number until its tile arrives.`}),`
`,(0,d.jsx)(n,{of:s}),`
`,(0,d.jsx)(t.h2,{id:`at-what-sizes`,children:`At what sizes`}),`
`,(0,d.jsx)(t.p,{children:`The targets hold at these sizes, and the stories show them:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`a 35,000-residue protein, and 3 million nucleotides from a file;`}),`
`,(0,d.jsxs)(t.li,{children:[`a whole human genome, read by region
(`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-hi-c--over-the-genome`,children:`links over the genome`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--three-thousand-contigs`,children:`3,000 contigs`}),`);`]}),`
`,(0,d.jsxs)(t.li,{children:[`alignments of 10,000 × 300 (`,(0,d.jsx)(t.a,{href:`?path=/story/seq-examples-globins-rows--scale`,children:`10,000 rows`}),`) and ten million rows read
lazily (`,(0,d.jsx)(t.a,{href:`?path=/story/seq-examples-globins-rows--lazy`,children:`the view above`}),`);`]}),`
`,(0,d.jsxs)(t.li,{children:[`200 copies of one chain (`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-molecules--two-hundred-copies`,children:`Features › Molecules`}),`);`]}),`
`,(0,d.jsxs)(t.li,{children:[`100 tracks in one view (no story shows 100 yet;
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-layouts--tracks-past-the-cap`,children:`a section taller than its box`}),`, a ruler, a lanes band and 30
genes, scrolls within its cap);`]}),`
`,(0,d.jsx)(t.li,{children:`a 4,000 × 4,000 grid.`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`what-is-held-and-how`,children:`What is held, and how`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Drawing and hover allocate nothing`}),` once warm: pan, zoom and hover make no garbage, and a layout allocates a
bounded amount per frame. Checked by the allocation tests at checkpoints.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Scaling is tested as ratios`}),`, which hold on any machine: more data must not make a frame proportionally slower.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Edits cost what they change.`}),` A patch is checked against the nodes it reached, not the whole spec. A 10-op patch on
the p53 spec, applied and diffed back, takes under 1 ms.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Headless is quick to start.`}),` `,(0,d.jsx)(t.code,{children:`seq-render`}),` goes from process start to a written file in under a second.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`A retired viewer releases everything`}),` it made.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`The time, memory and size targets, with how they are measured, are in
`,(0,d.jsx)(t.a,{href:`?path=/docs/seq-design-performance--docs`,children:`Design › Performance`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`limits`,children:`Limits`}),`
`,(0,d.jsx)(t.p,{children:`Input is bounded before work starts: a spec or a file may come from a URL, a link or an agent. Each limit is a setting
with a default, and going past one gives an issue, never a hang or a throw.`}),`
`,(0,d.jsxs)(t.table,{children:[(0,d.jsx)(t.thead,{children:(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.th,{children:`What`}),(0,d.jsx)(t.th,{children:`Default`}),(0,d.jsx)(t.th,{children:`Past it`})]})}),(0,d.jsxs)(t.tbody,{children:[(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`a spec`}),(0,d.jsx)(t.td,{children:`64 MB, 256 levels deep, 64 nested query forms`}),(0,d.jsxs)(t.td,{children:[`refused with `,(0,d.jsx)(t.code,{children:`seq.lang.bound.*`})]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`one source's parse`}),(0,d.jsx)(t.td,{children:`1,000,000 rows, 64 MB`}),(0,d.jsx)(t.td,{children:`not read, with an issue at the source`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`a structure description`}),(0,d.jsx)(t.td,{children:`1,000,000 positions an entity, 10,000 units`}),(0,d.jsx)(t.td,{children:`the rest left out, said once`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`the store's cache`}),(0,d.jsx)(t.td,{children:`64 MB; 6 requests in flight`}),(0,d.jsx)(t.td,{children:`least recently used tiles go, never in view`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`one tile's answer`}),(0,d.jsx)(t.td,{children:`16 MB`}),(0,d.jsx)(t.td,{children:`"too large": a coarser level is asked`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`one layer's tiles`}),(0,d.jsx)(t.td,{children:`1,024 tiles and 16 MiB a view`}),(0,d.jsx)(t.td,{children:`a coarser level, or "zoom in"`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`a file read by a viewer`}),(0,d.jsx)(t.td,{children:`256 MB and 30 s (the browser policy)`}),(0,d.jsx)(t.td,{children:`refused, with an issue at the source`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`issues`}),(0,d.jsx)(t.td,{children:`the first 10 places of a code, 100 a node`}),(0,d.jsx)(t.td,{children:`the rest counted in one warning`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`accessible names`}),(0,d.jsx)(t.td,{children:`200 items a track, 2,000 a figure`}),(0,d.jsx)(t.td,{children:`"n more not named"`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`the hover card`}),(0,d.jsx)(t.td,{children:`8 item rows`}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`+k more`}),`; the live region says them all`]})]})]})]}),`
`,(0,d.jsx)(t.h2,{id:`bundle-size`,children:`Bundle size`}),`
`,(0,d.jsx)(t.p,{children:`What a host bundles is what its composition lists: the format runtimes are opt in, and an extension that is not composed
costs nothing. Reading a spec (decode, check, resolve) is about a quarter of a megabyte minified, headless rendering to
SVG about a megabyte, and the default viewer about one and a half. A format runtime such as bigWig is under 30 kB, and
the genome ring under 40 kB. The bounds are checked at each checkpoint.`}),`
`,(0,d.jsx)(t.h2,{id:`where-next`,children:`Where next`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Back to the `,(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-introduction--docs`,children:`Introduction`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`For contributors: `,(0,d.jsx)(t.a,{href:`?path=/docs/seq-design-performance--docs`,children:`Design › Performance`}),`.`]}),`
`]})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=i(),o(),t(),c()})))()}f();export{u as default};