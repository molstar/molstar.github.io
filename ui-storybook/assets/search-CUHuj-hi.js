import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Search`}),`
`,(0,c.jsx)(t.h1,{id:`search`,children:`Search`}),`
`,(0,c.jsx)(t.p,{children:`A reader looks for a motif: a restriction site on a plasmid, a primer on a genome, a glycosylation motif in a protein.
The matchers also read the rows of an alignment, but the viewer's search covers letters layers only. Every hit is lit in
the view, a count says where the reader is ("2 of 14"), keys step through the hits, and the hits can be kept as a set to
come back to.`}),`
`,(0,c.jsx)(t.h2,{id:`the-librarys-part-and-the-applications`,children:`The library's part and the application's`}),`
`,(0,c.jsx)(t.p,{children:`Search is application-level work on a base built for it. The library runs the matchers and holds the result: the query,
the hits, the current hit and the status, with commands to run, step, go to a hit, clear and save. The search box and a
results list are the application's: these stories use a small box built only on the public surface, to show that the
surface is enough.`}),`
`,(0,c.jsx)(t.h2,{id:`three-matchers`,children:`Three matchers`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`IUPAC`}),` (the default): a pattern letter stands for its set (`,(0,c.jsx)(t.code,{children:`R`}),` is A or G, `,(0,c.jsx)(t.code,{children:`N`}),` any base; on proteins `,(0,c.jsx)(t.code,{children:`X`}),` any
residue, `,(0,c.jsx)(t.code,{children:`B`}),` D or N, `,(0,c.jsx)(t.code,{children:`Z`}),` E or Q, `,(0,c.jsx)(t.code,{children:`J`}),` I or L). A sequence's own ambiguity letter is a hit only where every base it may
be is allowed: a site reported on a run of `,(0,c.jsx)(t.code,{children:`N`}),` is not a site.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Exact`}),`: each letter itself.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Regular expression`}),`: letters, `,(0,c.jsx)(t.code,{children:`.`}),`, classes, groups, alternation and repeats, never backreferences or lookaround. It
runs in time linear in the letters whatever the pattern, so a pattern from a link can never hang the page.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`All three ignore case (a genome's lowercase is soft-masking), treat U as T on nucleotides, skip an alignment's gaps,
search both strands of a nucleotide sequence (a site the same on both strands is one hit), and find a hit across a
circle's origin.`}),`
`,(0,c.jsx)(t.h2,{id:`what-is-searched-and-what-is-shown`,children:`What is searched, and what is shown`}),`
`,(0,c.jsx)(t.p,{children:`The whole of every sequence the view draws, not only what is in view, or what the search is limited to (an address, or
the selection). Hits are a highlight of their own (a tint) and the current hit an outline of the same color; they light
linked sections as any highlight does (a protein's hits on its gene). Stepping reveals a hit, panning only; the view's
Back returns. The selection stays the reader's.`}),`
`,(0,c.jsx)(t.h2,{id:`bounded-and-said`,children:`Bounded and said`}),`
`,(0,c.jsx)(t.p,{children:`Every bound is checked before the work it sizes: a pattern's length, a regular expression's size, the letters a run
reads, the work it takes and the hits it holds. Past the hits it holds the count goes on, so "182,331 hits" tells the
reader to narrow the pattern rather than showing a quiet 10,000.`}),`
`,(0,c.jsx)(t.h2,{id:`keys`,children:`Keys`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`Mod+G`}),` and `,(0,c.jsx)(t.code,{children:`F3`}),` step to the next hit, with Shift to the previous one, while the view has the focus; `,(0,c.jsx)(t.code,{children:`Mod+F`}),` stays the
browser's or the host's own box.`]}),`
`,(0,c.jsx)(t.h2,{id:`stories`,children:`Stories`}),`
`,(0,c.jsx)(t.p,{children:`The p53 example's "Search" story and a plasmid story (a site across the origin, on both strands), each driven by the
stories' box.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};