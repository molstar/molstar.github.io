import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Extensibility`}),`
`,(0,c.jsx)(t.h1,{id:`extensibility`,children:`Extensibility`}),`
`,(0,c.jsxs)(t.p,{children:[`Seq* is a library that applications compose: a structure viewer's sequence panel, a genome browser's tracks, a design
tool, a figure. The rule is simple: `,(0,c.jsx)(t.strong,{children:`what can be configurable, is`}),`, and every registry is open to extensions. The
defaults should still be good on their own.`]}),`
`,(0,c.jsx)(t.h2,{id:`configuration`,children:`Configuration`}),`
`,(0,c.jsx)(t.p,{children:`In this version, settings live in two places:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The spec`}),`: what is shown and how it looks as data (layers, themes, palettes, numbering, focus). It travels with the
view.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The viewer configuration`}),`: one typed set of config items, given when the application composes the viewer. It covers
the gesture bindings, behaviors and their params, the foundations' preset and numbers, limits, and defaults for what a
spec leaves unset.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Later, user settings will layer over the configuration, any setting will report its effective value and where it came
from, and a settings form will be generated from the config items' descriptions.`}),`
`,(0,c.jsx)(t.p,{children:`Configurable does not mean inconsistent. One configuration applies to every view in a viewer, and the fixed rules (one
grammar, the foundations) hold whatever the values.`}),`
`,(0,c.jsx)(t.h2,{id:`composing-a-viewer`,children:`Composing a viewer`}),`
`,(0,c.jsxs)(t.p,{children:[`A viewer is made from an explicit spec, the way a Mol* plugin is made from its `,(0,c.jsx)(t.code,{children:`PluginSpec`}),`:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`const viewer = createSeqViewer(
  {
    ...DefaultSeqViewerSpec(),
    registry: [...DefaultSeqViewerSpec().registry, BigWigFormat, MyLayer],
    config: [[SeqConfig.Foundations.Preset, 'compact']],
    ports: { assets: () => ({ manager: plugin.managers.asset, disposeWithViewer: false }) },
  },
  element,
);
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Registry entries`}),` are pure data: node kinds, layer types, themes, formats, map runtimes, backends, numbering
schemes, query functions and commands. They register in order. Registration is atomic and counted, and it is undone
when the viewer retires.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Behaviors`}),` come with params. `,(0,c.jsx)(t.strong,{children:`Bindings`}),` are the gesture grammar's preset plus overrides. `,(0,c.jsx)(t.strong,{children:`Config`}),` items are
typed settings.`]}),`
`,(0,c.jsxs)(t.li,{children:[`An analysis is a behavior a host lists: `,(0,c.jsx)(t.code,{children:`linkedPairs`}),` (in the default spec) lights the pairs with an end in a hovered
or selected range, through the public query and highlight API only; remove it to opt out.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Ports`}),` are factories with ownership. An unset port gets its default adapter, which the viewer disposes. A port the
host passes in, such as a Mol* plugin's asset manager, stays the host's.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`DefaultSeqViewerSpec()`}),` lists the defaults. Nothing registers itself on import, so what isn't listed isn't in the
bundle. The renderer's layer types and layouts, and the viewer's history, stories, navigators and rows, are listed too
(decided 2026-11-19: injected, opt in): a smaller spec ships less, and the default spec draws as before.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Without a target element the viewer is headless. `,(0,c.jsx)(t.code,{children:`createSeqContext(spec)`}),` renders to SVG with no viewer at all.`]}),`
`,(0,c.jsx)(t.li,{children:`Configuration in this version is one typed set of config items. User settings layered over it, and a generated
settings form, come later.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`ports`,children:`Ports`}),`
`,(0,c.jsx)(t.p,{children:`What is one per viewer and touches the outside is a port, bound in the viewer's spec with a default adapter. What is
looked up by name (formats, map runtimes, backends) is a registry entry instead.`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Port`}),(0,c.jsx)(t.th,{children:`Default adapter`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Assets`}),(0,c.jsxs)(t.td,{children:[`Mol*'s `,(0,c.jsx)(t.code,{children:`AssetManager`}),`; a host can pass its own, so downloads are shared`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Text metrics`}),(0,c.jsxs)(t.td,{children:[`Mol*'s `,(0,c.jsx)(t.code,{children:`TextMeasure`}),` with a canvas in the browser, a bundled table in Node`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Structure`}),(0,c.jsx)(t.td,{children:`none in the core; the showcases bind Mol*`})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`Time and frames come from the UI runtime's host. Archives are read and written over the assets port. A compute port
(workers), and ports for storage, clipboard and links, come when a host needs them.`}),`
`,(0,c.jsx)(t.h2,{id:`layout-and-spacing`,children:`Layout and spacing`}),`
`,(0,c.jsx)(t.p,{children:`Every number in the UX foundations is a setting: the spacing unit, row heights, gaps, the label column, letter sizes,
density thresholds, radii and durations. They come in presets (compact, comfortable, figure, print). Layouts (tracks,
text, rings, dot plots) share one internal interface, which opens as an extension point when an application needs one.
Whatever the values, the foundations' rules hold: the grid, one label column, aligned columns, density steps that don't
move content.`}),`
`,(0,c.jsx)(t.h2,{id:`extension-points`,children:`Extension points`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Point`}),(0,c.jsx)(t.th,{children:`An extension adds`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Node kinds`}),(0,c.jsx)(t.td,{children:`new kinds anywhere in the spec, described like the built-ins, with a fallback`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Custom fields`}),(0,c.jsx)(t.td,{children:`namespaced fields on any node and extra columns on any table, kept by readers that don't own them`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Formats`}),(0,c.jsx)(t.td,{children:`readers (a file format onto the one protocol) and writers (FASTA, SVG, PDF, a session for another tool)`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Data adapters`}),(0,c.jsxs)(t.td,{children:[`a host's own reader of a format, answering from memory (`,(0,c.jsx)(t.code,{children:`withAdapter`}),` replaces the default)`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Layer types`}),(0,c.jsx)(t.td,{children:`a way to draw: params, layout, hit-testing, and a fallback`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Themes, palettes, residue schemes`}),(0,c.jsx)(t.td,{children:`how a channel is computed`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Map runtimes`}),(0,c.jsx)(t.td,{children:`a way to compute a map (align, SIFTS lookup, gene model to codons)`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Numbering schemes, codon tables`}),(0,c.jsx)(t.td,{children:`labels and translation`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Query functions`}),(0,c.jsx)(t.td,{children:`generators, modifiers and filters`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Commands, behaviors, bindings`}),(0,c.jsx)(t.td,{children:`what the viewer can do, and what gestures do`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Backends, text metrics`}),(0,c.jsx)(t.td,{children:`where draw lists go`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Structure runtimes`}),(0,c.jsx)(t.td,{children:`binding structures to a structure viewer such as Mol*`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Chrome parts`}),(0,c.jsx)(t.td,{children:`track header actions, context menu items, hover card sections, panels`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`data-adapters`,children:`Data adapters`}),`
`,(0,c.jsxs)(t.p,{children:[`A format has one reader, an adapter: the core's readers are the defaults, a host's replaces one. The host wraps the
default (it answers for the entries it holds and hands the rest on), then lists its adapter with
`,(0,c.jsx)(t.code,{children:`withAdapter(registry, adapter)`}),`, which takes the default's place for the adapter's formats and leaves every other entry
as it was. Two adapters for one format are an error when the viewer is composed, never an order. The spec does not
change: it names the data by its file, and a viewer composed with the default reads the file. An adapter may tell that
its data changed (`,(0,c.jsx)(t.code,{children:`changes`}),`), and the source is read again in place, the nodes of what stayed kept by key. The
Storybook's fake structure viewer is one: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-host-data--served-by-the-fake`,children:`Host data`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`how-an-extension-plugs-in`,children:`How an extension plugs in`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`An extension is `,(0,c.jsx)(t.strong,{children:`registry entries`}),`: a namespaced record of what it contributes at each point.`]}),`
`,(0,c.jsxs)(t.li,{children:[`The application `,(0,c.jsx)(t.strong,{children:`lists them in the viewer's spec`}),`, or a behavior registers them at run time. Nothing registers
itself on import, and there is no global registry.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Built-ins use the same points.`}),` Every layer type, theme and runtime that ships with Seq* is written the way an
extension would be.`]}),`
`,(0,c.jsxs)(t.li,{children:[`In a spec, an extension's kinds are `,(0,c.jsx)(t.strong,{children:`namespaced`}),` (`,(0,c.jsx)(t.code,{children:`ext:kind`}),`) and `,(0,c.jsx)(t.strong,{children:`declare a fallback`}),` to a built-in. A reader
without the extension draws the fallback, or omits the node, and reports it. The rest of the spec still opens.`]}),`
`,(0,c.jsxs)(t.li,{children:[`A `,(0,c.jsx)(t.strong,{children:`custom field`}),` under a namespace a reader doesn't know is carried through unchanged: patches, diffs and printing
keep it. A host puts its own fields under its namespace, never as new top-level params.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Conflicts are errors`}),` when the viewer is composed: two contributions with one id, or one gesture bound twice.
Nothing depends on registration order.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`A worked example (a layer type, a theme, a command and its binding) will appear here once the first extension point is
built.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};