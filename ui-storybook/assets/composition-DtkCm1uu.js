import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Composition`}),`
`,(0,c.jsx)(t.h1,{id:`composition`,children:`Composition`}),`
`,(0,c.jsx)(t.p,{children:`A spec is short and declarative, written by people and agents. What the viewer, the data runtimes and other renderers
need is explicit. In between sit three compiled forms, made by pure passes, so each consumer reads one of them.`}),`
`,(0,c.jsx)(t.h2,{id:`one-language-four-levels`,children:`One language, four levels`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:`spec
├── data        sources, sequences, alignments, maps, annotations
├── views       views → sections → tracks → layers; themes; focus; highlights
├── refs        your names for addresses: bookmarks, regions, sets
└── snapshots   named patches over the base: a story's steps
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`One language with one version. The levels are containers, so addresses read `,(0,c.jsx)(t.code,{children:`/data/p53`}),` or `,(0,c.jsx)(t.code,{children:`/views/main`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`Sublanguages fill slots: queries (a layer's data, a filter, an address's forms), themes and patches.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Session is not the spec.`}),` The viewport, the selection, the hover and open panels are transient. Snapshots and refs
are how a spec names a view state on purpose.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`three-compiled-forms-in-three-tiers`,children:`Three compiled forms, in three tiers`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:`     keyed by the spec                                 keyed by the data store
spec ─▶ static model ─▶ resolved view   │   overlay ─▶ draw lists ─▶ backend
                                        │      ▲          ▲
                    data store ◀── runtimes ◀── requests for the regions in view
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Static model and resolved view`}),` (from the spec only): coordinate systems, maps and their paths, sources bound to
runtimes, annotations' access plans; then views, sections, tracks and layers with themes resolved and fallback chains.
The resolved view holds no data, no streamed nodes and no target, so it is the same for every renderer.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Overlay`}),` (from the data store): the nodes that arrive with data, such as transcripts and their coordinate systems,
with paths through them. A stream never invalidates the resolved view.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Draw lists`}),` (per frame): the resolved view laid out for a size, a viewport and a target, from the overlay and the
store's data. Layers waiting for data wait here, and templates expand here.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`The data store sits beside the tiers. Visible layers ask for regions, runtimes answer, and entries arrive with versions.
Pending is never drawn as empty. Nothing from the store goes into the spec, the static model or the resolved view.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};