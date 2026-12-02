import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/The axis`}),`
`,(0,c.jsx)(t.h1,{id:`the-axis`,children:`The axis`}),`
`,(0,c.jsx)(t.p,{children:`A section lays out one coordinate system across the page: its axis. The axis has a direction, may carry another system's
letters through a map, and may hide stretches such as introns. Hit-testing, selection, follow, focus, the view's history
and the export all read positions through it, so what is drawn, what is hit and what is exported agree.`}),`
`,(0,c.jsx)(t.h2,{id:`direction`,children:`Direction`}),`
`,(0,c.jsxs)(t.p,{children:[`A section's `,(0,c.jsx)(t.code,{children:`direction`}),` is the writer's choice, never read off its layers:`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Value`}),(0,c.jsx)(t.th,{children:`Reads`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`genomic`})}),(0,c.jsx)(t.td,{children:`positions count up left to right (the default for a section that follows nothing)`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`reversed`})}),(0,c.jsx)(t.td,{children:`positions count down`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`follow`})}),(0,c.jsx)(t.td,{children:`along its leader: a minus-strand gene following its protein reads N to C (a follower's default)`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`{ along }`})}),(0,c.jsx)(t.td,{children:`along a named system: a gene section reading along its protein`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`A reversed axis says so: the ruler counts down and the section's label carries a direction mark, in the export too
(`,(0,c.jsx)(t.code,{children:`axis.directionMark`}),`; a host whose own chrome says it sets `,(0,c.jsx)(t.code,{children:`none`}),`).`]}),`
`,(0,c.jsxs)(t.li,{children:[`A ruler labels in bp, kb or Mb when its layer says `,(0,c.jsx)(t.code,{children:`units: bases`}),` (decided 2026-11-19); by default it prints the
number as its numbering labels it.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Where a numbering does not reach (an antibody chain's constant domain under Kabat), the ruler says "not numbered" in a
muted, dashed line (`,(0,c.jsx)(t.code,{children:`unnumbered: mark`}),`, decided 2026-11-19), or labels the run by a fallback numbering in the muted
style (`,(0,c.jsx)(t.code,{children:`unnumbered: fallback`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`A ruler labels an insertion beside its residue's number wherever it clears what is drawn, even a label wider than its
position (112.1 beside 112 at the closest zoom): the round values first, then the insertions nearest one (decided by
the author, 2026-11-20).`}),`
`,(0,c.jsxs)(t.li,{children:[`Letters read against their strand on screen show as their complement by default (`,(0,c.jsx)(t.code,{children:`complement: auto`}),`); `,(0,c.jsx)(t.code,{children:`always`}),` and
`,(0,c.jsx)(t.code,{children:`never`}),` are the writer's. A protein is never complemented, and the stored letters are what search and status read.`]}),`
`,(0,c.jsx)(t.li,{children:`Navigation is in display order, whatever the direction: a drag, the wheel and the arrows move what is on screen the
way the hand goes.`}),`
`,(0,c.jsxs)(t.li,{children:[`A direction that cannot be resolved is reported and the section reads `,(0,c.jsx)(t.code,{children:`genomic`}),`; a path with runs both ways reads in
the direction of most of its length.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`pieces-collapsed-introns`,children:`Pieces: collapsed introns`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`pieces`}),` says what part of the system a section shows: `,(0,c.jsx)(t.code,{children:`whole`}),` (the default, for every section), `,(0,c.jsx)(t.code,{children:`coding`}),` (the coding
runs of a codon map), a ranges node, or a list of them (two isoforms' exons). `,(0,c.jsx)(t.code,{children:`pad`}),` keeps a few positions each side of
every piece (splice sites).`]}),`
`,(0,c.jsxs)(t.li,{children:[`Where pieces leave positions hidden, a `,(0,c.jsx)(t.strong,{children:`break`}),` is drawn: a hairline across the section and a notch on the axis edge,
zero width on every layout, rings included. Its hover names the hidden length and how many items it hides.`]}),`
`,(0,c.jsx)(t.li,{children:`What a break hides is not lost: items wholly inside it draw one tick on the break, and a selection or hover there
lights the break.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`section.collapse`}),` (Shift+C) toggles a section between `,(0,c.jsx)(t.code,{children:`whole`}),` and its `,(0,c.jsx)(t.code,{children:`collapsed`}),` form; `,(0,c.jsx)(t.code,{children:`section.reverse`}),` (Shift+R)
flips its direction. Each is one edit of the spec, one undo step. Expanding a single intron is not offered: the export
would then differ from the screen.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`letters-through-a-path`,children:`Letters through a path`}),`
`,(0,c.jsxs)(t.p,{children:[`A section can carry another system's letters when the path pairs positions one to one (an alignment row, an offset) or a
residue to a codon. So a gene section can show its protein's letters, each residue three nucleotides wide, a codon split
by an intron drawn in each part. Three-letter codes show where the narrowest part has room (`,(0,c.jsx)(t.code,{children:`code: auto`}),`), and a residue
its codon does not translate to is drawn in the conflict color. Other paths (a nucleotide on a protein's axis) are
refused with the reason.`]}),`
`,(0,c.jsx)(t.h2,{id:`what-reads-the-axis`,children:`What reads the axis`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Selection`}),`: a click on a residue selects the residue, projected onto its codon. A drag across a break selects only
the positions shown (`,(0,c.jsx)(t.code,{children:`selection.acrossBreaks: shown`}),`; `,(0,c.jsx)(t.code,{children:`span`}),` adds the hidden stretch).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The cursor`}),` moves by a codon on a residue row, and announces a break it crosses.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Follow`}),`, both ways: a gene following its protein on `,(0,c.jsx)(t.code,{children:`coding`}),` pieces moves exactly three units a residue, so it
never crosses a hidden intron; moving the follower moves its leader.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Focus`}),` on something wholly hidden moves to its break and says why.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`History`}),`: back and forward land on the same positions whether the axis changed or not: a step is restored by
position, clamped to what is drawn, never dropped. Changing the direction or the pieces is an edit, so undo returns
it.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Export`}),`: the SVG is the canvas's picture, and an export's viewport may be given in positions.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`one-axis-for-a-protein-and-its-gene`,children:`One axis for a protein and its gene`}),`
`,(0,c.jsxs)(t.p,{children:[`The figure "the protein and its gene under each other" is one gene section with the protein's letters and tracks through
the codon map, written `,(0,c.jsx)(t.code,{children:`direction: { along: p53 }`}),` and `,(0,c.jsx)(t.code,{children:`pieces: coding`}),`. The two-section view, the gene following the
protein, stays beside it.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};