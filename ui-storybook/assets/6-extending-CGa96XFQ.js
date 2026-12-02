import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Docs/Extending`}),`
`,(0,c.jsx)(t.h1,{id:`extending`,children:`Extending`}),`
`,(0,c.jsxs)(t.p,{children:[`A viewer is `,(0,c.jsx)(t.strong,{children:`composed`}),`: an explicit spec lists its registry entries, behaviors, bindings, configuration and ports, as
a Mol* plugin's spec does. Nothing registers itself on import, and there is no global registry, so what a composition
does not list is not in its bundle. The built-in layer types, layouts and runtimes are registry entries too, written the
way an extension's are.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-application-composes`,children:`The application composes`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`DefaultSeqViewerSpec()`}),` is one composition, as data. An application spreads it and changes what it needs, or writes a
smaller one:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import { DefaultSeqViewerSpec } from '@molstar/seq-viewer/default-spec';
import { viewerItem } from '@molstar/seq-viewer/config';
import { createSeqViewer } from '@molstar/seq-viewer/viewer';
import { rondoViewer } from '@molstar/seq-ext-rondo/viewer';
import { BedRuntime } from '@molstar/seq-core/runtimes/bed';

const base = DefaultSeqViewerSpec();
const viewer = createSeqViewer(
  {
    ...base,
    // what it reads and draws: a BED reader and the application's own card rows beside the built-ins
    registry: [...(base.registry ?? []), { kind: 'format-runtime', runtime: BedRuntime }, assayCard],
    // an extension, registered whole
    extensions: [rondoViewer],
    // the gesture preset where a drag on data pans
    config: [[viewerItem('bindings.preset'), 'genome-browser']],
  },
  element,
);
await viewer.load(spec);
`})}),`
`,(0,c.jsx)(t.p,{children:`What the library provides, and what stays with the application:`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`The library`}),(0,c.jsx)(t.th,{children:`The application`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`layer types, layouts, navigator pictures, schemes`}),(0,c.jsx)(t.td,{children:`which of them a composition lists`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`format runtimes and the store`}),(0,c.jsx)(t.td,{children:`which formats it reads, where files come from, and its own adapters`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`the models, commands and a default grammar of gestures`}),(0,c.jsx)(t.td,{children:`the bindings, which commands a menu or a toolbar shows`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`the hover contract and the card's floor`}),(0,c.jsx)(t.td,{children:`the card's other rows, its look, or a card of its own`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`the history port`}),(0,c.jsx)(t.td,{children:`the undo stack, and what else it holds`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`a view, its navigators and its exports`}),(0,c.jsx)(t.td,{children:`which views sit side by side, what a click opens, the panels`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`an-extension`,children:`An extension`}),`
`,(0,c.jsxs)(t.p,{children:[`An extension is one descriptor, made by `,(0,c.jsx)(t.code,{children:`defineExtension`}),` (`,(0,c.jsx)(t.code,{children:`@molstar/seq-core/extension`}),`) or, with viewer parts,
`,(0,c.jsx)(t.code,{children:`defineViewerExtension`}),` (`,(0,c.jsx)(t.code,{children:`@molstar/seq-viewer/extension`}),`):`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`id`})}),`: its namespace. Every name it adds is `,(0,c.jsx)(t.code,{children:`<id>:<name>`}),`, and `,(0,c.jsx)(t.code,{children:`seq`}),` is reserved.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`version`})}),`, and `,(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`requires`})}),`: the language versions it was written for.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`registry`})}),`: what it adds. That can be layer types (each declaring the data shape it reads), layouts, track
sizings, navigator pictures, color schemes, format runtimes, and query forms and properties. It adds no node kinds and
no data shapes: those are the language's.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`params`})}),` and `,(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`check`})}),`: its params, plain on its own layer types (`,(0,c.jsx)(t.code,{children:`bundle`}),` on `,(0,c.jsx)(t.code,{children:`rondo:ribbons`}),`) and as keys in
its namespace on other kinds' nodes, checked only where it is composed.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`config`})}),`: its settings, given in the composition's `,(0,c.jsx)(t.code,{children:`config`}),` under its namespace (`,(0,c.jsx)(t.code,{children:`rondo.stemPx`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`With viewer parts: `,(0,c.jsx)(t.strong,{children:`behaviors`}),`, `,(0,c.jsx)(t.strong,{children:`commands`}),`, `,(0,c.jsx)(t.strong,{children:`bindings`}),` (a click or a double-click scoped to its own layer type),
and `,(0,c.jsx)(t.strong,{children:`track header actions`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Composition is checked whole before anything changes. A name outside the namespace, a `,(0,c.jsx)(t.code,{children:`requires`}),` that does not cover the
language, or two entries under one name is an error that lists every conflict, and nothing is registered. The result
never depends on the order of the list.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`At run time`}),`, `,(0,c.jsx)(t.code,{children:`viewer.extend(extension)`}),` registers one and resolves to its undo. The view is resolved again, so a
layer drawn as its fallback is drawn as its type, and the undo brings the fallback back. Refused at run time, with
nothing changed:`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`format runtimes and query entries, which would change what an open spec resolves to;`}),`
`,(0,c.jsxs)(t.li,{children:[`settings: an extension whose descriptor lists `,(0,c.jsx)(t.code,{children:`config`}),` (the headless `,(0,c.jsx)(t.code,{children:`rondo`}),` does; `,(0,c.jsx)(t.code,{children:`rondoViewer`}),` does not, and is
added late);`]}),`
`,(0,c.jsxs)(t.li,{children:[`a behavior with a part over the canvas (`,(0,c.jsx)(t.code,{children:`attach`}),`), called only when the viewer is mounted.
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-extensibility--toggled-at-run-time`,children:`Features › Extensibility`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`The contract`}),` an extension imports is one entry, `,(0,c.jsx)(t.code,{children:`@molstar/seq-core/extension`}),`. The rest of the core may change in a
`,(0,c.jsx)(t.code,{children:`0.x`}),` minor version.`]}),`
`,(0,c.jsx)(t.h2,{id:`fallbacks`,children:`Fallbacks`}),`
`,(0,c.jsxs)(t.p,{children:[`A spec names an extension's type, and the layer carries a `,(0,c.jsx)(t.code,{children:`fallback`}),`: the built-in type that a reader without the
extension draws (such as `,(0,c.jsx)(t.code,{children:`pairs`}),`), or `,(0,c.jsx)(t.code,{children:`none`}),`. A reader without it opens the spec, draws the fallback, says so once with
the version the spec needs, and keeps the extension's params unread. See
`,(0,c.jsx)(t.a,{href:`?path=/docs/seq-docs-the-language--docs`,children:`The language`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-example-the-genome-ring`,children:`The example: the genome ring`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`@molstar/seq-ext-rondo`}),` is built only on the public extension contract, with two entries. `,(0,c.jsx)(t.code,{children:`rondo`}),` is headless (the CLI
and `,(0,c.jsx)(t.code,{children:`createSeqContext`}),` compose it), and `,(0,c.jsx)(t.code,{children:`rondoViewer`}),` adds its commands and binding.`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`It ships`}),(0,c.jsx)(t.th,{children:`Kind`}),(0,c.jsx)(t.th,{children:`Without it`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`rondo:ribbons`})}),(0,c.jsx)(t.td,{children:`a layer type: ribbons between stems, wide by count`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`pairs`}),`: core's chords, by count`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`rondo:hues`})}),(0,c.jsx)(t.td,{children:`a color scheme: hues round the wheel`}),(0,c.jsx)(t.td,{children:`the layer type's default`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`rondo:square`})}),(0,c.jsx)(t.td,{children:`a navigator picture: every pair of chromosomes a cell`}),(0,c.jsx)(t.td,{children:`the axis`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`rondo:cells`})}),(0,c.jsx)(t.td,{children:`the square's cells, a layer type`}),(0,c.jsx)(t.td,{children:`none (only the square names it)`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`rondo:open`})}),(0,c.jsx)(t.td,{children:`a command, bound to a double-click on a ribbon`}),(0,c.jsx)(t.td,{children:`—`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`rondo:partner`}),`, …`]}),(0,c.jsx)(t.td,{children:`commands: to the next partner stem, select partners`}),(0,c.jsx)(t.td,{children:`—`})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Stories: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--the-genome-at-the-fit`,children:`the genome at the fit`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--without-the-extension`,children:`without the extension`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--the-square-beside`,children:`the square beside`}),` and
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--the-stem-menu`,children:`the stem menu`}),`. The ring is an application of the library:
another host could put the square elsewhere, open a linear view on a double-click, or never show the square.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-hover-cards-providers`,children:`The hover card's providers`}),`
`,(0,c.jsxs)(t.p,{children:[`The hover card is composed by `,(0,c.jsx)(t.strong,{children:`card providers`}),`, registry entries of kind `,(0,c.jsx)(t.code,{children:`card-provider`}),`. They run by `,(0,c.jsx)(t.code,{children:`order`}),`, then by
name, and each adds rows to the card and phrases to the live region:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import type { CardProviderEntry } from '@molstar/seq-viewer/card-provider';

