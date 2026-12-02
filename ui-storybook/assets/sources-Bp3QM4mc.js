import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Sources`}),`
`,(0,c.jsx)(t.h1,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`A spec says what its data is, so it opens anywhere. The viewer reads one thing.`}),`
`,(0,c.jsx)(t.h2,{id:`a-source-names-its-data-in-the-datas-own-terms`,children:`A source names its data in the data's own terms`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`its `,(0,c.jsx)(t.strong,{children:`format`}),`: `,(0,c.jsx)(t.code,{children:`fasta`}),`, `,(0,c.jsx)(t.code,{children:`bigwig`}),`, `,(0,c.jsx)(t.code,{children:`2bit`}),`, `,(0,c.jsx)(t.code,{children:`vcf`}),`, …, or `,(0,c.jsx)(t.code,{children:`seq`}),` for data already in the protocol's shape;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`where`}),` it is: a `,(0,c.jsx)(t.code,{children:`uri`}),`, plus an `,(0,c.jsx)(t.code,{children:`index`}),` when the format has one, or an inline `,(0,c.jsx)(t.code,{children:`value`}),`;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`what the format does not say`}),`: the assembly's identifiers, which column is which field.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`The spec is complete without host code.`}),`
`,(0,c.jsx)(t.h2,{id:`one-protocol`,children:`One protocol`}),`
`,(0,c.jsx)(t.p,{children:`An opened source answers two questions:`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`What do you cover?`}),` Its sequences and their lengths, or the region it can serve.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Give me this region at this level of detail.`}),` The answer comes as typed tables in the model's own shapes:
sequences, ranges, values, pairs, matrix, grid, rows.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Small inline data goes through the same protocol, so there is one path.`}),`
`,(0,c.jsx)(t.h2,{id:`a-runtime-per-format`,children:`A runtime per format`}),`
`,(0,c.jsxs)(t.p,{children:[`A `,(0,c.jsx)(t.strong,{children:`runtime`}),` turns one format into the protocol. The application provides the runtimes it wants.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`The core ships the protocol, the `,(0,c.jsx)(t.code,{children:`seq`}),` format and the small text formats (FASTA, alignments, tables, Newick).`]}),`
`,(0,c.jsx)(t.li,{children:`Indexed and binary genome formats are runtimes an application adds.`}),`
`,(0,c.jsx)(t.li,{children:`A source whose format has no runtime is unavailable, with an issue; the rest of the spec still opens.`}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{children:` spec: source { format: "bigwig", uri, … }
                 │
                 ▼
 application: runtime for bigwig ──▶ one protocol ──▶ model ──▶ view
`})}),`
`,(0,c.jsx)(t.h2,{id:`nothing-depends-on-knowing-all-the-data`,children:`Nothing depends on knowing all the data`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`A value domain left open means `,(0,c.jsx)(t.strong,{children:`the data in view`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`A category the theme does not list takes a color from a stable hash of its value.`}),`
`,(0,c.jsx)(t.li,{children:`Lengths come from the source's answer about what it covers.`}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`So a reader that fetches by region draws the same picture as one that loaded everything.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};