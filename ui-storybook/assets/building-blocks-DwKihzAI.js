import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Building blocks`}),`
`,(0,c.jsx)(t.h1,{id:`building-blocks`,children:`Building blocks`}),`
`,(0,c.jsx)(t.p,{children:`The nouns of the language. They are the first proposal: names may still change until the first examples run.`}),`
`,(0,c.jsx)(t.h2,{id:`data`,children:`Data`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Spec`}),`: the root. Data is defined once; views refer to it.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Coordinate system`}),`: where positions live. A system has a length (or is open, for a streamed genome), may be cyclic,
and has an alphabet when it carries letters. Positions are indices, 0-based; ranges are half-open. Labels (residue
numbers, insertion codes, chromosome names) are converted at the edge.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Structure`}),`: a chain instance of a structure is a system too. Its residues are keyed by the structure's numbering
and flagged observed or not. A structure runtime (Mol*) binds it to atoms.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Sequence`}),`: a system with letters (a protein, a nucleic acid, a chromosome), shared by its `,(0,c.jsx)(t.strong,{children:`units`}),` (chains,
copies, haplotypes). Units are grouped by a `,(0,c.jsx)(t.strong,{children:`complex`}),`. A location on one unit never reaches another unit through the
sequence they share.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Map`}),`: a directed relation between two systems. Three questions are answered separately.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Kind`}),`, what it means:`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`identity`}),`;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`offset`}),`;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`numbering`}),` (Kabat, IMGT, labels);`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`segments`}),`;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`pairwise`}),` (a CIGAR);`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`alignment`}),` (a row onto columns);`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`codon`}),` (exons and a strand);`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`structure`}),` (a sequence onto a chain's residues, like SIFTS).`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Sourcing`}),`, where it comes from:`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`inline, in the kind's compact form;`}),`
`,(0,c.jsx)(t.li,{children:`a source, read by region;`}),`
`,(0,c.jsx)(t.li,{children:`computed by a runtime the application provides. A codon map computed from a gene model is still a codon map.`}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Encoding`}),`, how it is held, the cheapest that works:`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`implicit (arithmetic);`}),`
`,(0,c.jsx)(t.li,{children:`runs (a 400-residue protein on 5 exons is 5 runs);`}),`
`,(0,c.jsx)(t.li,{children:`expanded per position, only for the region asked.`}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Direction (+1 or −1) is part of every run, so an inversion, a reverse-strand gene and a protein on its codons are one
mechanism.`}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Path and projection`}),`: maps compose into paths, and a location is carried along the shortest unambiguous path.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Alignment`}),`: rows, each with its map onto a columns system named by the alignment, so one file of many families says
whose columns each record is on.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Annotation`}),`: data on a system, in one of six shapes:`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ranges`}),`: intervals with fields;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`values`}),`: a number per position or bin;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`pairs`}),`: two locations, possibly on two systems;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`matrix`}),`: a value per row and position;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`grid`}),`: a value per pair of positions;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`rows`}),`: keyed records.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`It reads from a `,(0,c.jsx)(t.strong,{children:`source`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Location`}),`: a set of ranges on one system, or of rects over two axes (a dot plot's, an alignment block's). It is
what a query returns, what hover and selection hold, and what focus names.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Query`}),`: a small composable language whose result is a location. It has generators, modifiers (by label, expand,
onto another system), filters and combinators.`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`views`,children:`Views`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`View`}),`: sections laid out as tracks or as text, opening on a `,(0,c.jsx)(t.strong,{children:`focus`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Section`}),`: one axis (a system, or a piece of one: a range, reversed, with gaps collapsed) and its `,(0,c.jsx)(t.strong,{children:`tracks`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Track`}),`: a stack of `,(0,c.jsx)(t.strong,{children:`layers`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Layer`}),`: one way of drawing one annotation, or the letters: `,(0,c.jsx)(t.code,{children:`letters`}),`, `,(0,c.jsx)(t.code,{children:`ranges`}),`, `,(0,c.jsx)(t.code,{children:`values`}),`, `,(0,c.jsx)(t.code,{children:`pairs`}),`, `,(0,c.jsx)(t.code,{children:`matrix`}),`,
`,(0,c.jsx)(t.code,{children:`logo`}),`, `,(0,c.jsx)(t.code,{children:`ruler`}),`, …. Each layer type declares its fallback, the simpler layer a reader without it draws instead.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Theme`}),`: how a channel (color, size) is computed. It can be uniform, from a field's values (a palette, binned or
continuous, over a domain that may be left open to the data in view), from threshold rules, or from a named scheme.
Themes are data, never code.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Snapshot`}),`: a named patch over the spec, such as a story's step or a bookmark.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Issue`}),`: `,(0,c.jsx)(t.code,{children:`{ code, severity, path, message, hint }`}),`, with a stable code, from every pass. Issues are reported, not
thrown.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`how-they-fit`,children:`How they fit`}),`
`,(0,c.jsx)(t.p,{children:`The Composition page shows the levels these nouns live in, and the IRs a spec compiles to.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};