const assayCard: CardProviderEntry = {
  kind: 'card-provider',
  name: 'lab:assay',
  order: 85,
  describe(at, out) {
    if (Number.isFinite(at.position)) out.row('Assay', assayAt(at.position));
  },
};
`})}),`
`,(0,c.jsxs)(t.p,{children:[`The viewer's own sections are providers too (`,(0,c.jsx)(t.code,{children:`seq:item`}),`, `,(0,c.jsx)(t.code,{children:`seq:place`}),`, `,(0,c.jsx)(t.code,{children:`seq:tooltips`}),`, …). A host adds one, lists its own
under a built-in's name to replace it, or leaves one out. Providers change the rows, never the hit or the emphasis, and
a provider that throws has only what it added dropped. The card is drawn by a port the host can replace, so it can have
the host's own styles. Track headers work the same way, with `,(0,c.jsx)(t.code,{children:`header-action`}),` entries:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-track-headers--host-entry-and-a-left-out-built-in`,children:`Features › Track headers`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`where-next`,children:`Where next`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/docs/seq-docs-embedding--docs`,children:`Embedding`}),`: where the composed viewer goes.`]}),`
`,(0,c.jsxs)(t.li,{children:[`For contributors: `,(0,c.jsx)(t.a,{href:`?path=/docs/seq-design-extensibility--docs`,children:`Design › Extensibility`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/docs/seq-design-extension-openings--docs`,children:`Design › Extension openings`}),` and
`,(0,c.jsx)(t.a,{href:`?path=/docs/seq-design-genome-ring--docs`,children:`Design › Genome ring`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};