import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Extension openings`}),`
`,(0,c.jsx)(t.h1,{id:`extension-openings`,children:`Extension openings`}),`
`,(0,c.jsx)(t.p,{children:`What an outside package may add to Seq*, how a spec names it, and what a reader without it draws.`}),`
`,(0,c.jsx)(t.h2,{id:`extensions`,children:`Extensions`}),`
`,(0,c.jsxs)(t.p,{children:[`An extension is one descriptor (an id, a version, the language versions it targets) carrying layer types, layouts,
formats, schemes, navigator pictures, header actions, commands, behaviors, and query forms and properties. Everything it
ships is named under its id (`,(0,c.jsx)(t.code,{children:`rondo:ribbons`}),`), so two extensions never collide and a built-in is never shadowed. It is
registered as a whole, or not at all, and can be added and removed at run time.`]}),`
`,(0,c.jsxs)(t.p,{children:[`The query language opens the same way: an extension adds a property (a per-residue score, read from one of its
annotations by declaration alone, `,(0,c.jsx)(t.code,{children:`af:plddt`}),`), which every filter can then test,
`,(0,c.jsx)(t.code,{children:`(filter :test (>= (prop af:plddt) 70))`}),`; or, rarely, a generator, filter, modifier, combinator or operator of its own.`]}),`
`,(0,c.jsx)(t.h2,{id:`in-a-spec`,children:`In a spec`}),`
`,(0,c.jsxs)(t.p,{children:[`A layer names the extension's type with a fallback (`,(0,c.jsx)(t.code,{children:`type: 'rondo:ribbons', fallback: 'pairs'`}),`), and its own options are
plain params beside the built-in ones. An option an extension reads on someone else's node is a namespaced key
(`,(0,c.jsx)(t.code,{children:`'rondo:bundle': true`}),`). A reader without the extension draws the fallback over the same data and colors, says once
which extension the figure needs, and opens the rest of the spec. A spec may list the extensions and versions it needs.`]}),`
`,(0,c.jsx)(t.h2,{id:`navigators-and-legends`,children:`Navigators and legends`}),`
`,(0,c.jsx)(t.p,{children:`A navigator's picture can be an extension's, while the window and its gestures stay the library's; an application can
also draw a navigator entirely itself on the headless navigator model. Legends stay a part the application places: it
chooses which to show, in a full or a compact one-line form, across or down; a figure can mark a layer's legend as not
worth showing.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};