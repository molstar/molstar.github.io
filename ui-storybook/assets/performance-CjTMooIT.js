import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Performance`}),`
`,(0,c.jsx)(t.h1,{id:`performance`,children:`Performance`}),`
`,(0,c.jsx)(t.p,{children:`Targets for time, memory and size, set before the code so the design is held to them. The numbers are measured on the
first end-to-end slice and then confirmed; each confirmed target gets a test that holds it.`}),`
`,(0,c.jsx)(t.h2,{id:`cost-follows-pixels`,children:`Cost follows pixels`}),`
`,(0,c.jsx)(t.p,{children:`What is rendered depends on the pixels on screen, not on the amount of data. A frame of a 3-billion-base genome and a
frame of a 300-residue protein cost the same; only the level of detail differs.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`A frame draws at most one primitive per device column per lane, or one per cell once letters fit, and never one per
data item when items are thinner than a pixel.`}),`
`,(0,c.jsxs)(t.li,{children:[`Each layer reads from a multi-resolution structure, so a region at a resolution costs about log n plus what is shown:`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`summary pyramids for values;`}),`
`,(0,c.jsx)(t.li,{children:`interval indexes and count pyramids for ranges and variants;`}),`
`,(0,c.jsx)(t.li,{children:`virtualized rows and pyramided column summaries for alignments;`}),`
`,(0,c.jsx)(t.li,{children:`2D pyramids for grids and dot plots;`}),`
`,(0,c.jsx)(t.li,{children:`binary search over runs for maps.`}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.li,{children:`A drag's work is bounded by the screen, not by what it selects: the selection is written at most once a frame and
resolved on release, nothing is hovered while it runs, and what derives from it costs what is shown. Holding the
pointer still costs nothing.`}),`
`,(0,c.jsx)(t.li,{children:`Data size costs only once, when summaries are built at load. Sources read by region don't cost it at all, and bigWig
brings its own zoom levels.`}),`
`,(0,c.jsx)(t.li,{children:`Tests check that ten times the data costs at most 1.2 times the frame time, and that twice the pixels cost at most
twice the time.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`how-they-are-measured`,children:`How they are measured`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Reference machine`}),`: a mid-range 2024 laptop, Chrome at DPR 2, 1440 × 900. Headless numbers use Node 22.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Scaling`}),` is stated as ratios, which hold on any machine: four times the data costs at most four times as much.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Hot loops`}),` are checked for allocation, and retired viewers for heap growth.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`In a browser`}),`, a frame counts the work queued after the draw (microtasks drained), and a drag is measured with
pointer capture working; a story's SVG twin exports after the frame, never inside an edit.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limits`}),` below are settings, with these values as defaults.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`time`,children:`Time`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`What`}),(0,c.jsx)(t.th,{children:`Target`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Hover: hit-test, linked sections, overlay`}),(0,c.jsx)(t.td,{children:`under 2 ms; the frame under 8 ms`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Pan and zoom frame`}),(0,c.jsx)(t.td,{children:`under 8 ms; never over 16 ms`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`First zoom into new letters`}),(0,c.jsx)(t.td,{children:`under 8 ms a frame`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Selection drag, keyboard cursor step`}),(0,c.jsx)(t.td,{children:`under 4 ms a step`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`A drag-select's frame, every drag kind`}),(0,c.jsx)(t.td,{children:`under 4 ms`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Validate and resolve a 1,000-node spec`}),(0,c.jsx)(t.td,{children:`under 20 ms`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`First paint of a dataset view`}),(0,c.jsx)(t.td,{children:`under 100 ms once the data is in memory`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`An edit (patch, resolve, redraw), or its undo`}),(0,c.jsx)(t.td,{children:`under 16 ms to drawn, its microtasks in`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Open a 10,000 × 300 alignment`}),(0,c.jsx)(t.td,{children:`under 300 ms`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Open a 3M-nucleotide sequence from a file`}),(0,c.jsx)(t.td,{children:`under 1 s`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`A region from a source, decoded to drawn`}),(0,c.jsx)(t.td,{children:`the next frame`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`bigWig region at the right zoom level, local file`}),(0,c.jsx)(t.td,{children:`under 50 ms`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Export a view to SVG`}),(0,c.jsx)(t.td,{children:`under 200 ms`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Render CLI, cold start`}),(0,c.jsx)(t.td,{children:`under 1 s`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Decode MessagePack`}),(0,c.jsx)(t.td,{children:`at least 200 MB/s`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsxs)(t.td,{children:[`A story's frame: `,(0,c.jsx)(t.code,{children:`sample`}),` of a 300-channel plan`]}),(0,c.jsx)(t.td,{children:`under 0.05 ms`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`memory`,children:`Memory`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`What`}),(0,c.jsx)(t.th,{children:`Target`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Draw and hover loops`}),(0,c.jsx)(t.td,{children:`0 bytes allocated per frame`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`A drag held still`}),(0,c.jsx)(t.td,{children:`0 bytes allocated per frame`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsxs)(t.td,{children:[`A story's `,(0,c.jsx)(t.code,{children:`sample`})]}),(0,c.jsx)(t.td,{children:`0 bytes allocated per frame`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Resolved inline data`}),(0,c.jsx)(t.td,{children:`at most 2× its MessagePack size`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Maps`}),(0,c.jsx)(t.td,{children:`never expanded past the region asked`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`10M lazy alignment rows`}),(0,c.jsx)(t.td,{children:`only the rows in view and the rows bound to maps are held`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Source cache`}),(0,c.jsx)(t.td,{children:`64 MB by default; what is in view is never evicted`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Glyph atlas`}),(0,c.jsx)(t.td,{children:`16 MB of pages by default`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`A grid or matrix block`}),(0,c.jsx)(t.td,{children:`at most 64 MB`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`A retired viewer`}),(0,c.jsx)(t.td,{children:`releases everything`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`size`,children:`Size`}),`
`,(0,c.jsxs)(t.p,{children:[`Bounds, checked at every gate (`,(0,c.jsx)(t.code,{children:`packages/seq/_measure/sizes.mjs`}),`): the third slice's sizes with about 10 % room, raised
since with the tooltips and card providers (the soft-size rule). The default composition holds every built-in layer and
layout; a smaller host composes the minimal viewer.`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`What`}),(0,c.jsx)(t.th,{children:`Target (minified)`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Reading a spec (decode, validate, resolve)`}),(0,c.jsx)(t.td,{children:`under 268 kB`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Headless rendering to SVG`}),(0,c.jsx)(t.td,{children:`under 1,000 kB`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`The viewer, default configuration`}),(0,c.jsx)(t.td,{children:`under 1,592 kB`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`The viewer, minimal`}),(0,c.jsx)(t.td,{children:`under 1,124 kB`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`A format runtime such as bigWig`}),(0,c.jsx)(t.td,{children:`under 30 kB`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`at-what-scale`,children:`At what scale`}),`
`,(0,c.jsx)(t.p,{children:`Every target holds at these sizes:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`a 35,000-residue sequence, and 3M nucleotides from a file;`}),`
`,(0,c.jsx)(t.li,{children:`a whole human genome, read by region;`}),`
`,(0,c.jsx)(t.li,{children:`alignments of 10,000 × 300 and 1,000 × 2,000, and 10M lazy rows;`}),`
`,(0,c.jsx)(t.li,{children:`200 copies of one chain;`}),`
`,(0,c.jsx)(t.li,{children:`100 tracks in one view;`}),`
`,(0,c.jsx)(t.li,{children:`a 4,000 × 4,000 grid.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};