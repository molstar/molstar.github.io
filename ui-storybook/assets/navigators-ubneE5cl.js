import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Navigators`}),`
`,(0,c.jsx)(t.h1,{id:`navigators`,children:`Navigators`}),`
`,(0,c.jsx)(t.p,{children:`A navigator answers two questions at a glance: where am I in the whole, and take me there. It is one part, set by the
axes it covers, for any view whose whole does not fit: a chromosome region, a 10,000-row alignment, a long protein, a
plasmid's linear detail.`}),`
`,(0,c.jsx)(t.h2,{id:`forms`,children:`Forms`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Form`}),(0,c.jsx)(t.th,{children:`Covers`}),(0,c.jsx)(t.th,{children:`Shows`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`the ruler rail`}),(0,c.jsx)(t.td,{children:`positions`}),(0,c.jsx)(t.td,{children:`the window as a thicker segment just below the ruler's border`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`strip`}),(0,c.jsx)(t.td,{children:`positions`}),(0,c.jsx)(t.td,{children:`the axis, or the section's tracks in miniature`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`ideogram`}),(0,c.jsx)(t.td,{children:`positions`}),(0,c.jsx)(t.td,{children:`a chromosome's Giemsa bands, the centromere as two triangles`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`vertical overview`}),(0,c.jsx)(t.td,{children:`both`}),(0,c.jsx)(t.td,{children:`an alignment's rows in miniature, the rows and columns in view`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`miniature`}),(0,c.jsx)(t.td,{children:`both`}),(0,c.jsx)(t.td,{children:`tracks and rows, both axes whole`})]})]})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A region far smaller than its chromosome`}),` (a gene on chr17) shows on the ideogram as a mark with no grips, and a
zoom strip under it, joined by two lines, carries the working window over the region alone.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The ruler rail is every linear section's navigator by default`}),`, at no row's cost; a section without a ruler gets a
slim rail under its tracks, and an alignment's rows a vertical rail beside them. A declared navigator, or one a host
places, replaces it. A drag on a positions ruler pans. On an alignment's ruler only the lower 40% is the rail's, and a
drag above it selects columns.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The rows rail`}),` sits at the right edge of the rows, beside their last numbers: its window is the rows in view, a
drag scrolls them, a grip zooms them (`,(0,c.jsx)(t.code,{children:`]`}),` and `,(0,c.jsx)(t.code,{children:`[`}),` too), a click outside centres them there. It is idle while every row
shows. A declared vertical overview does not replace it (decided by the author, 2026-11-20): the overview sits right
of the rail, both drawn against one window. `,(0,c.jsx)(t.code,{children:`navigator.rowsRail`}),` is `,(0,c.jsx)(t.code,{children:`always`}),` (the default), `,(0,c.jsx)(t.code,{children:`unlessOverview`}),` (the
overview replaces it; one a narrow frame hides counts as hidden) or `,(0,c.jsx)(t.code,{children:`none`}),`. In a narrow frame the overview narrows
from 96 to 48 px and hides below a plot of `,(0,c.jsx)(t.code,{children:`navigator.overview.minPlotPx`}),` (160 px), the rail staying.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Other forms are nodes of the view in the spec, so they travel with it; the host places each part where it wants
(`,(0,c.jsx)(t.code,{children:`mountNavigator`}),`), and may also add one without touching the spec. A part sits beside the view at its form's size (a
strip across it, an overview 96 px wide, a miniature 160 × 96), never over the data or the toolbar.`]}),`
`,(0,c.jsx)(t.li,{children:`A navigator draws from what the views already summarize, and colors by the view's domains, so a value has one color in
both.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`the-window`,children:`The window`}),`
`,(0,c.jsx)(t.p,{children:`The window is the bound section's viewport. Several leading sections on one navigator draw one window each.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Drag the body`}),` to pan, `,(0,c.jsx)(t.strong,{children:`drag a grip`}),` to zoom with the other end held; the grips are tabs just outside the ends,
so a press in the middle always pans.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The cursor says which`}),`: a resize cursor along the navigator over a grip, a hand over the body, a pointer outside.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Click outside`}),` to centre the view there; `,(0,c.jsx)(t.strong,{children:`drag from outside`}),` to sweep a region and zoom to it; double-click fits,
or zooms back in.`]}),`
`,(0,c.jsx)(t.li,{children:`On a rows window (the rows rail, the vertical overview), its top and bottom grips zoom the rows and never scroll; a
double-click resets the rows' zoom.`}),`
`,(0,c.jsx)(t.li,{children:`A wheel over a navigator acts as over the view, zooming about the window's centre.`}),`
`,(0,c.jsx)(t.li,{children:`A window too small to see is drawn at least 16 px wide, centred on where it really is.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Idle`}),` when the view shows everything and cannot zoom in: drawn quiet (on the rail a hairline), not a target. Where
the view cannot be moved (a read-only story step) it is drawn the same way.`]}),`
`,(0,c.jsx)(t.li,{children:`A window moved on a follower moves its leader. A reversed section's navigator runs in display order, so a drag right
moves the view right; collapsed introns show as notches.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`history-keys-and-screen-readers`,children:`History, keys and screen readers`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`A click, a sweep and a double-click are jumps: Alt+Left goes back. A drag is by hand and pushes a step only when it
travelled farther than a window's width.`}),`
`,(0,c.jsx)(t.li,{children:`The part is one tab stop; each window is a slider: arrows pan, Shift+arrows resize, Home and End go to the ends;
PageDown and PageUp move between the windows, and a press on a window focuses its slider. Its value is announced in
the section's labels ("positions 1,200–1,450 of 2,686") when the view comes to rest after the part's own move; a move
made elsewhere announces nothing.`}),`
`,(0,c.jsx)(t.li,{children:`A hover in a navigator shows its own readout (a position, a row, a band's name), never the view's hover.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`hidden-and-in-exports`,children:`Hidden, and in exports`}),`
`,(0,c.jsxs)(t.p,{children:[`A host can turn the rails off (`,(0,c.jsx)(t.code,{children:`navigator.form: none`}),`), a declared navigator can be hidden by an edit, and the embedded
layout has a corner button for the reader. Hiding the ruler falls back to the slim rail, so the way to move is never
lost. An SVG export leaves navigators and rails out unless asked; when included, windows are outlines and rails plain
segments, with no handles.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-windows-look`,children:`The window's look`}),`
`,(0,c.jsx)(t.p,{children:`The window's look (amended 2026-11-22): over a genome always two rows (the control row and the context), a window at the
fit one quiet frame that a drag sweeps, one 1 px stroke for every line (the window at full ink, the context, funnel and
idle frames muted), and the readout in one fixed place above the navigator, right-aligned, shown at rest.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};