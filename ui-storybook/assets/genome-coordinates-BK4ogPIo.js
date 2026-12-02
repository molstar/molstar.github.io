import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Genome coordinates`}),`
`,(0,c.jsx)(t.h1,{id:`genome-coordinates`,children:`Genome coordinates`}),`
`,(0,c.jsxs)(t.p,{children:[`A genome is an `,(0,c.jsx)(t.strong,{children:`assembly`}),`: its sequences, named, ordered, with their aliases. A section `,(0,c.jsx)(t.code,{children:`of`}),` an assembly shows its
chromosomes as `,(0,c.jsx)(t.strong,{children:`blocks`}),` end to end, in a row or on a ring; a section `,(0,c.jsx)(t.code,{children:`of`}),` a list of assemblies shows each as a
`,(0,c.jsx)(t.strong,{children:`group`}),`. A position is always a system's, whatever a block's direction or scale: nothing stored or exported is in
display order or in display units.`]}),`
`,(0,c.jsx)(t.h2,{id:`a-direction-and-a-scale-per-block`,children:`A direction and a scale per block`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`block.direction`})}),`: `,(0,c.jsx)(t.code,{children:`section`}),` (the default) or `,(0,c.jsx)(t.code,{children:`reversed`}),`, against the section's direction, so `,(0,c.jsx)(t.code,{children:`section.reverse`}),`
turns every block (the block order is kept). A reversed block's ruler counts down, its label carries the mark
(`,(0,c.jsx)(t.code,{children:`chr4 ←`}),`), its letters are complemented under `,(0,c.jsx)(t.code,{children:`auto`}),`, and on a ring it runs counterclockwise within its arc.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`block.scale`})}),`: its display units are its positions times its scale, so a region takes more of the row or the
circle. Its label says so (`,(0,c.jsx)(t.code,{children:`chr17 ×10`}),`) and its ruler counts its own positions at its own density.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`An inversion between genomes`}),` is a block cut at its edges and reversed: B in A's order is explicit blocks (the
builder's `,(0,c.jsx)(t.code,{children:`colinearBlocks`}),`), exported as drawn. A direction per piece inside one block stays open.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`gaps-at-scale-and-runs`,children:`Gaps at scale, and runs`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`One rule for rows and rings`}),`: the gaps in view share at most a quarter of the length, each at most the layout's gap
(12 px; 1° on a ring), so at 3,000 blocks a ring's gaps are 0.03° each and three quarters of the circle stays
positions. A gap between two assemblies is wider (3 block gaps; 4° on a ring), taken first.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Small blocks run together`}),`: consecutive blocks each narrower than 2 px are one band ("2,976 contigs"), no gaps
inside. Inside a run a block is still read and drawn while it is a device pixel wide; under that its stretch shows the
run's band alone. Runs are found again on a zoom, never on a pan.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`places-and-units`,children:`Places and units`}),`
`,(0,c.jsxs)(t.p,{children:[`Each section of blocks keeps an index of the blocks that show a system, so a position on a system has its `,(0,c.jsx)(t.strong,{children:`places`}),`:
every block that shows it (overlapping blocks: each). A viewport, a history step, a saved view and an export's viewport
carry `,(0,c.jsx)(t.code,{children:`{ system, position }`}),` ends, never units. Two sections with equal block lists (a ring of the genome and its linear
detail) follow each other by identity; unequal lists do not follow.`]}),`
`,(0,c.jsx)(t.h2,{id:`a-hue-per-block`,children:`A hue per block`}),`
`,(0,c.jsxs)(t.p,{children:[`Every mark on a block has the built-in fields `,(0,c.jsx)(t.code,{children:`block`}),` (its label) and `,(0,c.jsx)(t.code,{children:`system`}),` (its sequence's name). A categorical
theme over them takes the section's blocks in order as its domain (over an assembly its names in its order, before any
`,(0,c.jsx)(t.code,{children:`include`}),`), so a sequence has one hue on every section of its assembly.`]}),`
`,(0,c.jsx)(t.h2,{id:`stories`,children:`Stories`}),`
`,(0,c.jsx)(t.p,{children:`Toy assemblies generated in the story, each the canvas and the SVG of one view, light and dark by the toolbar's theme:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--one-assembly-in-a-row`,children:`One assembly in a row`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--one-assembly-on-a-ring`,children:`One assembly on a ring`}),`, its linear detail
following its window`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--two-assemblies-on-one-ring`,children:`Two assemblies on one ring`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--b-in-as-order`,children:`B in A's order`}),`, an inverted block reversed and a scaled
block`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--three-thousand-contigs`,children:`3,000 contigs`}),` in runs, on a ring and in a row`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`navigators-and-the-viewer`,children:`Navigators and the viewer`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`A navigator over blocks`}),`: with no `,(0,c.jsx)(t.code,{children:`system`}),` over a section of blocks, or `,(0,c.jsx)(t.code,{children:`system`}),` an assembly, it draws the genome's
blocks; its window is the section's, carried by `,(0,c.jsx)(t.code,{children:`{ system, position }`}),` (one window over a gap). A click on a
chromosome is a jump there, a double-click fits it (again: the whole); zoomed in, the zoom strip shows the chromosome
holding the window. The readout and the slider name the block and the assembly
(`,(0,c.jsx)(t.code,{children:`chr17: 7,668,402–7,687,550 of GRCh38`}),`).`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`navigator.switch: include`})}),`: a click on a chromosome shows it alone on the bound section (a ring of one chromosome
is the genome's ring with `,(0,c.jsx)(t.code,{children:`include`}),` patched: one undo step); Home shows every one again.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`The square`}),`: a navigator on both axes over blocks × blocks, the chromosome pairs a lattice, the window one
rectangle. What its cells hold (pairs by block, a contact map's tiles by block pair) is region reads'.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`The square's way home`}),`: a muted line under the square names its gestures ("Drag to move · drag an edge to resize ·
double-click for the whole genome"; `,(0,c.jsx)(t.code,{children:`navigator.squareHint: false`}),`, or `,(0,c.jsx)(t.code,{children:`hint: false`}),` on the mounted part, leaves it
out). A double-click anywhere on the square, and 0 on its focus, show the whole genome (every block, one history step,
nothing when all are shown); Back returns the window before. While the links load the square shows the pending hatch
with "Loading…", and on a failure the issue's text, as the ring's hole says it. A contact map's cell card reads in
bases (`,(0,c.jsx)(t.code,{children:`chr1 88.5–89.0 Mb × chr1 86.5–87.0 Mb`}),`, its value), never bin indices.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`The viewer`}),`: `,(0,c.jsx)(t.code,{children:`navigate.acrossBlocks`}),` (`,(0,c.jsx)(t.code,{children:`cross`}),`, or `,(0,c.jsx)(t.code,{children:`stop`}),`: one chromosome at a time); `,(0,c.jsx)(t.code,{children:`block.next`}),`, `,(0,c.jsx)(t.code,{children:`block.previous`}),`
(Alt+PageDown, Alt+PageUp); `,(0,c.jsx)(t.code,{children:`block.reverse`}),` and `,(0,c.jsx)(t.code,{children:`section.include`}),` from a block's menu ("Reverse", "Show only", "Show
all"); the keyboard cursor crosses into the next block (EC-154, amended); a drag across blocks selects each block's
shown positions; the view's history keeps `,(0,c.jsx)(t.code,{children:`{ system, position }`}),`; a run's hover names its block ("one of 2,841"); the
locus box falls back to a source's gene names.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--a-chromosome-at-a-time`,children:`A chromosome at a time`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--the-square`,children:`The square over blocks × blocks`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--a-ring-that-switches`,children:`A ring that switches`})}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--a-bed-over-the-assembly`,children:`A BED over the assembly`}),`: one file over every
chromosome, its names mapped by the names rule, each block reading its own sequence`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--cytobands-over-the-genome`,children:`Cytobands over the genome`}),`: hg38's bands on
every chromosome and as the ideogram navigator`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--links-written-in-the-spec`,children:`Links written in the spec`}),`: a chord ring,
each row naming its two chromosomes (`,(0,c.jsx)(t.code,{children:`a_name`}),`, `,(0,c.jsx)(t.code,{children:`b_name`}),`)`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-coordinates--a-matrix-written-in-the-spec`,children:`A matrix written in the spec`}),`: two
chromosomes' items, `,(0,c.jsx)(t.code,{children:`name`}),` each one's chromosome`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Data over an assembly is read by sequence: a block reads its own sequence's rows (inline rows split by their `,(0,c.jsx)(t.code,{children:`target`}),`,
or by `,(0,c.jsx)(t.code,{children:`a_name`}),`/`,(0,c.jsx)(t.code,{children:`b_name`}),`, `,(0,c.jsx)(t.code,{children:`x_name`}),`/`,(0,c.jsx)(t.code,{children:`y_name`}),`, `,(0,c.jsx)(t.code,{children:`name`}),` for pairs, grids and matrices; a source by region under the names it
lists). Not yet built: the square's cells (region reads) and its grips; a navigator over a list of assemblies; the
whole-assembly level cut into block pairs.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};