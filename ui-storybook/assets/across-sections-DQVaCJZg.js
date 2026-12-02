import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Across sections`}),`
`,(0,c.jsx)(t.h1,{id:`across-sections`,children:`Across sections`}),`
`,(0,c.jsxs)(t.p,{children:[`A `,(0,c.jsx)(t.strong,{children:`bridge`}),` joins two neighbouring sections of a view: a band between them whose `,(0,c.jsx)(t.code,{children:`pairs`}),` layers draw each pair as a
`,(0,c.jsx)(t.strong,{children:`ribbon`}),` from its extent on the upper section to its extent on the lower. Two genomes stacked with their alignment
between them is synteny; three stacked with two bridges is a chain. A bridge has no axis of its own: it is drawn from
its sides, and moving it moves them.`]}),`
`,(0,c.jsx)(t.h2,{id:`what-a-bridge-is`,children:`What a bridge is`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`bridge`})}),` under a view: `,(0,c.jsx)(t.code,{children:`a`}),` and `,(0,c.jsx)(t.code,{children:`b`}),` its two sections (neighbours in the stack, each a row of tracks: a ring, a text
or a grid is no side), `,(0,c.jsx)(t.code,{children:`label`}),` (else "a to b"), `,(0,c.jsx)(t.code,{children:`height`}),` (96 px), `,(0,c.jsx)(t.code,{children:`lock`}),` (`,(0,c.jsx)(t.code,{children:`none`}),` or `,(0,c.jsx)(t.code,{children:`px`}),`), `,(0,c.jsx)(t.code,{children:`hidden`}),` (kept in the spec,
its room collapsed). Its children are `,(0,c.jsx)(t.code,{children:`pairs`}),` layers: their data's `,(0,c.jsx)(t.code,{children:`a`}),` end on the bridge's `,(0,c.jsx)(t.code,{children:`a`}),` side, `,(0,c.jsx)(t.code,{children:`b`}),` on `,(0,c.jsx)(t.code,{children:`b`}),`, by
the systems each side shows (both ways with `,(0,c.jsx)(t.code,{children:`mirror`}),`, one genome against itself).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A ribbon`}),` is a pair: its two ends at their true x on each side (a reversed block gives its first position the
larger x), its sides cubics with vertical tangents, crossed when its corresponding positions run opposite ways (the
strand by geometry, so reversing a block untwists it), at least a device pixel wide, filled at 0.35 in the colour of
its upper end's chromosome. An end whose position no block shows is a `,(0,c.jsx)(t.strong,{children:`stub`}),`: a quarter-height taper.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Its colour and legend`}),`: a ribbon's colour is its layer's channel, by default its upper end's chromosome; by
`,(0,c.jsx)(t.code,{children:`orientation`}),` (same, inverted) an inversion reads apart from a translocation. The bridge's legend keys it under the
bridge's label, saying that a ribbon's width is its aligned length: see
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-genomes-views--synteny`,children:`Synteny`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`What is read`}),`: each side its own window at its own level; past 4,096 ribbons in view, bin pairs (their opacity by
the bases aligned), each drawn once; a side whose tiles are pending hatches its edge.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Lazy`}),`: the bridge's layout, its ribbons and the viewer's bridge parts load the first time a spec holds a bridge; a
view without one pays nothing.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`moving-two-sections-joined-by-a-bridge`,children:`Moving two sections joined by a bridge`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Each side moves alone`}),` by default, as JBrowse's linear synteny view does.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`lock: px`})}),`: a pan of either side by some px pans the other by the same px; a zoom zooms the other by the same
factor about the same page x. Each section is moved once a gesture, by the first relation reaching it (follow, scroll
group, lock), so a lock a follow already carries moves nothing more.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A drag or a wheel over the band`}),` moves both sides, whatever the lock; it selects nothing.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`bridge.align`})}),` (Shift+A at a side): the other side jumps to the hull of what the ribbons in view reach, the far
chromosome holding the most aligned bases; a middle genome brings both neighbours in one step; back undoes it.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`hover-selection-and-the-keyboard`,children:`Hover, selection and the keyboard`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Hover a ribbon`}),`: its card names both ends ("peach Pp02:1,200,001–1,450,000 ↔ grape chr2:…"), its strand and its
aligned length.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`bridge.selectAcross`})}),`: the far ends of the ribbons with an end in the selection join it, one change.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The keyboard cursor`}),` crosses a band with ↓ and ↑, landing on the image of its position through the topmost ribbon
covering it.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The lock toggle`}),` (`,(0,c.jsx)(t.code,{children:`bridge.lock`}),`) is an edit: one undo step.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`grids-across-sections`,children:`Grids across sections`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A grid over two sections of blocks`}),`: a grid section that `,(0,c.jsx)(t.code,{children:`follow`}),`s a section of blocks takes its blocks across, and
with `,(0,c.jsx)(t.code,{children:`follow_y`}),` naming a second section of blocks takes that section's blocks down. Each pair of blocks is a cell,
clipped at both blocks' edges, with the blocks' labels on both axes; a reversed block flips its side. A `,(0,c.jsx)(t.code,{children:`pairs`}),` layer
there is a dot plot: a block a diagonal, against the diagonal where its strand is reversed, bins past the gate as
rects shaded by count. Each axis moves with its own section.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Categorical axes`}),`: a grid's `,(0,c.jsx)(t.code,{children:`of`}),` or `,(0,c.jsx)(t.code,{children:`of_y`}),` an alignment's rows or a matrix's states, a position a named member, in
the order `,(0,c.jsx)(t.code,{children:`member_order`}),` (`,(0,c.jsx)(t.code,{children:`member_order_y`}),` down) gives: `,(0,c.jsx)(t.code,{children:`data`}),`, `,(0,c.jsx)(t.code,{children:`tree`}),`, or a field. No ruler; the members' labels down
the side and at 45° along the top, thinned to a label every 8 px; a click on a label selects the member, which lights
its row wherever that rows system is drawn. A reorder rebuilds the grid's tiles once.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`a-liftover`,children:`A liftover`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The figure`}),` is made of what is above, nothing of its own: the old assembly's section, a bridge whose `,(0,c.jsx)(t.code,{children:`pairs`}),` layer
draws the alignment's map, and the new assembly's section with the old assembly's annotations on it. The map names a
pairs source (`,(0,c.jsx)(t.code,{children:`map.source`}),`) instead of its runs: a run a row of equal-length ends, side `,(0,c.jsx)(t.code,{children:`a`}),` the old assembly, so one
source serves the ribbons and the liftover.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Read by the new side`}),`: a layer on the new assembly asks for the runs landing in its window (`,(0,c.jsx)(t.code,{children:`RegionRequest.side`}),`
`,(0,c.jsx)(t.code,{children:`b`}),`), carries its window back along them onto the old assembly, reads the annotations there and carries each forward:
a part that maps nowhere is not drawn (a deletion), a part in two places is drawn in both (a duplication).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Hover and selection`}),` cross the map both ways: an old gene lights each image, an image lights the old gene; the card
of an item with two or more images lists them ("2 places").`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Not yet`}),`: a share of the location mapped for a host's readout, and a builder's `,(0,c.jsx)(t.code,{children:`liftover(old, map, new)`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`stories`,children:`Stories`}),`
`,(0,c.jsx)(t.p,{children:`Generated toy genomes (peach, grape made from peach by an inversion, a translocation and a gap, plum made from grape),
each the canvas and the SVG of one view, light and dark by the toolbar's theme:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--two-genomes-at-the-fit`,children:`Two genomes at the fit`})}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--zoomed-out-bins`,children:`Zoomed out: bins`})}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--one-side-zoomed-in`,children:`One side zoomed in`})}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--a-stub`,children:`A stub`})}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--pending-a-side-at-a-time`,children:`Pending, a side at a time`})}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--a-reader-without-bridges`,children:`A reader without bridges`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--one-genome-against-itself`,children:`One genome against itself`}),`, `,(0,c.jsx)(t.code,{children:`mirror`})]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--three-genomes-chained`,children:`Three genomes chained`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--two-genomes-as-a-dot-plot`,children:`Two genomes as a dot plot`}),`, a grid over two
sections of blocks`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--contacts-between-two-chromosomes`,children:`Contacts between two chromosomes`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--kinship-beside-the-genotypes`,children:`Kinship beside the genotypes`}),`, categorical
axes`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--liftover`,children:`Liftover`}),`, a liftover over a generated chain`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`not-yet`,children:`Not yet`}),`
`,(0,c.jsx)(t.p,{children:`The band's resize grip, bridge menus, an assembly side's pending hatch and the items gate per side after ownership, a
ribbon's double-click focusing both sides.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};