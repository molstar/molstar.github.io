import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Rendering`}),`
`,(0,c.jsx)(t.h1,{id:`rendering`,children:`Rendering`}),`
`,(0,c.jsx)(t.p,{children:`A spec draws the same picture on screen, as SVG or PNG, headless in Node, and in other viewers. Three public forms sit
between the spec and the pixels, and each one is a place another renderer can attach.`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:`spec ─resolve─▶ resolved view ─layout─▶ draw lists ─▶ backend: Canvas2D · SVG · PNG · recording · yours
 │                    │
 │                    └─ other viewers that want Seq*'s meaning (maps, themes, fallbacks resolved)
 └─ other viewers that map the language onto their own model (documented by the language reference)
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The spec`}),`, documented by the language reference. A viewer can map the language onto its own model, as a JBrowse
converter did.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The resolved view`}),`. Refs are followed, defaults filled, maps resolved, themes turned into values, and each layer's
fallback chain listed. It holds no data, no pixels, no fonts and no target, so it is the same for every renderer.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Draw lists`}),`. The resolved view is laid out for a size, a viewport and a target (which picks each layer's first
drawable fallback), from the data store's entries, as typed primitives in passes. Hit-testing reads the same layout.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Backends`}),` draw the draw lists. Canvas2D draws on screen; SVG is a string with no DOM; PNG comes from either; a
recording backend serves tests. An application can add its own.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`headless`,children:`Headless`}),`
`,(0,c.jsxs)(t.p,{children:[`The core and the SVG backend run in Node. Text metrics are a port: the browser measures with a canvas, and Node uses a
bundled table, so the layout matches. `,(0,c.jsx)(t.code,{children:`renderSvg(spec, options)`}),` and a command-line renderer turn a spec file into SVG
or PNG, so another viewer's picture can sit beside Seq*'s without writing code.`]}),`
`,(0,c.jsx)(t.h2,{id:`one-picture`,children:`One picture`}),`
`,(0,c.jsx)(t.p,{children:`The Canvas2D and SVG backends draw the same draw lists, so they differ only in rasterization. Tests compare their
recorded calls, and visual tests compare their pixels.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};