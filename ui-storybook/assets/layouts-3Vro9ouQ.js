import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Layouts`}),`
`,(0,c.jsx)(t.h1,{id:`layouts`,children:`Layouts`}),`
`,(0,c.jsxs)(t.p,{children:[`A view stacks its sections, and each section has a layout: `,(0,c.jsx)(t.strong,{children:`tracks`}),`, `,(0,c.jsx)(t.strong,{children:`text`}),` or `,(0,c.jsx)(t.strong,{children:`rings`}),`, with blocks in any of
them. A ring and its linear detail are two sections of one view. The dot plot is a section of its own (see Grids and
rows).`]}),`
`,(0,c.jsx)(t.h2,{id:`strips-and-warps`,children:`Strips and warps`}),`
`,(0,c.jsxs)(t.p,{children:[`Every layout cuts its section into straight `,(0,c.jsx)(t.strong,{children:`strips`}),` and places each on the page with a `,(0,c.jsx)(t.strong,{children:`warp`}),`:`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Layout`}),(0,c.jsx)(t.th,{children:`Strips`}),(0,c.jsx)(t.th,{children:`Warp`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`tracks`}),(0,c.jsx)(t.td,{children:`one per block in view`}),(0,c.jsx)(t.td,{children:`a translation`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`text`}),(0,c.jsx)(t.td,{children:`one per line (a chip per ligand)`}),(0,c.jsx)(t.td,{children:`a translation`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`rings`}),(0,c.jsx)(t.td,{children:`one per block, unrolled`}),(0,c.jsx)(t.td,{children:`polar: x to an angle, y to a radius`})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`Layer types draw one way, over a straight axis, in every layout; the layout never knows layer kinds. Hit-testing is
placement's inverse, so every drawn mark is hit where it is drawn. A selection looks the same everywhere: a band on a
line of text, a sector across every ring.`}),`
`,(0,c.jsxs)(t.p,{children:[`A track without a `,(0,c.jsx)(t.code,{children:`height`}),` is as tall as its content needs (the lanes of its whole data), in steps of a lane, its marks
centred; tracks of one kind in a section share one height, so they read as a set and never resize on a pan. The sizing
is the section's `,(0,c.jsx)(t.code,{children:`heights`}),` param: `,(0,c.jsx)(t.code,{children:`content`}),` (this, the default), `,(0,c.jsx)(t.code,{children:`uniform`}),`, `,(0,c.jsx)(t.code,{children:`fixed`}),`, or an extension's.`]}),`
`,(0,c.jsx)(t.h2,{id:`text`,children:`Text`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Positions in groups of ten (`,(0,c.jsx)(t.code,{children:`group`}),`), whole groups per line; inline labels take part in line breaking.`]}),`
`,(0,c.jsx)(t.li,{children:`Each track is a band under the letters on every line; empty bands collapse per line.`}),`
`,(0,c.jsxs)(t.li,{children:[`Numbers per row (`,(0,c.jsx)(t.code,{children:`numbers`}),`: `,(0,c.jsx)(t.code,{children:`start`}),`, `,(0,c.jsx)(t.code,{children:`end`}),`, `,(0,c.jsx)(t.code,{children:`both`}),`, `,(0,c.jsx)(t.code,{children:`none`}),`) and group labels, on the ruler's label line, one label a
position; frames across tracks, open where a line breaks them.`]}),`
`,(0,c.jsx)(t.li,{children:`Alignment figures in the ESPript style: each row's label on every line, its last residue's number at the end.`}),`
`,(0,c.jsxs)(t.li,{children:[`Zoom is the letter size; a resize reflows with the reader's line kept at the top. A text in a host page is capped at
`,(0,c.jsx)(t.code,{children:`section.maxPx`}),` (or its `,(0,c.jsx)(t.code,{children:`height`}),`) and scrolls inside, taking the wheel only while it overflows; a tracks section past
the cap scrolls its tracks below the ruler (Features › Layouts).`]}),`
`,(0,c.jsxs)(t.li,{children:[`A selection made in a linked view scrolls a text to it (`,(0,c.jsx)(t.code,{children:`reveal.linked`}),`).`]}),`
`,(0,c.jsx)(t.li,{children:`An export draws every line: a text is a figure.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`rings`,children:`Rings`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`Tracks of one kind share their mark lanes, each with its own label lane (decided by the author, 2026-11-20), so a
strand with no labels beside its marks reserves none. A ruler is unlabelled unless its spec names it; with more than
one ruler in a view, the name is the only sign whose numbers are which.`}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`A ring group fans its labels up to `,(0,c.jsx)(t.code,{children:`rings.cluster.fanMax`}),` (12); a larger group stays one label and its hover card
lists every member (decided by the author, 2026-11-20).`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Tracks become rings, the first outermost; the origin at `,(0,c.jsx)(t.code,{children:`rotation`}),` (the top by default), positions clockwise.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Labels inside their mark when they fit, else beside: outside the ring with a leader, or in a lane above a linear
track; one rule and one text style in both views, placed once when laid out; a label is hit as its item. A label that
fits neither whole is cut inside with an ellipsis, keeping at least `,(0,c.jsx)(t.code,{children:`labels.minChars`}),` letters (4), else dropped.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[`The ring's `,(0,c.jsx)(t.strong,{children:`window`}),` is what a linear detail follows: drag it to move the detail, drag a grip to resize it; a pan of
the detail moves the window. Either section can lead.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`A feature across the origin is one arc, selected as two runs, focused by its shortest arc.`}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(t.p,{children:`The window shows only when something follows the ring, and an exported map leaves it out unless asked.`}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`blocks`,children:`Blocks`}),`
`,(0,c.jsxs)(t.p,{children:[`A block is a piece of a section on a system of its own: a chain, a ligand. Blocks sit side by side (`,(0,c.jsx)(t.code,{children:`arrange: row`}),`) or
stacked; in text each starts a line. A one-position block (a ligand, a glycan, a drug) is a chip in every layout: a
fixed slot its label's width, which zoom does not scale, so it reads at any zoom; in text it flows like a word. Where it
binds is an optional contacts layer the application adds. Copies of one molecule merge into one block labeled ×N
(`,(0,c.jsx)(t.code,{children:`copies: merge`}),`), hovered for every member, or split (`,(0,c.jsx)(t.code,{children:`each`}),`).`]}),`
`,(0,c.jsx)(t.h2,{id:`gestures`,children:`Gestures`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Where`}),(0,c.jsx)(t.th,{children:`Zoom`}),(0,c.jsx)(t.th,{children:`Pan`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`tracks`}),(0,c.jsxs)(t.td,{children:[`Cmd/Ctrl+wheel, pinch, `,(0,c.jsx)(t.code,{children:`-`}),`, `,(0,c.jsx)(t.code,{children:`=`}),` about the pointer`]}),(0,c.jsx)(t.td,{children:`wheel, the ruler rail, Space+drag`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`text`}),(0,c.jsxs)(t.td,{children:[`the letter size, about the pointer's position; `,(0,c.jsx)(t.code,{children:`0`}),` the preset`]}),(0,c.jsx)(t.td,{children:`wheel (while it overflows), Space+drag: lines`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`rings`}),(0,c.jsx)(t.td,{children:`the window narrows and widens about the pointer's angle; with no follower the zoom is the cut: in opens the chromosome, out shows all`}),(0,c.jsx)(t.td,{children:`wheel, Shift+Alt+arrows: the window round, past the origin`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`stacked blocks`}),(0,c.jsx)(t.td,{children:`about the block under the pointer`}),(0,c.jsx)(t.td,{children:`as tracks`})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`A drag on data selects in every layout: in reading order across lines in text, along an arc on a ring.
`,(0,c.jsx)(t.code,{children:`selection.copyLetters`}),` (Cmd/Ctrl+C) copies what is shown: in reading order, complemented as drawn, rows as FASTA lines.`]}),`
`,(0,c.jsx)(t.h2,{id:`one-viewport-record`,children:`One viewport record`}),`
`,(0,c.jsx)(t.p,{children:`Each section has one viewport, read by its layout: a window in tracks, an anchor and a letter size in text, the window
on a ring, plus a band's own scroll and row zoom for an alignment's rows and a grid's second axis. A saved session and
the view's history keep positions, so back lands on the same place even after a layout changes.`}),`
`,(0,c.jsx)(t.h2,{id:`track-sizing`,children:`Track sizing`}),`
`,(0,c.jsxs)(t.p,{children:[`Track sizing (amended 2026-11-22): a ranges track grows to its lanes as they arrive (never a blank band), up to
`,(0,c.jsx)(t.code,{children:`track.maxPx`}),` (240 px); past it its lanes scroll inside the track with a slim rail, header and labels fixed; an export
draws every lane (to 4,000 px); a ring compacts instead of scrolling; the rows band takes the same rule with a 480 px
cap. A track's `,(0,c.jsx)(t.code,{children:`height: content`}),` (a section's too) lifts the cap: every lane shown, no scrolling inside, for an author
who wants an export-like page.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};