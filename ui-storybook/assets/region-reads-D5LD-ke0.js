import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Region reads`}),`
`,(0,c.jsx)(t.h1,{id:`region-reads`,children:`Region reads`}),`
`,(0,c.jsxs)(t.p,{children:[`Pairs, grids and matrices are read `,(0,c.jsx)(t.strong,{children:`by region`}),`, as ranges and values are: a source answers a region at a level, the
store keeps the tiles, a layer draws what is in view. Cost follows pixels, never the data: a Hi-C of a genome, a synteny
of two genomes, thousands of links and a cohort's genotypes each read what the screen can show.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-answer-shapes`,children:`The answer shapes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pairs`}),`: a list (each row two ends, an `,(0,c.jsx)(t.code,{children:`id`}),` or `,(0,c.jsx)(t.code,{children:`row`}),` that names it once across tiles) at the items' level, bin pairs
(each bin pair its count, by relative strand, by `,(0,c.jsx)(t.code,{children:`category`}),` when the source says) at coarser ones. A request finds a
pair from either end; a sided source (two genomes, a name listed once a side) is read by side.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A grid`}),`: dense or sparse 2D tiles of the same level on both axes (`,(0,c.jsx)(t.code,{children:`RegionRequest.y`}),`), a symmetric grid served once
at or above its diagonal and mirrored by the reader (Hi-C), counts summed or scores averaged going coarser.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A matrix`}),`: items × states, an item a variant or a CpG at its own extent, a code (genotype) or a value (NaN missing)
a cell; a coarse level a bin's majority class and its share, or its mean.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Keyed rows`}),`: records by key, for results that are no places.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`A source that serves one level (level 1) gets the others from the store's `,(0,c.jsx)(t.strong,{children:`summaries`}),` (a pairs pyramid, grid levels,
and for a grid of several chromosomes a whole-assembly level cut from the blocks' planes), bounded in bytes.`]}),`
`,(0,c.jsx)(t.h2,{id:`what-a-view-reads`,children:`What a view reads`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Pairs`}),`: bin pairs at a couple of device pixels, always; the items once the bin pairs in view sum to at most 4,096
(a gate with hysteresis: shown, they are kept to 1.25 times that, so a pan at the threshold never flips). A bin pair
is one arc stroked by its count, its hover naming both bins, never a pair.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A grid`}),`: the finest level whose bin is at least a device pixel, in tiles of 256 bins and a ring of tiles round the
view. A tile not loaded draws the coarser one held under it, else a pending rect, and the plot's box never moves.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A matrix`}),`: a row a state in the band, an item a rect at its extent, `,(0,c.jsx)(t.strong,{children:`a long deletion one solid bar`}),` across the
SNVs it covers with the short ones over it; zoomed out a bin's majority class, its share the colour's strength. The
states are named in the label column (a row 8 px or more) as an alignment's rows are, a missing value is the missing
colour (never the ramp's low end), and a hover reads `,(0,c.jsx)(t.code,{children:`Sample S11 · 0/1 (heterozygous)`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`On a ring`}),`: a matrix's states are thin rings, an image drawn as runs (at most a run a device column a ring), so the
SVG is paths, never a picture.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Nothing in view`}),` is no arc and no placeholder; pending is the hatched band; a layer whose wants pass the store's
bounds says "Zoom in to read: ⌘/Ctrl+scroll, or +".`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`stories`,children:`Stories`}),`
`,(0,c.jsx)(t.p,{children:`Generated in the examples (small, seeded, no file read), answered after a delay on the store's clock, the coarse levels
first, each the canvas and the SVG of one view, light and dark by the toolbar's theme:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Pairs: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-pairs--zoomed-in`,children:`zoomed in`}),` (a synteny alignment between two
assemblies in one section, items as arcs), `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-pairs--zoomed-out`,children:`zoomed out`}),`
(12,000 links, bin pairs by count, held and as a BEDPE one picture: the pairs level),
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-pairs--on-a-ring`,children:`on a ring`}),` (the genome ring: chords between a toy assembly's
chromosomes)`]}),`
`,(0,c.jsxs)(t.li,{children:[`Hi-C: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-hi-c--by-region`,children:`by region`}),` (a pending tile drawn coarse, then sharp),
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-hi-c--over-the-genome`,children:`over the genome`}),` (an assembly's blocks on both axes,
read by block pair)`]}),`
`,(0,c.jsxs)(t.li,{children:[`Matrix: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-matrix--samples-by-positions`,children:`samples by positions`}),` (40 samples, a
long deletion solid), `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-matrix--on-a-ring`,children:`on a ring`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-matrix--methylation-with-missing-values`,children:`methylation with values missing`})]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-zoom-in--zoom-in-to-read`,children:`Zoom in to read`}),`: the waiting band, and links with
nothing in view`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`not-yet`,children:`Not yet`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Over an assembly, a grid reads by block pair at every zoom: the whole-assembly level cut into block pairs (one want
for the section at the fit) is not read yet.`}),`
`,(0,c.jsxs)(t.li,{children:[`Held links over an assembly's blocks bin by device column past the gate, not by the pairs level (a BEDPE file is: the
`,(0,c.jsx)(t.code,{children:`bed`}),` runtime serves its `,(0,c.jsx)(t.code,{children:`pairs`}),` by region and its bin pairs by level).`]}),`
`,(0,c.jsxs)(t.li,{children:[`The matrix's state header (the `,(0,c.jsx)(t.code,{children:`order`}),` and `,(0,c.jsx)(t.code,{children:`hidden`}),` of a state) is listed, not built; its names are in the label
column.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};