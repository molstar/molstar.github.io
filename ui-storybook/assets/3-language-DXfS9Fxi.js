import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{c as s,o as c}from"./lazy-kinds-9utVQEv2.js";import{c as l,t as u}from"./live.stories-BQ915Xgp.js";function d(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(r,{title:`Docs/The language`}),`
`,(0,p.jsx)(t.h1,{id:`the-language-seqviewspec`,children:`The language: SeqViewSpec`}),`
`,(0,p.jsxs)(t.p,{children:[`A spec is one tree. Each node has a `,(0,p.jsx)(t.code,{children:`kind`}),`, an `,(0,p.jsx)(t.code,{children:`id`}),`, `,(0,p.jsx)(t.code,{children:`params`}),` and `,(0,p.jsx)(t.code,{children:`children`}),`. It is stored and exchanged as JSON, it
prints as a compact S-expression, and it can be packed as MessagePack. One description of the language (its kinds, their
parents, their params and their docs) drives validation, defaults, the builder's types and the reference. Nothing is
written twice.`]}),`
`,(0,p.jsx)(t.h2,{id:`its-levels`,children:`Its levels`}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{children:`spec
├── data        sources, sequences, alignments, trees, molecules and complexes, assemblies,
│               numberings, maps, annotations (ranges, values, pairs, grid, matrix)
├── views       views → sections → tracks → layers; navigators; tooltips
├── refs        names for addresses: bookmarks, regions, sets
└── snapshots   a story's steps: patches over the spec, or full states
`})}),`
`,(0,p.jsxs)(t.p,{children:[`A small spec writes `,(0,p.jsx)(t.code,{children:`data`}),` and `,(0,p.jsx)(t.code,{children:`views`}),` only. Data nodes refer to each other by address, in any order, and views refer to
the data they draw.`]}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.strong,{children:`What is not in the spec:`}),` the session. The view shown, the viewport, the hover, the selection and the cursor belong
to the viewer's models. A spec names a view state on purpose only through a ref or a snapshot.`]}),`
`,(0,p.jsx)(t.h2,{id:`the-builder`,children:`The builder`}),`
`,(0,p.jsxs)(t.p,{children:[`Most specs are written with the typed builder, `,(0,p.jsx)(t.code,{children:`createSeqSpec`}),` from `,(0,p.jsx)(t.code,{children:`@molstar/seq-core/lang`}),`. Every call that adds a
node returns its `,(0,p.jsx)(t.strong,{children:`address`}),`, typed by its kind. You pass that handle wherever a reference is wanted, and passing a
handle of the wrong kind is a type error. `,(0,p.jsx)(t.code,{children:`build()`}),` gives the normalized tree, and `,(0,p.jsx)(t.code,{children:`check()`}),` gives its issues.`]}),`
`,(0,p.jsx)(n,{of:u}),`
`,(0,p.jsxs)(t.p,{children:[`The tree `,(0,p.jsx)(t.code,{children:`build()`}),` returns is what a host sends without the builder: an application or an agent may write the JSON
directly. `,(0,p.jsx)(t.a,{href:`?path=/story/seq-features-builder--first-view`,children:`Features › Builder`}),` has more:
`,(0,p.jsx)(t.a,{href:`?path=/story/seq-features-builder--handles-and-references`,children:`handles`}),`,
`,(0,p.jsx)(t.a,{href:`?path=/story/seq-features-builder--layers-and-themes`,children:`themes`}),`,
`,(0,p.jsx)(t.a,{href:`?path=/story/seq-features-builder--a-genome-view`,children:`a genome`}),`, `,(0,p.jsx)(t.a,{href:`?path=/story/seq-features-builder--check`,children:(0,p.jsx)(t.code,{children:`check()`})}),` and
`,(0,p.jsx)(t.a,{href:`?path=/story/seq-features-builder--tooltips`,children:`tooltips`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`checks-and-issues`,children:`Checks and issues`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`check()`}),` runs in gates, each reading what the one before settled:`]}),`
`,(0,p.jsxs)(t.ol,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Bounds`}),`: size, depth and columns, before any work. A spec from a URL, a link or an agent is untrusted.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Version`}),`: a newer major is refused alone.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Description`}),`: types, required params, defaults.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`The language's checks`}),`: that a reference names a node of a kind it takes, that ranges fit their sequence, that
letters belong to their alphabet, and so on.`]}),`
`]}),`
`,(0,p.jsx)(t.p,{children:`Each issue has:`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[`a stable code (`,(0,p.jsx)(t.code,{children:`seq.lang.ref.target`}),`);`]}),`
`,(0,p.jsx)(t.li,{children:`a severity;`}),`
`,(0,p.jsx)(t.li,{children:`the path of the node, and a hint.`}),`
`]}),`
`,(0,p.jsx)(t.p,{children:`A spec with errors in one place still opens everywhere else.`}),`
`,(0,p.jsx)(t.h2,{id:`edits-are-patches`,children:`Edits are patches`}),`
`,(0,p.jsxs)(t.p,{children:[`A change to a spec is a `,(0,p.jsx)(t.strong,{children:`patch`}),`: insert, remove, move or set, by address. Ids make every node addressable, so hiding a
layer is a one-key patch. A patch is checked against what it changed, never refused for an error that was already there.
In the viewer, each edit is one undo step (see `,(0,p.jsx)(t.a,{href:`?path=/docs/seq-docs-interaction--docs`,children:`Interaction`}),`). A story's steps
are stored patches too, applied over whatever the spec is now, so a story written once still works after later edits.`]}),`
`,(0,p.jsx)(t.h2,{id:`versions`,children:`Versions`}),`
`,(0,p.jsxs)(t.p,{children:[`The language has one version, currently `,(0,p.jsx)(`code`,{children:c}),`. It is pre-release (`,(0,p.jsx)(t.code,{children:`0.x`}),`): a change to the
language moves the version, with no migration. A spec from an earlier `,(0,p.jsx)(t.code,{children:`0.x`}),` reads as one of this version and is reported
where it no longer fits. A spec of a newer major version is refused with `,(0,p.jsx)(t.code,{children:`seq.lang.version.unsupported`}),` alone, since
this reader cannot know what it means.`]}),`
`,(0,p.jsx)(t.h2,{id:`what-a-reader-without-an-extension-draws`,children:`What a reader without an extension draws`}),`
`,(0,p.jsxs)(t.p,{children:[`Names from an extension are namespaced, `,(0,p.jsx)(t.code,{children:`<id>:<name>`}),`: a layer type `,(0,p.jsx)(t.code,{children:`rondo:ribbons`}),`, a layout, a navigator's picture
(`,(0,p.jsx)(t.code,{children:`rondo:square`}),`). An extension's layer type takes its own params plainly beside the built-in ones (`,(0,p.jsx)(t.code,{children:`bundle`}),` on a
`,(0,p.jsx)(t.code,{children:`rondo:ribbons`}),` layer); on another kind's node, the language takes a param as a key in the extension's namespace
(`,(0,p.jsx)(t.code,{children:`'<id>:<param>'`}),`). A spec lists the extensions it was written for, with the least version of each, as `,(0,p.jsx)(t.code,{children:`major.minor`}),`
(`,(0,p.jsx)(t.code,{children:`extensions: { rondo: '0.1' }`}),`: the ring is at 0.1.0). An extension's layer says what to draw without it, with its
`,(0,p.jsx)(t.code,{children:`fallback`}),`, a built-in type such as `,(0,p.jsx)(t.code,{children:`pairs`}),`, or `,(0,p.jsx)(t.code,{children:`none`}),`.`]}),`
`,(0,p.jsx)(t.p,{children:`A reader that lacks the extension:`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`opens the spec`}),`: nothing is refused for an unknown type;`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`draws each layer's fallback`}),` and says so once, with the version the spec needs;`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`keeps the extension's params`}),`, unchecked, so the spec prints, patches and diffs the same with or without it.`]}),`
`]}),`
`,(0,p.jsxs)(t.p,{children:[`The genome ring `,(0,p.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--the-genome-at-the-fit`,children:`with`}),` and
`,(0,p.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--without-the-extension`,children:`without`}),` its extension is one spec in two readers.`]}),`
`,(0,p.jsx)(t.h2,{id:`where-next`,children:`Where next`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.a,{href:`?path=/docs/seq-docs-data--docs`,children:`Data`}),`: what a source is, and how data arrives.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.a,{href:`?path=/story/seq-features-archives--plasmid-saved`,children:`Features › Archives`}),`: a spec with its data files, saved as one
zip.`]}),`
`,(0,p.jsxs)(t.li,{children:[`For contributors: `,(0,p.jsx)(t.a,{href:`?path=/docs/seq-design-format--docs`,children:`Design › Format`}),`,
`,(0,p.jsx)(t.a,{href:`?path=/docs/seq-design-streaming-and-patches--docs`,children:`Design › Streaming and patches`}),` and
`,(0,p.jsx)(t.a,{href:`?path=/docs/seq-design-extension-openings--docs`,children:`Design › Extension openings`}),`.`]}),`
`]})]})}function f(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=i(),o(),t(),s(),l()})))()}m();export{f as default};