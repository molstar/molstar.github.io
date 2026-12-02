import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Structure syncing`}),`
`,(0,c.jsx)(t.h1,{id:`structure-syncing`,children:`Structure syncing`}),`
`,(0,c.jsx)(t.p,{children:`A sequence view beside a structure viewer: hover, selection and focus cross both ways, and a track's colors can be
painted onto the structure. Syncing is not part of the viewer: the viewer publishes its events and takes commands as it
does for any application, and Seq* adds a small library on top. Neither viewer imports the other.`}),`
`,(0,c.jsx)(t.h2,{id:`translation`,children:`Translation`}),`
`,(0,c.jsxs)(t.p,{children:[`Pure functions carry Seq*'s locations onto the `,(0,c.jsx)(t.strong,{children:`units`}),` of a complex (a chain instance, a ligand) and back, through
the maps. They give the application the facts it needs to speak its viewer's language (MolViewSpec selectors, Mol*'s
loci): chain, operator, observed residues and author numbering. Unobserved residues are never sent, and a selection too
large to send residue by residue becomes whole units. They run without a viewer, in Node too.`]}),`
`,(0,c.jsx)(t.h2,{id:`wiring`,children:`Wiring`}),`
`,(0,c.jsxs)(t.p,{children:[`One helper, `,(0,c.jsx)(t.code,{children:`linkStructure(viewer, side)`}),`, connects a viewer to the application's few callbacks (highlight, select,
focus, and the structure viewer's own events) and returns a function that disconnects them. It keeps the two sides from
echoing each other, sends a dragged selection at most once a frame, and clears both when either goes away.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Hover`}),` lights the same residues in both views. Hovering one copy in 3D lights that chain and its reference
sequence, never the sibling copies.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Selection`}),` made in 3D replaces the sequence selection and pans to it, keeping the zoom.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Focus`}),`: a double-click moves the camera, and back and forward bring it along, on one clock.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Color by this track`}),` is an action the application adds to a track's header: Seq* returns the track's colors as
runs on the units, and the application builds its viewer's state from them.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`two-maps-of-one-chain`,children:`Two maps of one chain`}),`
`,(0,c.jsxs)(t.p,{children:[`A reference sequence can reach a chain through SIFTS and through an alignment at once; a map onto one chain a data
source describes waits for that description, then joins. Each map may carry a `,(0,c.jsx)(t.strong,{children:`priority`}),`: the higher-ranked one is
taken everywhere. A section may name the map it goes `,(0,c.jsx)(t.strong,{children:`via`}),`, so a figure can compare both side by side. A path is
ranked by its maps' priorities, weakest first, so a map both paths share never hides the rivals. Equal priorities stay
ambiguous and are reported, never chosen silently; a `,(0,c.jsx)(t.code,{children:`via`}),` that names a map off every path the section takes (its
layers', and what its hover, selection and focus project) is a warning, so a structure section with no layers of its own
still uses its `,(0,c.jsx)(t.code,{children:`via`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`in-the-storybook`,children:`In the Storybook`}),`
`,(0,c.jsxs)(t.p,{children:[`The structure viewer here is a small fake: each chain instance a row of residue cells (the dashed gaps are residues the
entry has no atoms for, a ligand a chip, copies their own rows), a grammar of its own (hover; click selects;
Cmd/Ctrl+click toggles; Esc clears; double-click focuses; "Select chain" and "Within 5 Å" select what no sequence did),
a camera frame that a focus moves over the time it was given, and an optional latency on what it tells. Its structure is
its own recorded chain table, read from the mmCIF apart from anything of Seq*, and its state is MolViewSpec, validated
before it is taken. Its adapter, the host's, is the one place that knows both vocabularies: it joins `,(0,c.jsx)(t.code,{children:`structureFacts`}),`
against the table once and gives `,(0,c.jsx)(t.code,{children:`linkStructure`}),` its side. A real 3D viewer will use the same library and the same
tests.`]}),`
`,(0,c.jsxs)(t.p,{children:[`The stories, each with a headless twin on a fake clock:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--hover-both-ways`,children:`Hover both ways`}),` (and
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--hover-with-latency`,children:`with latency`}),`: a late message never takes the hover from
the pointer), `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--selection-both-ways`,children:`Selection both ways`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--focus-and-back`,children:`Focus and back`}),` on 1FIN,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--chain-maps`,children:`Chain maps`}),` (SIFTS against a shifted alignment, by `,(0,c.jsx)(t.code,{children:`priority`}),` and
`,(0,c.jsx)(t.code,{children:`via`}),`) and `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--color-by-this-track`,children:`Color by this track`}),` (a host's header entry).`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};