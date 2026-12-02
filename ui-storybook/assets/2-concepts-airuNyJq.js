import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{c as s,i as c,o as l}from"./live.stories-BQ915Xgp.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{title:`Docs/Concepts`}),`
`,(0,f.jsx)(t.h1,{id:`concepts`,children:`Concepts`}),`
`,(0,f.jsx)(t.p,{children:`A few building blocks, each a node kind in the spec, and one pipeline that turns a spec into a picture.`}),`
`,(0,f.jsx)(t.h2,{id:`the-building-blocks`,children:`The building blocks`}),`
`,(0,f.jsxs)(t.p,{children:[(0,f.jsx)(t.strong,{children:`Spec.`}),` The root of the tree. Its `,(0,f.jsx)(t.code,{children:`data`}),` says what there is, its `,(0,f.jsx)(t.code,{children:`views`}),` say how to show it, its `,(0,f.jsx)(t.code,{children:`refs`}),` name places
(bookmarks, regions, sets) and its `,(0,f.jsx)(t.code,{children:`snapshots`}),` hold a story's steps. Every node has an id, so every node has an
`,(0,f.jsx)(t.strong,{children:`address`}),`: `,(0,f.jsx)(t.code,{children:`/data/p53`}),`, `,(0,f.jsx)(t.code,{children:`/views/main`}),`, `,(0,f.jsx)(t.code,{children:`/refs/dbd`}),`.`]}),`
`,(0,f.jsxs)(t.p,{children:[(0,f.jsx)(t.strong,{children:`Data and sources.`}),` A `,(0,f.jsx)(t.code,{children:`source`}),` names a file or a host's data in its own format (`,(0,f.jsx)(t.code,{children:`uri`}),`, `,(0,f.jsx)(t.code,{children:`format`}),`) or holds the data
inline. The other data nodes read from a source or carry their rows inline: `,(0,f.jsx)(t.code,{children:`sequence`}),`, `,(0,f.jsx)(t.code,{children:`alignment`}),`, `,(0,f.jsx)(t.code,{children:`tree`}),`, and the
annotations `,(0,f.jsx)(t.code,{children:`ranges`}),` (intervals with fields), `,(0,f.jsx)(t.code,{children:`values`}),` (a number per position), `,(0,f.jsx)(t.code,{children:`pairs`}),` (two locations that belong
together), `,(0,f.jsx)(t.code,{children:`grid`}),` (a value per pair of positions) and `,(0,f.jsx)(t.code,{children:`matrix`}),`. Molecules, complexes and their units describe
structures, and an `,(0,f.jsx)(t.code,{children:`assembly`}),` describes a genome.`]}),`
`,(0,f.jsxs)(t.p,{children:[(0,f.jsx)(t.strong,{children:`Coordinate systems and maps.`}),` Every position lives on a `,(0,f.jsx)(t.strong,{children:`system`}),`: a sequence, an alignment's columns or rows, a
structure's chain. Positions are 0-based and ranges half-open. A `,(0,f.jsx)(t.strong,{children:`map`}),` connects two systems: an `,(0,f.jsx)(t.code,{children:`offset`}),`, a `,(0,f.jsx)(t.code,{children:`codon`}),`
map (a protein onto its gene's exons), `,(0,f.jsx)(t.code,{children:`segments`}),` (runs, either strand), or a `,(0,f.jsx)(t.code,{children:`structure`}),` map (a sequence onto a chain's
residues, SIFTS-like). Maps compose into paths, so `,(0,f.jsx)(t.strong,{children:`data placed on one system shows on every system it maps to`}),`, and
hover, selection and focus follow it there. A `,(0,f.jsx)(t.strong,{children:`numbering`}),` labels a sequence's positions (UniProt, author, Kabat, IMGT)
without changing them.`]}),`
`,(0,f.jsxs)(t.p,{children:[(0,f.jsx)(t.strong,{children:`Views, sections, tracks, layers.`}),` A `,(0,f.jsx)(t.code,{children:`view`}),` lays out `,(0,f.jsx)(t.code,{children:`section`}),`s. A section is one axis: a system, or part of one (a
range, reversed, its introns collapsed), drawn by a `,(0,f.jsx)(t.strong,{children:`layout`}),`: `,(0,f.jsx)(t.code,{children:`tracks`}),`, `,(0,f.jsx)(t.code,{children:`text`}),`, `,(0,f.jsx)(t.code,{children:`rings`}),` or `,(0,f.jsx)(t.code,{children:`grid`}),`. A section can also
be made of `,(0,f.jsx)(t.code,{children:`block`}),`s, pieces on systems of their own. A section holds `,(0,f.jsx)(t.code,{children:`track`}),`s, and a track stacks `,(0,f.jsx)(t.code,{children:`layer`}),`s. A layer is
one way of drawing one piece of data: `,(0,f.jsx)(t.code,{children:`letters`}),`, `,(0,f.jsx)(t.code,{children:`ranges`}),`, `,(0,f.jsx)(t.code,{children:`values`}),`, `,(0,f.jsx)(t.code,{children:`ruler`}),`, `,(0,f.jsx)(t.code,{children:`secondary`}),`, `,(0,f.jsx)(t.code,{children:`variants`}),`, `,(0,f.jsx)(t.code,{children:`pairs`}),`, `,(0,f.jsx)(t.code,{children:`grid`}),`,
`,(0,f.jsx)(t.code,{children:`matrix`}),`, `,(0,f.jsx)(t.code,{children:`rows`}),`, `,(0,f.jsx)(t.code,{children:`logo`}),`, `,(0,f.jsx)(t.code,{children:`bands`}),`, `,(0,f.jsx)(t.code,{children:`frame`}),`. A section can `,(0,f.jsx)(t.code,{children:`follow`}),` another, so a gene scrolls with its protein.`]}),`
`,(0,f.jsxs)(t.p,{children:[(0,f.jsx)(t.strong,{children:`Themes.`}),` A layer's channels (`,(0,f.jsx)(t.code,{children:`color`}),`, `,(0,f.jsx)(t.code,{children:`ink`}),`, `,(0,f.jsx)(t.code,{children:`size`}),`, `,(0,f.jsx)(t.code,{children:`opacity`}),`, `,(0,f.jsx)(t.code,{children:`shape`}),`, …) take a value or a theme: one value, a
field through a palette or a scale, rules, a named scheme, or colors by letter. Themes are data, never code, so a spec
looks the same in every reader.`]}),`
`,(0,f.jsxs)(t.p,{children:[(0,f.jsx)(t.strong,{children:`Queries and addresses.`}),` An address can go on past a node with query forms: `,(0,f.jsx)(t.code,{children:`/data/p53/(range :from 94 :to 292)`}),`.
Forms find positions, items and nodes (by range, by a field, by numbering, onto another system), and they combine.
Hover, selection, bookmarks, links and commands all hold addresses or locations.`]}),`
`,(0,f.jsxs)(t.p,{children:[(0,f.jsx)(t.strong,{children:`Issues.`}),` Every pass reports what it cannot do as an issue, `,(0,f.jsx)(t.code,{children:`{ code, severity, path, message, hint }`}),`, with a stable
code such as `,(0,f.jsx)(t.code,{children:`seq.lang.ref.target`}),`. A spec with issues still opens and draws what it can; nothing is thrown.`]}),`
`,(0,f.jsx)(t.h2,{id:`maps-at-work`,children:`Maps at work`}),`
`,(0,f.jsx)(t.p,{children:`The gene's section follows the protein's through a codon map on the minus strand: each intron is a hairline, three
nucleotides sit under each residue, and both move together. Hover a residue and its codon lights; hover a nucleotide and
its residue lights.`}),`
`,(0,f.jsx)(n,{of:c}),`
`,(0,f.jsx)(t.h2,{id:`two-layouts-in-one-view`,children:`Two layouts in one view`}),`
`,(0,f.jsx)(t.p,{children:`A tracks overview of the domains, with the protein as text under it. Each section has its own layout.`}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`from-a-spec-to-a-picture`,children:`From a spec to a picture`}),`
`,(0,f.jsxs)(t.p,{children:[`Two more words first. A `,(0,f.jsx)(t.strong,{children:`runtime`}),` (a format runtime) is the reader of one or more formats: it opens a source and
answers requests for its data by region. The `,(0,f.jsx)(t.strong,{children:`overlay`}),` holds the nodes that data brings with it as it arrives (a
gene's transcripts, a structure's chains), apart from the spec, so arriving data never changes the spec or what was
resolved from it.`]}),`
`,(0,f.jsx)(t.pre,{children:(0,f.jsx)(t.code,{children:`spec ─check─▶ checked spec ─resolve─▶ static model ─▶ resolved view
                                                          │
                     data store ◀── runtimes ◀── requests (the view and its viewport)
                          │
                          ▼
                       overlay ───▶ layout ─▶ draw lists ─▶ Canvas2D, SVG, recording
