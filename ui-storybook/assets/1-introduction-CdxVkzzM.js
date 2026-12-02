import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{c as s,s as c}from"./live.stories-BQ915Xgp.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{title:`Docs/Introduction`}),`
`,(0,d.jsx)(t.h1,{id:`seq`,children:`Seq*`}),`
`,(0,d.jsxs)(t.p,{children:[`Seq* is a `,(0,d.jsx)(t.strong,{children:`library for sequence pictures`}),`, not a sequence viewer application. Think of it as a game engine, not the
game: it makes the pictures and the pieces you need to work with them, and your application decides how they fit
together.`]}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`What the library gives you:`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`A language`}),`, SeqViewSpec. A spec is a tree, stored as JSON, that says what data there is (sequences, alignments,
annotations and the maps between them) and how to show it (views of sections, tracks and layers).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Layers and layouts`}),`: letters, ranges, values, pairs, grids, rows, logos and rulers. A section is laid out as
tracks, text, a ring or a grid, and can be made of blocks, pieces on systems of their own.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Navigators`}),`: strips, ideograms, overviews and miniatures that move a view's window (and the ruler rail when a view
declares none).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Data by region`}),`: one source protocol, a store that reads only what is on screen, and readers for common formats.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Hover and commands`}),`: the hover contract, selection, focus and the keyboard cursor. Every action is a named command,
and edits can be undone.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Extensions`}),`: new layer types, layouts, navigator pictures, color schemes, formats and query forms, each with a
fallback for readers that lack it.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Headless and SVG`}),`: the same picture drawn on a Canvas2D or exported as SVG, in a browser or in Node with no DOM
(and as PNG, with a rasterizer the application provides).`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`What the library leaves to your application:`}),` which views sit side by side, what a click opens, which menus and
panels are shown, how a user moves from one view to another, what the hover card says beyond what the library shows on
its own (the item and the place), and where the undo stack lives. The examples and showcases in this Storybook are
applications built on the public surface. They are not defaults of the library.`]}),`
`,(0,d.jsxs)(t.p,{children:[`So Seq* is `,(0,d.jsx)(t.strong,{children:`not an opinionated viewer`}),` like Jalview. Jalview is an application with its own windows, menus and
workflow. Seq* is what such an application, a structure viewer's sequence panel, a genome browser's tracks or a figure
in a paper could be built from.`]}),`
`,(0,d.jsx)(t.h2,{id:`one-view-live`,children:`One view, live`}),`
`,(0,d.jsxs)(t.p,{children:[`p53, drawn by a viewer composed from the default spec: the protein's letters, its domains in lanes and a conservation
signal. Hover a residue or a domain, drag across the letters to select, hold Cmd or Ctrl and scroll to zoom, and press
`,(0,d.jsx)(t.code,{children:`?`}),` for the keys.`]}),`
`,(0,d.jsx)(n,{of:c}),`
`,(0,d.jsxs)(t.p,{children:[`The same view with the canvas and the SVG side by side is
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-examples-p53-tracks--tracks`,children:`Examples › p53 › Tracks`}),`. The other p53 views are listed in the
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-examples-p53-index--views`,children:`p53 index`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`an-application-built-on-the-library-the-genome-ring`,children:`An application built on the library: the genome ring`}),`
`,(0,d.jsxs)(t.p,{children:[`The `,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--the-genome-at-the-fit`,children:`genome ring`}),` shows GRCh38's chromosomes round a ring,
with 12,000 links between them as ribbons. Next to it, the
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--the-square-beside`,children:`square`}),` shows every pair of chromosomes as a cell, and
clicking a cell shows that pair on the ring. Each piece comes from the library:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`the chromosomes are an `,(0,d.jsx)(t.code,{children:`assembly`}),` and the links are `,(0,d.jsx)(t.code,{children:`pairs`}),` data, read by region;`]}),`
`,(0,d.jsxs)(t.li,{children:[`the ring is the core's `,(0,d.jsx)(t.code,{children:`rings`}),` layout;`]}),`
`,(0,d.jsxs)(t.li,{children:[`the ribbons, the stems and the square come from an extension, `,(0,d.jsx)(t.code,{children:`@molstar/seq-ext-rondo`}),`, built only on the public
extension contract;`]}),`
`,(0,d.jsx)(t.li,{children:`the square is a navigator picture, placed beside the view by the host.`}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`What the ring shows when you click, which chromosome opens and how the square and the ring move together are the
application's choices. Without the extension, the
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--without-the-extension`,children:`same spec`}),` still opens: the links are drawn as core
chords, and an issue says what was left out. `,(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-extending--docs`,children:`Extending`}),` explains how.`]}),`
`,(0,d.jsx)(t.h2,{id:`the-packages`,children:`The packages`}),`
`,(0,d.jsxs)(t.table,{children:[(0,d.jsx)(t.thead,{children:(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.th,{children:`Package`}),(0,d.jsx)(t.th,{children:`What`})]})}),(0,d.jsxs)(t.tbody,{children:[(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`@molstar/seq-core`})}),(0,d.jsx)(t.td,{children:`the language and builder, coordinates and maps, sources and the store, queries, resolve, layout and draw lists, SVG`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`@molstar/seq-viewer`})}),(0,d.jsx)(t.td,{children:`DOM-free models, the Canvas2D backend, input, behaviors, commands and the default UI`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`@molstar/seq-ext-rondo`})}),(0,d.jsx)(t.td,{children:`the genome ring, an extension`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`@molstar/seq-render-cli`})}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`seq-render`}),`: a spec file to SVG or PNG from the command line`]})]})]})]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`seq`}),` is a working name. The packages become `,(0,d.jsx)(t.code,{children:`@molstar/seq-*`}),` when they replace the current Seq*.`]}),`
`,(0,d.jsx)(t.h2,{id:`read-next`,children:`Read next`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-concepts--docs`,children:(0,d.jsx)(t.strong,{children:`Concepts`})}),`: the building blocks, and how a spec becomes a picture.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-the-language--docs`,children:(0,d.jsx)(t.strong,{children:`The language`})}),`: SeqViewSpec, the builder, and versions.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-data--docs`,children:(0,d.jsx)(t.strong,{children:`Data`})}),`: sources, formats, the store, and a host's own data.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-interaction--docs`,children:(0,d.jsx)(t.strong,{children:`Interaction`})}),`: hover, selection, navigators, commands, undo and the
keyboard.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-extending--docs`,children:(0,d.jsx)(t.strong,{children:`Extending`})}),`: extensions, card providers, and what is your application's.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-embedding--docs`,children:(0,d.jsx)(t.strong,{children:`Embedding`})}),`: mounting the viewer, headless use, the CLI, and linking to a
structure viewer.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-performance-and-limits--docs`,children:(0,d.jsx)(t.strong,{children:`Performance and limits`})}),`: what it holds, and at which sizes.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`These pages are for people who use and embed Seq*. The `,(0,d.jsx)(t.strong,{children:`Design`}),` pages say why it is built this way, and the
`,(0,d.jsx)(t.strong,{children:`Features`}),` and `,(0,d.jsx)(t.strong,{children:`Examples`}),` stories show each part working.`]})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=i(),o(),t(),s()})))()}f();export{u as default};