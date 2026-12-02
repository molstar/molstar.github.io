import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{c as s,n as c}from"./live.stories-BQ915Xgp.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{title:`Docs/Embedding`}),`
`,(0,d.jsx)(t.h1,{id:`embedding`,children:`Embedding`}),`
`,(0,d.jsxs)(t.p,{children:[`Seq* runs in three places: `,(0,d.jsx)(t.strong,{children:`mounted`}),` in a page as a canvas with its UI parts, `,(0,d.jsx)(t.strong,{children:`headless`}),` in a browser or in Node
with no DOM, and from the `,(0,d.jsx)(t.strong,{children:`command line`}),`. All three draw the same draw lists from the same spec.`]}),`
`,(0,d.jsx)(t.h2,{id:`mounting-the-viewer`,children:`Mounting the viewer`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`import { DefaultSeqViewerSpec } from '@molstar/seq-viewer/default-spec';
import { createSeqViewer } from '@molstar/seq-viewer/viewer';

const viewer = createSeqViewer(DefaultSeqViewerSpec(), element);
await viewer.load(spec); // a SeqViewSpec tree, from the builder or JSON
await viewer.settle(); // optional: wait until the data in view has arrived
// …
viewer.retire(); // releases everything it made
`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`The viewer spec`}),` is the composition (see `,(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-extending--docs`,children:`Extending`}),`). Its `,(0,d.jsx)(t.code,{children:`ui`}),` lists the
parts mounted with the canvas: in the default spec the legends, the navigators around the view and the history; a
toolbar is a part a host adds (`,(0,d.jsx)(t.code,{children:`ui.toolbar`}),`). Leave out `,(0,d.jsx)(t.code,{children:`ui`}),` for a viewer with no DOM.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Size`}),`: the canvas takes its element's width, and its height follows the view unless the host fixes one
(`,(0,d.jsx)(t.code,{children:`viewer.resize`}),`). A host that fits the viewer into its own panel decides the tracks' heights through the track sizing
port.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Theme`}),`: colors come from the page's theme tokens, so the view follows the page's light or dark theme.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Ports`}),`: files are read through an `,(0,d.jsx)(t.strong,{children:`assets port`}),` under a policy. The browser default allows `,(0,d.jsx)(t.code,{children:`https:`}),` and locations
under the page, up to 256 MB and 30 s; a host passes its own asset manager. Text is measured with the page's fonts. A
spec's `,(0,d.jsx)(t.code,{children:`uri`}),` is untrusted input, so the policy decides, not the spec.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`The host's clock and undo`}),`: Seq* owns neither. The animation port runs its motions on the application's clock, so
a sequence jump and a structure's camera move together. The history port puts its edits on the host's stack.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`the-canvas-and-its-svg`,children:`The canvas and its SVG`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`viewer.renderSvg()`}),` exports the view from the same draw lists as the canvas. It resolves to a result: the `,(0,d.jsx)(t.code,{children:`svg`}),` string,
whether the data `,(0,d.jsx)(t.code,{children:`settled`}),`, the `,(0,d.jsx)(t.code,{children:`issues`}),`, and the draw `,(0,d.jsx)(t.code,{children:`lists`}),`. It waits for the data, and it shows the current
selection and highlights. The SVG is accessible: a figure with a title and a description, each track a group, and each
named item an image with its label and extent. Below, the canvas on the left and its export on the right, drawn again
each time the canvas comes to rest:`]}),`
`,(0,d.jsx)(n,{of:c}),`
`,(0,d.jsx)(t.h2,{id:`headless`,children:`Headless`}),`
`,(0,d.jsxs)(t.p,{children:[`The core composes the same pipeline with no viewer: `,(0,d.jsx)(t.code,{children:`createSeqContext()`}),` from `,(0,d.jsx)(t.code,{children:`@molstar/seq-core/context`}),` gives `,(0,d.jsx)(t.code,{children:`check`}),`,
`,(0,d.jsx)(t.code,{children:`resolve`}),`, `,(0,d.jsx)(t.code,{children:`view`}),` and `,(0,d.jsx)(t.code,{children:`renderSvg(spec, { size })`}),`. It runs in Node, has no DOM, and reads no file unless its assets port
is given one. `,(0,d.jsx)(t.code,{children:`headlessAssetPolicy({ root, hosts })`}),` allows files under a folder and `,(0,d.jsx)(t.code,{children:`https:`}),` on the listed hosts only.
A viewer can run headless too, with `,(0,d.jsx)(t.code,{children:`headlessAnimation()`}),` as its clock: that is how the tests drive every story.`]}),`
`,(0,d.jsxs)(t.h2,{id:`the-command-line-seq-render`,children:[`The command line: `,(0,d.jsx)(t.code,{children:`seq-render`})]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-sh`,children:`seq-render spec.json -o figure.svg --width 960 --theme dark
seq-render spec.json -o figure.png --scale 2 --allow-host rest.uniprot.org
`})}),`
`,(0,d.jsxs)(t.p,{children:[`A spec file (JSON, S-expression or MessagePack) becomes an SVG or a PNG. Its data is read from files under the spec's
folder only, with no network unless `,(0,d.jsx)(t.code,{children:`--allow-host`}),` names a host. Issues are printed one a line. The exit code says what
happened: 0 done, 1 the spec has errors, 2 usage, 3 the data did not arrive in time, 4 a file, 5 internal. PNGs are the
SVG rasterized with bundled fonts, so a figure is the same on every machine.`]}),`
`,(0,d.jsx)(t.h2,{id:`linking-to-a-structure-viewer`,children:`Linking to a structure viewer`}),`
`,(0,d.jsxs)(t.p,{children:[`A sequence view and a structure viewer link through `,(0,d.jsx)(t.strong,{children:`plain data`}),`: locations on a structure's units.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`@molstar/seq-core/structure`}),` translates between Seq*'s locations and a structure's chains and residues (`,(0,d.jsx)(t.code,{children:`toUnits`}),`,
`,(0,d.jsx)(t.code,{children:`fromUnits`}),`). It is pure and works headless, for example on a server coloring a structure.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`linkStructure(viewer, side)`}),` (`,(0,d.jsx)(t.code,{children:`@molstar/seq-viewer/link-structure`}),`) wires both ways. The `,(0,d.jsx)(t.strong,{children:`side`}),` is the host's:
`,(0,d.jsx)(t.code,{children:`highlight`}),`, `,(0,d.jsx)(t.code,{children:`select`}),` and `,(0,d.jsx)(t.code,{children:`focus`}),` on the structure, and `,(0,d.jsx)(t.code,{children:`onHover`}),`, `,(0,d.jsx)(t.code,{children:`onSelect`}),` and `,(0,d.jsx)(t.code,{children:`onFocus`}),` coming back. Hover and
selection follow each other, a focus moves both, and a link still waiting for its chain maps holds its hover rather
than clearing it.`]}),`
`,(0,d.jsxs)(t.li,{children:[`The structure viewer can also serve its data to Seq* (see `,(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-data--docs`,children:`Data`}),`, seq data ports),
so the sequence panel never reads the file twice.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Seq* never imports a structure viewer's types. The host's adapter is the only code that knows both sides.
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--hover-both-ways`,children:`Features › Structure link`}),` shows a fake structure viewer:
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--hover-with-latency`,children:`hover with latency`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--selection-both-ways`,children:`selection`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--focus-and-back`,children:`focus and back`}),` and
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--color-by-this-track`,children:`color by a track`}),`.
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-showcases-nightingale--the-link`,children:`Showcases › Nightingale`}),` goes further: EBI's components draw the same
spec from the resolved view and the store, linked to the viewer's hover and selection.`]}),`
`,(0,d.jsx)(t.h2,{id:`where-next`,children:`Where next`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-performance-and-limits--docs`,children:`Performance and limits`}),`: what a host can expect.`]}),`
`,(0,d.jsxs)(t.li,{children:[`For contributors: `,(0,d.jsx)(t.a,{href:`?path=/docs/seq-design-rendering--docs`,children:`Design › Rendering`}),` and
`,(0,d.jsx)(t.a,{href:`?path=/docs/seq-design-structure-syncing--docs`,children:`Design › Structure syncing`}),`.`]}),`
`]})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=i(),o(),t(),s()})))()}f();export{u as default};