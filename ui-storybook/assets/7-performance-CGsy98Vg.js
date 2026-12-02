import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";import{n as o,t as s}from"./docs-style-B5CFOAPF.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Viewer/Docs/Performance`}),`
`,(0,u.jsx)(`style`,{children:s}),`
`,(0,u.jsx)(t.h1,{id:`performance`,children:`Performance`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.strong,{children:`What you do not use, you do not load; what you do costs what it changes.`}),` Struct* holds itself to budgets: on the
bundle (what a page carries at start), on time (startup, a step, a query on a million atoms), on memory (the heap after
startup, the history's checkpoints) and on allocation (the hover path). Each budget is checked by a test, a measurement
script or a build step. Most run in a test lane (quick, medium or heavy); the hover's allocation is measured by hand at
checkpoints, not in CI.`]}),`
`,(0,u.jsx)(t.h2,{id:`the-budgets`,children:`The budgets`}),`
`,(0,u.jsx)(t.p,{children:`The plugin's, as its spec lists them (measured in Node on an Apple M4, as of the spec's last measurement):`}),`
`,(0,u.jsx)(`div`,{className:`docs-scroll`,children:(0,u.jsxs)(t.table,{children:[(0,u.jsx)(t.thead,{children:(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.th,{children:`What`}),(0,u.jsx)(t.th,{children:`Budget`})]})}),(0,u.jsxs)(t.tbody,{children:[(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`startup, a cold process with the default spec`}),(0,u.jsx)(t.td,{children:`≤ 1.5× the bare engine's, and ≤ 400 ms`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`heap after startup`}),(0,u.jsx)(t.td,{children:`≤ the bare engine's + 15 MB`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`the plugin over the engine, gzipped`}),(0,u.jsx)(t.td,{children:`≤ +175 kB the minimal spec, ≤ +350 kB the default`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`a checkpoint at 10,000 cells`}),(0,u.jsx)(t.td,{children:`≤ 50 ms taken; a full history's checkpoints ≤ 20 MB retained`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`each built-in keyword on 1,000,000 atoms, once compiled`}),(0,u.jsx)(t.td,{children:`a frame (16 ms) for most; ≤ 300 ms the slowest; 0.5 ms again`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`toggling a residue with 1,000,000 atoms selected`}),(0,u.jsx)(t.td,{children:`≤ 2 ms`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`save, open, translate a v5 session of 2,000 cells`}),(0,u.jsx)(t.td,{children:`≤ 2 s each`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`a preset's facts of a 1,000,000-atom structure`}),(0,u.jsx)(t.td,{children:`≤ 250 ms (off the frame); the catalog's builds ≤ 16 ms`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`the hover path, the plugin's part`}),(0,u.jsx)(t.td,{children:`about 32 B a move with no listener; plus its one event with one`})]})]})]})}),`
`,(0,u.jsxs)(t.p,{children:[`The app's start (its entry and every chunk it imports statically) has a budget in bytes in its `,(0,u.jsx)(t.code,{children:`budgets.json`}),` (one key
per output file): a production build over it fails. The scene follows the engine per changed cell, so one change at
10,000 cells derives in under a millisecond.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Performance`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Scene`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`how-they-are-measured`,children:`How they are measured`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Sizes`}),`: `,(0,u.jsx)(t.code,{children:`node packages/struct/_measure/sizes.mjs`}),` bundles the bare engine and the plugin (minimal and default) for
the browser, minified, split, production, and measures what loads before any dynamic import, gzipped, with the largest
contributors by folder. `,(0,u.jsx)(t.code,{children:`@molstar/ui`}),` has the same for its own parts.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Time, by lane.`}),` A test slow by nature is split: its full size runs in the `,(0,u.jsx)(t.strong,{children:`heavy`}),` lane (nightly, and on a PR that
asks for it), with its wall-clock bound; a smaller representative runs in the `,(0,u.jsx)(t.strong,{children:`quick`}),` lane on every push, without
the bound, so the edit loop stays in seconds. A bound is the best of three runs, and scaling is tested as a ratio
(more data must not make a step proportionally slower), which holds on any machine. Startup and heap are fresh
processes of a production bundle.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Allocation`}),`: the hover path is checked by the allocation tier (`,(0,u.jsx)(t.code,{children:`*.quick.ts`}),`, `,(0,u.jsx)(t.code,{children:`test:perf`}),`), run by hand at
checkpoints on the shared test harness: what a move writes, in bytes.`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Performance`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Testing`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`what-is-lazy`,children:`What is lazy`}),`
`,(0,u.jsx)(t.p,{children:`The start carries the plugin's definitions, the viewer's frame and the stubs. The rest loads when it is first needed:`}),`
`,(0,u.jsx)(`div`,{className:`docs-scroll`,children:(0,u.jsxs)(t.table,{children:[(0,u.jsx)(t.thead,{children:(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.th,{children:`Loads at`}),(0,u.jsx)(t.th,{children:`What`})]})}),(0,u.jsxs)(t.tbody,{children:[(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`a lazy extension's first use`}),(0,u.jsx)(t.td,{children:`its whole plugin part and its viewer part's views (most of the app's sixteen extensions)`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`a panel's first open`}),(0,u.jsx)(t.td,{children:`Selection, Snapshots, Animation, Export, Settings, History, Help, the state tree, the Story`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`the command menu's first open`}),(0,u.jsx)(t.td,{children:`its view (the model is in the start, so a key opens it at once)`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`the first stage pane`}),(0,u.jsx)(t.td,{children:`the panes' chrome (the title bar, the strip of names)`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`the first volume, particle list`}),(0,u.jsx)(t.td,{children:`Scene's rows for them, and their engine parts`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`the first save or open`}),(0,u.jsx)(t.td,{children:`the session's language, codecs and archive`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`the first image`}),(0,u.jsx)(t.td,{children:`the export's rendering and encoders`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`the first use of a theme`}),(0,u.jsx)(t.td,{children:`the theme (residue name, sequence, secondary structure, uncertainty: listed before, by name)`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`the first step that needs words`}),(0,u.jsx)(t.td,{children:`the step labels' words module`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsxs)(t.td,{children:[`the first `,(0,u.jsx)(t.code,{children:`mount`}),` or lazy part`]}),(0,u.jsx)(t.td,{children:`the extension host itself (a composition without extensions carries only its stub check)`})]})]})]})}),`
`,(0,u.jsx)(t.p,{children:`A chunk that fails to load leaves one line in its place saying so (with Retry, or "reload" when a newer version was
deployed), never an empty panel.`}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Extensions`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Commands › Lazy`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Session`}),`; the
viewer's panels, each in its own section: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Selection`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Snapshots`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Animation`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Export`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Settings`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › History and Log`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Help`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › State tree`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Story`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Command menu`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Layout`}),` (the panes'
chrome), `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Volume`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Particles`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`at-size`,children:`At size`}),`
`,(0,u.jsxs)(t.p,{children:[`The viewer keeps its views virtual where data grows: a structure of 1,000 chains in the band's list
(`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-sequence--big-structure`,children:`Sequence › 1,000 chains`}),`), 2,000 cells in the state tree
(`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-statetree--long-tree`,children:`State tree › A long tree`}),`), 36 chains as one band
(`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-sequence--many-chains`,children:`Sequence › Many chains`}),`). A long task shows its progress and its
Cancel in the status line (`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-viewer--long-download`,children:`Viewer › Long download`}),`,
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-history--running-task`,children:`History › A running task`}),`).`]}),`
`,(0,u.jsx)(t.h2,{id:`limits`,children:`Limits`}),`
`,(0,u.jsxs)(t.p,{children:[`Input is bounded before work starts, because a file, a URL or a session may come from anyone: a session 256 MB decoded,
2,000,000 nodes, 10,000 snapshots; archives 1,000 entries and 256 MB together; a URL's read by its origin's policy (1 GB
for a person's). Past a bound the read is refused before anything is allocated, with `,(0,u.jsx)(t.code,{children:`struct.security.bound-exceeded`}),`
naming the bound and the size: never a hang, never a crash.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Security › Bounds`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`where-next`,children:`Where next`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[`Back to the `,(0,u.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-introduction--docs`,children:`Introduction`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[`How the bundle is kept small by composition: `,(0,u.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-principles--docs`,children:`Principles`}),`.`]}),`
`]})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),a(),t(),o()})))()}d();export{l as default};