import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Genome ring`}),`
`,(0,c.jsx)(t.h1,{id:`genome-ring`,children:`Genome ring`}),`
`,(0,c.jsxs)(t.p,{children:[`A genome ring is a Rondo-like circular view of a genome's links: chromosomes as arcs, cytobands and a hue ring outside,
links bundled into `,(0,c.jsx)(t.strong,{children:`ribbons`}),` between `,(0,c.jsx)(t.strong,{children:`stems`}),` inside. It is an extension, `,(0,c.jsx)(t.code,{children:`@molstar/seq-ext-rondo`}),`: the headless
`,(0,c.jsx)(t.code,{children:`rondo`}),` (the `,(0,c.jsx)(t.code,{children:`rondo:ribbons`}),` layer type, the `,(0,c.jsx)(t.code,{children:`rondo:hues`}),` scheme, `,(0,c.jsx)(t.code,{children:`rondoRing`}),`) and `,(0,c.jsx)(t.code,{children:`rondoViewer`}),` (its commands and a
binding). A reader without it draws the same spec with core's pairs.`]}),`
`,(0,c.jsx)(t.h2,{id:`what-a-ring-is-made-of`,children:`What a ring is made of`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Stems`}),`: a coarser level of the pairs pyramid, `,(0,c.jsx)(t.code,{children:`2^j`}),` times the level read, the largest no wider than `,(0,c.jsx)(t.code,{children:`rondo.stemPx`}),`
(16 CSS px) at the ring's inner edge. Exact counts, and the same stems on screen, in the SVG and at any DPR. A stem's
mouth narrows to a neck: its width is the sum of its ribbons, stubs and fan, one CSS px a link at the largest stem in
view (`,(0,c.jsx)(t.code,{children:`rondo.maxWidthPx`}),`, 24 px).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Ribbons`}),`: one a stem pair and a strand, wide by count, the strongest drawn first (at the bottom of the stack). A
ribbon whose ends run opposite ways is crossed (the twist by the ends' low and high edges). Ribbons under a device
pixel, or past `,(0,c.jsx)(t.code,{children:`rondo.maxRibbons`}),` (1,024), go to their stem's `,(0,c.jsx)(t.strong,{children:`fan`}),`: its total kept, its partners named in the card.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Stubs`}),`: links to a chromosome the ring does not show (a section's `,(0,c.jsx)(t.code,{children:`include`}),`) end in a short taper inward, one a
stem a partner, in the partner's hue, labelled at the tip where there is room.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The hole`}),` is the ribbons' (`,(0,c.jsx)(t.code,{children:`center: none`}),`, written by `,(0,c.jsx)(t.code,{children:`rondoRing`}),`): no title there.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Bins, then items`}),`: the layer reads bins until the links in view are at most `,(0,c.jsx)(t.code,{children:`rondo.maxRibbons`}),`, then the items (the
same stems; widths by the items' count). While bins are pending the hole shows core's hatch and says "Loading links…"
(muted, centred, announced once), never "no links"; on a failure it says the issue's text.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`colour`,children:`Colour`}),`
`,(0,c.jsxs)(t.p,{children:[`A hue a chromosome by its `,(0,c.jsx)(t.code,{children:`a`}),` end's system, in the assembly's order before any `,(0,c.jsx)(t.code,{children:`include`}),`, so a chromosome has one hue on
every ring. The default is the safe `,(0,c.jsx)(t.code,{children:`categories`}),` (repeating past eight); `,(0,c.jsx)(t.code,{children:`rondo:hues`}),` gives 24 distinct hues, not
colour-blind safe, with `,(0,c.jsx)(t.code,{children:`categories`}),` as its substitute. In the dark theme its hues are derived from the light ones.`]}),`
`,(0,c.jsxs)(t.p,{children:[`A layer may write another colour: a fixed one (every ribbon, stem and stub in it) or a field read link by link (at the
item level a ribbon a value; at the bins level, where a bin sums links of any value, the layer's one colour, said when
its links' values are mixed); `,(0,c.jsx)(t.code,{children:`opacity`}),` makes a layer faint.`]}),`
`,(0,c.jsx)(t.h2,{id:`kinds-of-links`,children:`Kinds of links`}),`
`,(0,c.jsxs)(t.p,{children:[`A link's geometry says nothing of what it means (a 3D contact, a translocation, a fusion, synteny): the kind is in the
data (`,(0,c.jsx)(t.code,{children:`type`}),`), so a view shows it through layers. `,(0,c.jsx)(t.code,{children:`rondoRing({ kinds })`}),` writes a `,(0,c.jsx)(t.code,{children:`rondo:ribbons`}),` layer a kind over the
same links, each its data filter on `,(0,c.jsx)(t.code,{children:`type`}),`, its track, name, colour, width rule and legend entry, the last listed drawn
on top; a card names a ribbon's kind, strands, `,(0,c.jsx)(t.code,{children:`q`}),` and genes, and a bin's card its count on each layer. Which kinds a
view layers is the application's: the showcase draws the contacts faint in the hues and five made-up translocations (one
a chr9–chr22 junction in the style of BCR-ABL1) in the accent over them.`]}),`
`,(0,c.jsx)(t.h2,{id:`opening-a-chromosome-or-a-pair`,children:`Opening a chromosome or a pair`}),`
`,(0,c.jsxs)(t.p,{children:[`A cut, not a zoom: a section's `,(0,c.jsx)(t.code,{children:`include`}),` names the chromosomes shown (one patch, undone by undo). With `,(0,c.jsx)(t.code,{children:`opens`}),`, a
double-click on a ribbon, a stem or a stub runs `,(0,c.jsx)(t.code,{children:`rondo:open`}),` (a binding scoped to the ribbons' hits, winning over the
focus there only); the square beside the ring (`,(0,c.jsx)(t.code,{children:`navigator.switch: include`}),`) shows a cell's pair; a label's menu has
"Show only". A double-click on a chromosome's label or arc opens it too (one undo step; a ribbon or a stem keeps its
meaning). The ring's zoom is the cut too: Cmd/Ctrl+wheel or a pinch over a ring nobody follows opens the chromosome
under the pointer (in) or shows every block again (out), one cut a wheel gesture; over the hole the ring says what it
shows.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-stem-menu`,children:`The stem menu`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Gesture`}),(0,c.jsx)(t.th,{children:`What it does`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Right-click a stem`}),(0,c.jsx)(t.td,{children:`the stem menu at the pointer`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Right-click the ring's empty space`}),(0,c.jsx)(t.td,{children:`the browser's menu`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Focus a stem, Shift+F10 or the Menu key`}),(0,c.jsx)(t.td,{children:`the stem menu at the stem`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Hover or Right arrow on a chromosome with pieces`}),(0,c.jsx)(t.td,{children:`its submenu`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Click a partner (or a piece)`}),(0,c.jsx)(t.td,{children:`shows the pair, one history step`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Escape`}),(0,c.jsx)(t.td,{children:`closes the submenu, then the menu`})]})]})]}),`
`,(0,c.jsx)(t.p,{children:`The keyboard cursor stands on a stem when its position is in the stem's range (a click on the stem puts it there).`}),`
`,(0,c.jsxs)(t.p,{children:[`"Show with a partner" lists a row a partner chromosome with its links in all, most first; a chromosome reached by more
than one ribbon has a submenu of its pieces, each named by its cytobands and strand ("q31.1–q34.2 · 379 links", "p13.3 ·
2 links, reversed"). The stem's own chromosome is never a partner: "Within chr22 · 229 links" comes last. The partner
keys (`,(0,c.jsx)(t.code,{children:`.`}),` and `,(0,c.jsx)(t.code,{children:`,`}),`) walk the same pieces in the same order. The menu holds only the stem's actions: Move up, Reverse and
Hide track are the track's, in its header's menu.`]}),`
`,(0,c.jsx)(t.h2,{id:`words`,children:`Words`}),`
`,(0,c.jsx)(t.p,{children:`The layer type gives the hover card its lines (a ribbon: "chr4 ↔ chr7", each end with its cytobands and span, its count;
a stem: "This stem: 24 links to chr9", then with kinds of links each layer's links on its chromosome under "chr22, all
links"), the ARIA description of its group (the ribbons, chromosomes and the strongest pair) and what the keyboard
cursor adds at a stem ("stem of 140 links").`}),`
`,(0,c.jsx)(t.h2,{id:`without-the-extension`,children:`Without the extension`}),`
`,(0,c.jsxs)(t.p,{children:[`The same spec draws the ribbons as core's `,(0,c.jsx)(t.code,{children:`pairs`}),` (bin-pair chords over the same bins), canvas and SVG alike; the issues
say once that the layer needs `,(0,c.jsx)(t.code,{children:`rondo`}),` at its version. `,(0,c.jsx)(t.code,{children:`viewer.extend(rondoViewer)`}),` draws the ribbons, its undo the
chords again.`]}),`
`,(0,c.jsx)(t.h2,{id:`stories`,children:`Stories`}),`
`,(0,c.jsxs)(t.p,{children:[`GRCh38's 23 chromosomes, 12,000 generated links (BEDPE) and UCSC's recorded cytobands, through `,(0,c.jsx)(t.code,{children:`rondoRing`}),`; each the
canvas and the SVG of one view, light and dark by the toolbar's theme:`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--the-genome-at-the-fit`,children:`The genome at the fit`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--without-the-extension`,children:`Without the extension`}),` (EC-235)`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--one-chromosome`,children:`One chromosome`}),`: chr4's links as items once they fit`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--a-pair`,children:`A pair`}),`: chr4 × chr7`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--the-square-beside`,children:`The square beside`})}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--hovering-a-stem`,children:`Hovering a stem`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--two-assemblies-on-one-ring`,children:`Two assemblies on one ring`}),` (EC-210)`]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--crowded`,children:`Crowded: 3,000 contigs`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--links-pending`,children:`Links pending`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--links-failed`,children:`failed`}),` and
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--no-links`,children:`none`})]}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--dark`,children:`Dark`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--kinds-of-links`,children:`Kinds of links`}),`, on
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--kinds-of-links-on-one-chromosome`,children:`one chromosome`}),` and
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--kinds-of-links-on-a-pair`,children:`a pair`}),`; each kind hidden in turn
(`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--kinds-of-links-contacts-hidden`,children:`contacts`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--kinds-of-links-translocations-hidden`,children:`translocations`}),`);
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--kinds-of-links-dark`,children:`dark`}),`;
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--kinds-of-links-read-by-region`,children:`read by region`})]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};