`})}),`
`,(0,f.jsxs)(t.ol,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Check.`}),` Bounds first (size, depth), then the version, then the language's description (types, defaults), then the
language's own checks (references, bounds, alphabets). Each step reads what the one before settled.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Resolve.`}),` A pure pass over the checked spec gives the `,(0,f.jsx)(t.strong,{children:`static model`}),`: every system and numbering, maps resolved
and composed into paths, each source bound to the runtime of its format. Over it, the `,(0,f.jsx)(t.strong,{children:`resolved view`}),`: sections,
tracks and layers with their themes and their data's paths. The resolved view holds no data and no pixels. It is
public, so another renderer can draw from it.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Read.`}),` The view and its viewport ask the `,(0,f.jsx)(t.strong,{children:`store`}),` for tiles. Runtimes answer, and the answers land in the store
with versions. Data that brings new nodes (a transcript, a chain) goes into the `,(0,f.jsx)(t.strong,{children:`overlay`}),`, never back into the
spec.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Lay out and draw.`}),` For a size, a viewport and the store's entries, each layout places its sections and each layer
type draws into `,(0,f.jsx)(t.strong,{children:`draw lists`}),`: plain arrays of rectangles, paths and glyphs, pass by pass. The draw lists are what
the Canvas2D backend paints, what the SVG backend writes and what the tests record.`]}),`
`]}),`
`,(0,f.jsx)(t.p,{children:`The canvas and the SVG export read the same draw lists, so they show the same picture. The pipeline runs with no DOM
until the backend.`}),`
`,(0,f.jsx)(t.h2,{id:`where-next`,children:`Where next`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.a,{href:`?path=/docs/seq-docs-the-language--docs`,children:`The language`}),`: how a spec is written, printed and versioned.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.a,{href:`?path=/docs/seq-docs-data--docs`,children:`Data`}),`: sources, formats and the store.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.a,{href:`?path=/story/seq-features-coordinates--protein-and-gene-on-one-axis`,children:`Features › Coordinates`}),`,
`,(0,f.jsx)(t.a,{href:`?path=/story/seq-features-layers--ruler`,children:`Features › Layers`}),`,
`,(0,f.jsx)(t.a,{href:`?path=/story/seq-features-themes--themes`,children:`Features › Themes`}),` and
`,(0,f.jsx)(t.a,{href:`?path=/story/seq-features-query--query-box`,children:`Features › Query`}),` show each block on its own.`]}),`
`,(0,f.jsxs)(t.li,{children:[`For contributors: `,(0,f.jsx)(t.a,{href:`?path=/docs/seq-design-building-blocks--docs`,children:`Design › Building blocks`}),` and
`,(0,f.jsx)(t.a,{href:`?path=/docs/seq-design-composition--docs`,children:`Design › Composition`}),`.`]}),`
`]})]})}function d(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=i(),o(),t(),s()})))()}p();export{d as default};