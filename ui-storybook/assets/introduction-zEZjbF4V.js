import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Introduction`}),`
`,(0,c.jsx)(t.h1,{id:`seq`,children:`Seq*`}),`
`,(0,c.jsxs)(t.p,{children:[`Seq* is `,(0,c.jsx)(t.strong,{children:`SeqViewSpec`}),`, a language for sequence views, and a viewer for it. A `,(0,c.jsx)(t.strong,{children:`spec`}),` is a tree, stored as JSON by
default, that says what data there is and how to show it. Every position lives in a `,(0,c.jsx)(t.strong,{children:`coordinate system`}),`, and `,(0,c.jsx)(t.strong,{children:`maps`}),`
connect systems:`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`a protein onto its gene's codons, across introns;`}),`
`,(0,c.jsx)(t.li,{children:`an alignment's rows onto its columns;`}),`
`,(0,c.jsx)(t.li,{children:`a design onto its wild type;`}),`
`,(0,c.jsx)(t.li,{children:`a chain onto its structure;`}),`
`,(0,c.jsx)(t.li,{children:`one genome onto another, inversions included.`}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Data placed on one system shows on every system it maps to, and hover, selection and focus follow it there.`}),`
`,(0,c.jsx)(t.p,{children:`This is a new implementation, under way. These pages say how it will work; the examples come to life as the pieces are
built.`}),`
`,(0,c.jsx)(t.h2,{id:`three-readers`,children:`Three readers`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`People`}),`, writing specs by hand or with a typed builder, and reading them printed as compact S-expressions.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Agents`}),`, writing and patching specs: the language is small, its docs and skill are generated from its own
description, and validation reports every issue with a stable code and a hint.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Other viewers`}),`: the JSON is documented by the language reference, the resolved view is public, and data comes
through one protocol, so a reader needs no Seq* code to open a spec.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`the-packages`,children:`The packages`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Package`}),(0,c.jsx)(t.th,{children:`What`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`@molstar/seq-core`})}),(0,c.jsx)(t.td,{children:`the language, the coordinate model, the source protocol and data store, queries, the resolve passes, draw lists, the SVG backend`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`@molstar/seq-viewer`})}),(0,c.jsxs)(t.td,{children:[`DOM-free models on `,(0,c.jsx)(t.code,{children:`@molstar/core/reactive`}),`, the Canvas2D backend, the default UI on `,(0,c.jsx)(t.code,{children:`@molstar/ui`})]})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`seq`}),` is a working name; the packages become `,(0,c.jsx)(t.code,{children:`@molstar/seq-*`}),` when they replace the current ones.`]}),`
`,(0,c.jsx)(t.h2,{id:`read-next`,children:`Read next`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Building blocks`}),`: the nouns of the language.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Composition`}),`: the spec's levels and the forms a spec compiles to.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Format`}),`: one tree, JSON by default, its printing, the language as data, versions and patches.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sources`}),`: one protocol, and formats converted onto it.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Streaming and patches`}),`: how state changes, and what undo touches.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Stories`}),`: a sequence of states, the transitions between them, and an animation the application drives.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Rendering`}),`: the forms other renderers attach to, and the backends.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`UX foundations`}),`: how the data looks, and one configurable grammar for gestures.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The axis`}),`: a section's direction, another system's letters on it, and collapsed introns.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Themes and legends`}),`: what colors and sizes a mark, and the key that reads it back.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Layouts`}),`: tracks, text, rings and blocks, through one layout interface.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Grids and rows`}),`: pairs as arcs and dots, the dot plot, an alignment's rows and clades, the logo.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Navigators`}),`: the ruler rail and the other navigators, and the window that moves the view.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Structure syncing`}),`: a sequence view and a structure viewer through one port, and which map a residue goes through.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Track headers`}),`: actions in a header's slots, chips that bring hidden tracks back, the menu, and a host's own parts.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Track groups`}),`: a section's tracks under named groups, folded by the reader to one summary row.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Seq data ports`}),`: an application's in-memory data and Seq*'s own file reading on one path.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Extension openings`}),`: what an outside package may add, how a spec names it, and what a reader without it draws.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Properties`}),`: the typed values a query's predicates read, built in or added by an extension.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Extensibility`}),`: configuration in layers, and the extension points.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Addressing`}),`: how anything in a view is named, and what acts on the names.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Performance`}),`: time, memory and size targets.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Features`}),`: what this version will contain, and what is deferred.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Examples`}),`: the datasets, their exact data, and what a user does in each view.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};