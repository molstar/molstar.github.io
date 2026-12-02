import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Format`}),`
`,(0,c.jsx)(t.h1,{id:`format`,children:`Format`}),`
`,(0,c.jsx)(t.h2,{id:`one-tree-two-encodings`,children:`One tree, two encodings`}),`
`,(0,c.jsx)(t.p,{children:`A spec is a tree in one language with one version. It is stored in either of two interchangeable encodings:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`JSON`}),`, the default: readable, diffable, and open to any tool or viewer without Seq* code. A column of numbers is a
plain array, and a missing value is `,(0,c.jsx)(t.code,{children:`null`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`MessagePack`}),`, an option for large inline data. A column of numbers is written as a typed array.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Columns are declared in the language with their element type (`,(0,c.jsx)(t.code,{children:`int32`}),`, `,(0,c.jsx)(t.code,{children:`float32`}),`, …), so both encodings decode to the
same typed arrays, and columns are compared and hashed by their bytes. Large data belongs in sources, read by region,
not inline. A reader tells the encodings apart by the first byte.`]}),`
`,(0,c.jsx)(t.p,{children:`Every node has the same shape:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-json`,children:`{ "kind": "sequence", "id": "p53", "params": { "alphabet": "protein" }, "children": [] }
`})}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`id`}),` is unique among its siblings. An `,(0,c.jsx)(t.strong,{children:`address`}),` is the path of ids from the root, such as `,(0,c.jsx)(t.code,{children:`/data/p53`}),`, and refs
between nodes are addresses. An address names a node rather than counting to it, so inserting and reordering nodes keeps
it.`]}),`
`,(0,c.jsx)(t.h2,{id:`printed-as-s-expressions`,children:`Printed as S-expressions`}),`
`,(0,c.jsx)(t.p,{children:`For reading, a spec prints compactly. A reader for this spelling lowers it back to the same tree, but specs are always
stored as JSON or MessagePack. The printed form is for inspection, docs, tests and agents.`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-lisp`,children:`(spec :version "0.0.0"
  (data
    (sequence p53 :alphabet protein :source (ref /data/uniprot))))
`})}),`
`,(0,c.jsx)(t.p,{children:`The exact printed shape follows the language description; this is an illustration.`}),`
`,(0,c.jsx)(t.h2,{id:`the-language-is-data`,children:`The language is data`}),`
`,(0,c.jsx)(t.p,{children:`One description declares the kinds, where each may sit, the id policy, the params (type, default, bounds, docs) and the
refs. Everything else is derived from it, so nothing is written twice:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`validation, reporting every issue with a stable code and a hint;`}),`
`,(0,c.jsx)(t.li,{children:`defaults;`}),`
`,(0,c.jsx)(t.li,{children:`the builder's TypeScript types;`}),`
`,(0,c.jsx)(t.li,{children:`these docs' reference pages, and the agent skill.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`the-builder`,children:`The builder`}),`
`,(0,c.jsx)(t.p,{children:`Most specs are written with the typed builder rather than by hand. Its types come from the language description, so a
kind in the wrong place or a wrong param is a type error where it is written. It produces the same tree a reader would.`}),`
`,(0,c.jsx)(t.h2,{id:`versions`,children:`Versions`}),`
`,(0,c.jsx)(t.p,{children:`The language has one version. Older specs are migrated by explicit functions; a newer major version is refused with an
issue. A kind the reader does not know, from a newer minor version or a missing extension, is kept, reported and
skipped, or drawn as its fallback.`}),`
`,(0,c.jsx)(t.h2,{id:`patches`,children:`Patches`}),`
`,(0,c.jsxs)(t.p,{children:[`A spec changes only by patches: `,(0,c.jsx)(t.code,{children:`set`}),`, `,(0,c.jsx)(t.code,{children:`unset`}),`, `,(0,c.jsx)(t.code,{children:`insert`}),`, `,(0,c.jsx)(t.code,{children:`remove`}),`, `,(0,c.jsx)(t.code,{children:`move`}),`, each naming a node by address. A batch is
all or nothing and returns its inverse, so undo comes for free. `,(0,c.jsx)(t.code,{children:`diff(a, b)`}),` is the patch from `,(0,c.jsx)(t.code,{children:`a`}),` to `,(0,c.jsx)(t.code,{children:`b`}),`.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};