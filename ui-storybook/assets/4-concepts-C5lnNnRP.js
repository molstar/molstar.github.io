import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{n as s,t as c}from"./docs-style-B5CFOAPF.js";import{a as l,t as u}from"./live.stories-Dzj8lZwG.js";function d(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(r,{title:`Viewer/Docs/Concepts`}),`
`,(0,p.jsx)(`style`,{children:c}),`
`,(0,p.jsx)(t.h1,{id:`concepts`,children:`Concepts`}),`
`,(0,p.jsx)(t.p,{children:`The ideas the rest of Struct* is built from. They are the plugin's, so they hold for the default viewer, for a host's
own UI and for an agent alike.`}),`
`,(0,p.jsx)(t.h2,{id:`the-plugin-and-its-features`,children:`The plugin and its features`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`createStructPlugin(spec, ports)`}),` makes one object, `,(0,p.jsx)(t.code,{children:`StructPlugin`}),`. Its spec is plain data:`]}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Features`}),`, in order, `,(0,p.jsx)(t.code,{children:`core`}),` first. A feature brings models (state you can read and watch), commands (what changes
it), behaviors (what it does on its own) and settings. `,(0,p.jsx)(t.code,{children:`DefaultStructPluginSpec()`}),` lists every built-in feature (the
scene, selection, focus, the look, snapshots, the sequence band, volumes, measurements, …);
`,(0,p.jsx)(t.code,{children:`MinimalStructPluginSpec()`}),` only what loading and drawing a structure needs.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Extensions`}),`: features from other packages, eager or lazy
(`,(0,p.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-extending--docs`,children:`Extending`}),`).`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Config`}),`, a patch over the defaults, and `,(0,p.jsx)(t.strong,{children:`overrides`}),` by id: take a feature, a command or a behavior out, or change
its title, key or params.`]}),`
`]}),`
`,(0,p.jsxs)(t.p,{children:[`The `,(0,p.jsx)(t.strong,{children:`ports`}),` are how the plugin meets the world: the assets (every read goes through them and the read policy), the
clock, storage, the canvas host, media. A browser host passes the page's; a test passes fixture files and a manual
clock. The plugin itself has no DOM: `,(0,p.jsx)(t.code,{children:`plugin.models`}),` are reactive states, `,(0,p.jsx)(t.code,{children:`plugin.commands`}),` the command manager,
`,(0,p.jsx)(t.code,{children:`plugin.api`}),` a typed function per command (`,(0,p.jsx)(t.code,{children:`plugin.api.data.loadUrl(...)`}),` runs `,(0,p.jsx)(t.code,{children:`data.load-url`}),`), `,(0,p.jsx)(t.code,{children:`plugin.events`}),` what
happened.`]}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-ts`,children:`import { createStructPlugin } from '@molstar/struct-plugin';
import { DefaultStructPluginSpec } from '@molstar/struct-plugin/default';

// the ports: the defaults here; a page passes the DOM's (\`domPorts()\`), a test fixture files and a manual clock
const plugin = await createStructPlugin(DefaultStructPluginSpec());
await plugin.api.data.loadUrl({ url: 'https://files.rcsb.org/download/1cbs.cif' });
plugin.models.scene.roots.subscribe((roots) => console.log(roots.map((r) => r.label)));
`})}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Composition › Built-in features`}),`,
`,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Lifecycle`}),`, `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Ports`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`commands-and-their-results`,children:`Commands and their results`}),`
`,(0,p.jsxs)(t.p,{children:[`A command is one definition: an id (`,(0,p.jsx)(t.code,{children:`<area>.<verb>`}),`, `,(0,p.jsx)(t.code,{children:`representation.color-by`}),`), a title, params (checked before it
runs), and what it may change, its `,(0,p.jsx)(t.strong,{children:`effect`}),`:`]}),`
`,(0,p.jsx)(`div`,{className:`docs-scroll`,children:(0,p.jsxs)(t.table,{children:[(0,p.jsx)(t.thead,{children:(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.th,{children:`Effect`}),(0,p.jsx)(t.th,{children:`What it may change`}),(0,p.jsx)(t.th,{children:`Undo`})]})}),(0,p.jsxs)(t.tbody,{children:[(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`commit`})}),(0,p.jsx)(t.td,{children:`the document: what is loaded, its look`}),(0,p.jsx)(t.td,{children:`one step`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`view`})}),(0,p.jsx)(t.td,{children:`how you look at it: the camera, the selection, an open panel`}),(0,p.jsx)(t.td,{children:`none`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`transient`})}),(0,p.jsx)(t.td,{children:`a preview or a drag in progress`}),(0,p.jsx)(t.td,{children:`none`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`read`})}),(0,p.jsx)(t.td,{children:`nothing: it answers a question`}),(0,p.jsx)(t.td,{children:`none`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`output`})}),(0,p.jsx)(t.td,{children:`nothing in the scene: an image, a file, a video`}),(0,p.jsx)(t.td,{children:`none`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`history`})}),(0,p.jsxs)(t.td,{children:[`the position in History (`,(0,p.jsx)(t.code,{children:`history.undo`}),`, `,(0,p.jsx)(t.code,{children:`.redo`}),`, `,(0,p.jsx)(t.code,{children:`.go`}),`)`]}),(0,p.jsx)(t.td,{children:`is undo`})]})]})]})}),`
`,(0,p.jsxs)(t.p,{children:[`A command also says whether a link may run it (`,(0,p.jsx)(t.code,{children:`safe`}),`), what it needs (`,(0,p.jsx)(t.code,{children:`needs: ['loaded-structure']`}),`: greyed with
"Nothing is loaded." until something is), and whether it can be cancelled. A run never throws: it returns an outcome,
`,(0,p.jsx)(t.code,{children:`ok`}),` with one line for the person and data for a program, or a class (`,(0,p.jsx)(t.code,{children:`invalid`}),`, `,(0,p.jsx)(t.code,{children:`blocked`}),`, `,(0,p.jsx)(t.code,{children:`not-found`}),`, `,(0,p.jsx)(t.code,{children:`aborted`}),`,
`,(0,p.jsx)(t.code,{children:`failed`}),`) with a stable code (`,(0,p.jsx)(t.code,{children:`struct.theme.not-applicable`}),`) a host can branch on. Every run carries an `,(0,p.jsx)(t.strong,{children:`origin`}),`
(`,(0,p.jsx)(t.code,{children:`person`}),`, `,(0,p.jsx)(t.code,{children:`host`}),`, `,(0,p.jsx)(t.code,{children:`url`}),`, `,(0,p.jsx)(t.code,{children:`file`}),`, `,(0,p.jsx)(t.code,{children:`link`}),`, `,(0,p.jsx)(t.code,{children:`script`}),`; a script's reads are judged as a person's), which the read policy
judges and History shows.`]}),`
`,(0,p.jsxs)(t.p,{children:[`Targets are data too: `,(0,p.jsx)(t.code,{children:`'ligand'`}),`, `,(0,p.jsx)(t.code,{children:`'A 10-17'`}),`, `,(0,p.jsx)(t.code,{children:`'resn REA'`}),`, `,(0,p.jsx)(t.code,{children:`'vmd: resname REA'`}),`, `,(0,p.jsx)(t.code,{children:`'selection'`}),`, `,(0,p.jsx)(t.code,{children:`'@<node>'`}),`. One
reader turns text into a target, the same for the command menu, a script and a host.`]}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Commands`}),`,
`,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Commands › Results`}),`, `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Targets`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`transactions-and-the-history`,children:`Transactions and the history`}),`
`,(0,p.jsxs)(t.p,{children:[`A `,(0,p.jsx)(t.code,{children:`commit`}),` run is one step, taken in one engine transaction with a checkpoint: if it throws or is cancelled the
checkpoint is restored, so a failed command leaves nothing behind. A command that composes others runs them in a
`,(0,p.jsx)(t.strong,{children:`group`}),`, which is one step too. Runs with the same gesture (a slider's drag) `,(0,p.jsx)(t.strong,{children:`coalesce`}),` into one step. A run that
changes nothing is no step and says so.`]}),`
`,(0,p.jsx)(t.p,{children:`Undo is a command, refused with a reason when it cannot run (nothing to undo, too old to undo, a change made outside
commands). A checkpoint holds the engine's immutable tree, which shares structure with the trees after it, so keeping
many steps costs only what changed. Each step is labelled by what it did to what ("Color ligand red").`}),`
`,(0,p.jsx)(t.p,{children:`Three commands, then an undo, with History open on them: the colorings are steps, the third command is undone (muted,
with Redo to on hover), the load below them.`}),`
`,(0,p.jsx)(n,{of:u}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › History`}),`,
`,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › History › Checkpoint`}),`,
`,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › History › Step labels`}),`. The stories:
`,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-history--after-work`,children:`History › After work and an undo`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`the-scene-and-its-nodes`,children:`The scene and its nodes`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`plugin.models.scene`}),` is the scene as data, derived from the engine's state tree: roots (structures, volumes, particle
lists, measurements, shapes), each node's children and lazy groups (a structure's components, entities, other rows),
facts (counts, kinds) computed when read. A node's id is its engine cell's ref, stable across saves, opens and undo. A
node's kind decides how it reads; an extension registers kinds of its own.`]}),`
`,(0,p.jsxs)(t.p,{children:[`Cells that are plumbing (the data, the parse, the model) are hidden and looked through. Among them are `,(0,p.jsx)(t.strong,{children:`v5's properties
nodes`}),`: every load makes the model's and the structure's custom-properties nodes, as v5 did. A custom property (ANVIL's
membrane settings, SB NCBR's charges) is a param of that node, so setting it is an ordinary update that undo and a
session keep, and the State tree shows them as v5 does.`]}),`
`,(0,p.jsx)(t.p,{children:`Computed properties (secondary structure, symmetry, validation) attach on demand, with a status per structure and a
cancel.`}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Scene`}),`, `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Scene › Kinds`}),`,
`,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Loading`}),`, `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Properties`}),`. The stories:
`,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-scene--one-structure`,children:`Scene › One structure`}),`,
`,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-statetree--the-page`,children:`State tree › The page`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`selection-focus-and-hover`,children:`Selection, focus and hover`}),`
`,(0,p.jsx)(t.p,{children:`Three models, one each, shared by every surface:`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Selection`}),` is what you are about to act on. It is view state: never an undo step, never saved (a named selection is
the saved form). Set, add, remove, toggle, extend, invert, expand, around, at a granularity (residue by default);
clearing keeps the one before, so Restore brings it back. Anything can be selected: atoms, a volume's region, a
particle.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Focus`}),` is what you look at closely: the camera frames it and its surroundings are drawn. It has its own recent
history (`,(0,p.jsx)(t.code,{children:`focus.again`}),`).`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Hover`}),` lights the same atoms on every surface that shows them (the canvas, the band, a scene row), and the hover
label names it in the same words. Holding Shift shows what a Shift+click would add.`]}),`
`]}),`
`,(0,p.jsxs)(t.p,{children:[`What a click does depends on the mode: in `,(0,p.jsx)(t.strong,{children:`Interact`}),` a click focuses, in `,(0,p.jsx)(t.strong,{children:`Select`}),` a click toggles; Cmd/Ctrl+click
toggles and Shift+click extends in both. Marks (a pane's highlight of its own) are owned, so a pane clears only its own.`]}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Selection`}),`, `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Focus`}),`,
`,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Interaction`}),`. The stories:
`,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-selection--selected`,children:`Selection › Selected`}),`,
`,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-scene--focused`,children:`Scene › Focused`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`looks-and-themes`,children:`Looks and themes`}),`
`,(0,p.jsxs)(t.p,{children:[`A structure's look is its components (parts written as targets: polymer, ligand, water, a chain) and their
representations, each colored by a theme. A `,(0,p.jsx)(t.strong,{children:`preset`}),` is a pure function of a structure's facts that returns those
nodes, so it previews, diffs and is tested without an engine; `,(0,p.jsx)(t.code,{children:`auto`}),` picks one by the structure's size and colors a
predicted model by its confidence. `,(0,p.jsx)(t.strong,{children:`Themes`}),` come from one catalog; those not loaded yet are listed and load when first
used. `,(0,p.jsx)(t.strong,{children:`Style layers`}),` (a color, transparency, emissive, a wiggle over a part) sit on top in order, each one step. The
canvas has a look of its own (lighting, outline, background), part of the scene.`]}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Presets`}),`, `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Themes › Layers`}),`,
`,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Canvas › Look and device`}),`. The stories:
`,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-looks--preset`,children:`Looks › Preset`}),`,
`,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-looks--color-by`,children:`Looks › Color by`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`sessions`,children:`Sessions`}),`
`,(0,p.jsxs)(t.p,{children:[`A session is one tree in one language (`,(0,p.jsx)(t.code,{children:`molstar-session`}),`), in levels: the data, the scene and its look, the behaviors,
the sequences, named selections, the view (cameras, the current step), the snapshots and the assets. The committed
levels are what undo restores; the view, the snapshots and the assets are saved, never undone. A level of a feature this
composition lacks is kept and saved back unchanged. A v5 state is translated on open, with what could not be carried
said once. Saving and opening load their code at the first save or open.`]}),`
`,(0,p.jsx)(t.p,{children:`Your preferences (the theme, the layout, the device settings, the keys) are not the session's: they are kept per browser
in the storage port and never travel with a file.`}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Session`}),`,
`,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Session › Snapshots`}),`, `,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Persistence`}),`.
The stories: `,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-snapshots--eight-snapshots`,children:`Snapshots › Eight snapshots`}),`,
`,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-export--files`,children:`Export › Files`}),`.`]})]})}function f(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=i(),o(),t(),l(),s()})))()}m();export{f as default};