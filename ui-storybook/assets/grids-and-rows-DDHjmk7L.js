import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Grids and rows`}),`
`,(0,c.jsx)(t.h1,{id:`pairs-grids-and-rows`,children:`Pairs, grids and rows`}),`
`,(0,c.jsxs)(t.p,{children:[`Four things a user reads off a family or a molecule: `,(0,c.jsx)(t.strong,{children:`pairs`}),` (a tRNA's base pairs, contacts across chains), `,(0,c.jsx)(t.strong,{children:`grids`}),`
(a value per pair of positions: a base-pair matrix, a PAE), an alignment's `,(0,c.jsx)(t.strong,{children:`rows`}),`, and its `,(0,c.jsx)(t.strong,{children:`logo`}),`. What is drawn
depends on the pixels on screen, not the amount of data.`]}),`
`,(0,c.jsx)(t.h2,{id:`pairs`,children:`Pairs`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`A pair is two ranges, on one system or two, with a kind. Drawn as arcs over a track, chords through a ring's hole, or
dots on a grid, by the same layer.`}),`
`,(0,c.jsxs)(t.li,{children:[`Nested arcs nest; crossing pairs (pseudoknots) are drawn crossing, or the crossing set on the other side
(`,(0,c.jsx)(t.code,{children:`crossing: split`}),`). An end past the window is reached a quarter window past the edge, so arcs move smoothly.`]}),`
`,(0,c.jsx)(t.li,{children:`On copies shown apart (four chains, four hemes), each contact joins the copies its data names: a heme to the chain it
sits in. A contact whose data names no copies is not guessed onto one; the view says so.`}),`
`,(0,c.jsx)(t.li,{children:`Hover or select a pair and both ends light, here and on linked sections. Past a few thousand arcs in view they are
binned by the screen, and the view says so.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`grids-and-dot-plots`,children:`Grids and dot plots`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`A grid is a section of its own with two axes, `,(0,c.jsx)(t.code,{children:`x`}),` and `,(0,c.jsx)(t.code,{children:`y`}),`, each able to follow another section: a PAE between two
chains has its x follow one chain's section and its y the other's.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A grid over a complex`}),` follows a section of blocks on both axes: the whole complex's PAE, chains side by side with
their boundaries drawn; a dragged box splits at the chains, and a library summary (mean, min, max) feeds an
application's readout. The chains' boundaries are the blocks' gap, as in the tracks, with no line in it.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A plot's box is fixed`}),`: zooming or panning never resizes it (cells become rectangles when the axes show different
spans). A double-click on a cell zooms a step about it; the wheel over the plot is the plot's (plain wheel pans,
Cmd/Ctrl+wheel and pinch zoom) and never scrolls the page.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Hover is a `,(0,c.jsx)(t.strong,{children:`crosshair`}),`: both positions light on the grid and on every linked section. A drag selects a
`,(0,c.jsx)(t.strong,{children:`rectangle`}),`: two ranges at once; Cmd/Ctrl+drag adds one, Alt+drag removes one.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Upper and lower triangles may hold different data (`,(0,c.jsx)(t.code,{children:`triangle`}),`); `,(0,c.jsx)(t.code,{children:`mirror`}),` draws a pair both ways.`]}),`
`,(0,c.jsx)(t.li,{children:`Zoomed out, a grid draws from a reduction to the pixel, never empty while a tile is built.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`rows`,children:`Rows`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`An alignment's rows over its columns, ordered by data, by tree or by a field of the rows' table; filtered, hidden (a
"3 hidden" chip shows them again) and pinned to a band on top.`}),`
`,(0,c.jsx)(t.li,{children:`Each row's first and last residue numbers, beside it, are those of the residues in view: they follow a pan or zoom.`}),`
`,(0,c.jsxs)(t.li,{children:[`The rows scroll inside their band while the ruler and logo above stay put; `,(0,c.jsx)(t.code,{children:`]`}),` and `,(0,c.jsx)(t.code,{children:`[`}),` zoom the rows, `,(0,c.jsx)(t.code,{children:`0`}),` fits rows
and columns.`]}),`
`,(0,c.jsx)(t.li,{children:`10,000 rows are held and 10 million drawn lazily at the same frame time; a row not yet loaded shows as pending.`}),`
`,(0,c.jsx)(t.li,{children:`Clicking a row's header selects it, Shift and Cmd/Ctrl extend and toggle; a drag selects a block of rows × columns; a
click or drag on the ruler's upper part selects columns (its lower part is the ruler rail and pans).`}),`
`,(0,c.jsx)(t.li,{children:`The keyboard cursor steps columns and rows: ↑ ↓ a row (a folded clade one stop, rows never loaded stepped over), Page
Up and Page Down a page with the rows, Cmd/Ctrl+↑ ↓ the first and last row, ← onto a row's label and → back,
Shift+arrows a block; Space toggles a cell or folds the row's clade, Enter opens a folded clade.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A narrow frame gives way in one order`}),` (decided by the author, 2026-11-20): the vertical overview narrows (96 to 48
px) and hides, the label column shrinks to its floor, the tree collapses to its toggle glyph (a click or Shift+T opens
it again for the session), then the frame scrolls; a miniature before names, names before data.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Row columns`}),`: a row's annotations (species, description, length, identity to the reference, a field joined from a
file) as columns on the left of the alignment or on its right, as text, numbers, bars or chips; their titles above the
rows order the rows by them, and they give way to a narrow view before the labels do, a chip naming the ones hidden
(its card lists them). A value cut short shows whole only while the pointer is on it, never over the row's data from a
hover elsewhere on the row.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`clades`,children:`Clades`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`A click on a tree node folds or unfolds its clade into a `,(0,c.jsx)(t.strong,{children:`summary row`}),`: "first +n" beside a wedge, its cells the
clade's per-column consensus. Hovering a node or a summary row lights the clade: its branches and its rows' band.`]}),`
`,(0,c.jsx)(t.li,{children:`The tree's branches are one width; a folded clade's wedge is a light, outlined triangle reaching its deepest leaf.`}),`
`,(0,c.jsxs)(t.li,{children:[`A fold is `,(0,c.jsx)(t.strong,{children:`session state`}),`, like the scroll: no undo step. `,(0,c.jsx)(t.code,{children:`clades.keep`}),` writes the folds shown into the spec as its
opening state, one edit. Collapse all, expand all, collapse to a depth or a distance cut are commands (a drag of the
cut line across the tree is planned).`]}),`
`,(0,c.jsx)(t.li,{children:`Folding never changes the selection: a selection holding part of a clade shows as a partial mark on its summary row.`}),`
`,(0,c.jsx)(t.li,{children:`Focusing a row inside a folded clade, following a link to it or landing on it in a search always opens its clades;
back folds them again.`}),`
`,(0,c.jsx)(t.li,{children:`In a text figure every row shows on every line, unfolded.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`the-logo`,children:`The logo`}),`
`,(0,c.jsx)(t.p,{children:`Each column's letters stacked by information content (bits) or probability, from the alignment's profile. A click
selects the column. Its letters keep their scheme's hue, darkened or lightened to read on the page in either theme, and
saturated: the scheme's pale cell colors are for cells, not glyphs.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};