import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{c as s,s as c}from"./live.stories-BQ915Xgp.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{title:`Docs/Interaction`}),`
`,(0,d.jsx)(t.h1,{id:`interaction`,children:`Interaction`}),`
`,(0,d.jsxs)(t.p,{children:[`What a user does with a view (hover, select, focus, move the window, edit, undo) lives in `,(0,d.jsx)(t.strong,{children:`DOM-free models`}),`. A mounted
UI turns pointer and key events into calls on them, and a test or a headless host makes the same calls. The library
provides the models, the commands and a default grammar of gestures. Your application decides which of them it offers,
how they are bound, and what else a click does.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Try it here: hover a domain, drag across the letters, double-click a domain to focus it, double-click empty space to
fit, and press `,(0,d.jsx)(t.code,{children:`?`}),` for the keys.`]}),`
`,(0,d.jsx)(n,{of:c}),`
`,(0,d.jsx)(t.h2,{id:`hover-the-contract`,children:`Hover: the contract`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`A `,(0,d.jsx)(t.strong,{children:`hit`}),` says what is under the pointer. It is one of:`,`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`an item: a domain, a pair, a row;`}),`
`,(0,d.jsx)(t.li,{children:`a cell: a position, or two positions in a grid;`}),`
`,(0,d.jsx)(t.li,{children:`nothing.`}),`
`]}),`
`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`It follows the maps.`}),` A hovered residue lights:`,`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`its codon on the gene;`}),`
`,(0,d.jsx)(t.li,{children:`its column in an alignment;`}),`
`,(0,d.jsx)(t.li,{children:`its residue in a linked structure.`}),`
`]}),`
`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`One owner at a time.`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`The canvas, a structure viewer or a host's list may each set the hover.`}),`
`,(0,d.jsx)(t.li,{children:`A stale owner's clear does nothing, so two sources never fight.`}),`
`]}),`
`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`A location with no hit.`}),` A structure viewer's hover, carried in by a link, is drawn on every section it reaches,
with no card.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`A method, never a command.`}),` It runs on every pointer move, and it allocates nothing once warm.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`selection-highlights-and-focus`,children:`Selection, highlights and focus`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Selection`}),` holds addresses and locations, never pixels. Click selects an item, a drag selects a range, Cmd or Ctrl
adds, Alt removes, Shift extends. The SVG export shows the same selection the canvas shows.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Highlights`}),` are channels a host or a link sets, each in its own color, drawn under the selection.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Focus`}),` moves the view to an item or a range: a double-click, Enter at the keyboard cursor, or `,(0,d.jsx)(t.code,{children:`view.focus`}),` with an
address. `,(0,d.jsx)(t.code,{children:`view.fit`}),` shows everything. `,(0,d.jsx)(t.code,{children:`view.back`}),` and `,(0,d.jsx)(t.code,{children:`view.forward`}),` walk the jumps, as a browser does.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Selection and hover are `,(0,d.jsx)(t.strong,{children:`session state`}),`. They never enter the spec or its undo. Bookmarking a selection
(`,(0,d.jsx)(t.code,{children:`selection.bookmark`}),`) writes a `,(0,d.jsx)(t.code,{children:`ref`}),`, and that is an edit.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`navigators`,children:`Navigators`}),`
`,(0,d.jsxs)(t.p,{children:[`A `,(0,d.jsx)(t.strong,{children:`navigator`}),` is a part placed around the view that moves its window. Navigators are nodes in the spec
(`,(0,d.jsx)(t.code,{children:`views/<view>/navigators/<id>`}),`), so an export can draw them. A spec author writes a `,(0,d.jsx)(t.code,{children:`navigator`}),` with `,(0,d.jsx)(t.code,{children:`of`}),` (the sections
it moves), `,(0,d.jsx)(t.code,{children:`axes`}),` (`,(0,d.jsx)(t.code,{children:`positions`}),`, `,(0,d.jsx)(t.code,{children:`rows`}),` or `,(0,d.jsx)(t.code,{children:`both`}),`) and `,(0,d.jsx)(t.code,{children:`content`}),` (what it draws), or uses the builder's helpers, which
fill those in:`]}),`
`,(0,d.jsxs)(t.table,{children:[(0,d.jsx)(t.thead,{children:(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.th,{children:`What it is called`}),(0,d.jsx)(t.th,{children:`Builder helper`}),(0,d.jsx)(t.th,{children:(0,d.jsx)(t.code,{children:`content`})}),(0,d.jsx)(t.th,{children:(0,d.jsx)(t.code,{children:`axes`})})]})}),(0,d.jsxs)(t.tbody,{children:[(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`a strip`}),(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`stripNavigator`})}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`axis`}),` or `,(0,d.jsx)(t.code,{children:`tracks`})]}),(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`positions`})})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`an ideogram`}),(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`ideogramNavigator`})}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`bands`}),` (`,(0,d.jsx)(t.code,{children:`bands`}),`)`]}),(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`positions`})})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`an overview`}),(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`overviewNavigator`})}),(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`rows`})}),(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`rows`})})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`a miniature`}),(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`miniatureNavigator`})}),(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`tracks`})}),(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`both`})})]})]})]}),`
`,(0,d.jsxs)(t.p,{children:[`An extension's picture is named the same way (`,(0,d.jsx)(t.code,{children:`content: 'rondo:square'`}),`). The ruler `,(0,d.jsx)(t.strong,{children:`rail`}),` is no node: it is what a
section shows when no navigator replaces it. Where navigators go is the host's choice (`,(0,d.jsx)(t.code,{children:`place`}),` and `,(0,d.jsx)(t.code,{children:`size`}),` are hints),
and a host can draw one itself over the same `,(0,d.jsx)(t.code,{children:`NavigatorModel`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.a,{href:`?path=/story/seq-features-navigators--rail`,children:`Features › Navigators`}),` shows each one, including a
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-navigators--gene-region-on-chr-17`,children:`gene region on chromosome 17`}),` and
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-navigators--host-drawn`,children:`one the host draws`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`commands`,children:`Commands`}),`
`,(0,d.jsxs)(t.p,{children:[`Everything the viewer can do is a `,(0,d.jsx)(t.strong,{children:`command`}),` with an id (`,(0,d.jsx)(t.code,{children:`view.fit`}),`, `,(0,d.jsx)(t.code,{children:`section.reverse`}),`, `,(0,d.jsx)(t.code,{children:`refs.add`}),`), run by a key, a
gesture, a menu or an agent through `,(0,d.jsx)(t.code,{children:`viewer.execute(id, context)`}),`. Each command declares what it changes:`]}),`
`,(0,d.jsxs)(t.table,{children:[(0,d.jsx)(t.thead,{children:(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.th,{children:`Kind`}),(0,d.jsx)(t.th,{children:`What it changes`}),(0,d.jsx)(t.th,{children:`Examples`})]})}),(0,d.jsxs)(t.tbody,{children:[(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`patch`})}),(0,d.jsx)(t.td,{children:`the spec: one undo step`}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`section.reverse`}),`, `,(0,d.jsx)(t.code,{children:`refs.add`}),`, a theme edit`]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`preview`})}),(0,d.jsx)(t.td,{children:`a gesture's patch in progress: one step or nothing`}),(0,d.jsxs)(t.td,{children:[`an editing drag, `,(0,d.jsx)(t.code,{children:`preview.cancel`})]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`navigate`})}),(0,d.jsx)(t.td,{children:`what is shown, not the spec`}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`view.focus`}),`, `,(0,d.jsx)(t.code,{children:`view.back`}),`, entering a step`]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`session`})}),(0,d.jsx)(t.td,{children:`the selection, highlights, the cursor`}),(0,d.jsx)(t.td,{children:`selecting, clearing a highlight`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`none`})}),(0,d.jsx)(t.td,{children:`nothing: it only reads`}),(0,d.jsx)(t.td,{children:`copying a link`})]})]})]}),`
`,(0,d.jsx)(t.p,{children:`So a menu can say what Undo will undo, and an agent can tell an edit from a look. A test runs every command of the
default viewer and checks that it changes exactly what its kind says.`}),`
`,(0,d.jsx)(t.h2,{id:`undo-is-the-hosts`,children:`Undo is the host's`}),`
`,(0,d.jsxs)(t.p,{children:[`Seq* owns no undo stack. The `,(0,d.jsx)(t.strong,{children:`history port`}),` lets the host's stack take the spec's edits as steps, next to its own (a
structure's state, say). Only spec patches enter it: undo never moves the viewport or the selection. A mounted viewer
with the default spec gets a stack of its own (`,(0,d.jsx)(t.code,{children:`uiHistory`}),`); a host passes `,(0,d.jsx)(t.code,{children:`hostHistory`}),` over its own stack. See
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-editing--editing`,children:`Features › Editing`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`the-keyboard`,children:`The keyboard`}),`
`,(0,d.jsxs)(t.p,{children:[`The canvas is one tab stop with a `,(0,d.jsx)(t.strong,{children:`keyboard cursor`}),` on its cells. Arrow keys move it, Shift extends the selection as
it goes, Space toggles the cell under it, and Enter focuses it. The view's moves (fit, back, zoom, pan) have keys too,
and `,(0,d.jsx)(t.code,{children:`?`}),` opens a panel listing every key and gesture the view answers to, generated from the commands and the bindings. A
live region says, in words, what the cursor or the hover is on.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Gestures are data, `,(0,d.jsx)(t.code,{children:`{ gesture, modifiers, target, action }`}),`. There are two presets, `,(0,d.jsx)(t.code,{children:`default`}),` (a drag on data selects)
and `,(0,d.jsx)(t.code,{children:`genome-browser`}),` (a drag on data pans), and a host can add, remove or rebind any binding.
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-hover-card-and-keys--keys-panel`,children:`Features › Hover card and keys`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`tooltips-and-the-hover-card`,children:`Tooltips and the hover card`}),`
`,(0,d.jsx)(t.p,{children:`Two parts, kept apart on purpose:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Tooltips are the spec's.`}),` A `,(0,d.jsx)(t.code,{children:`tooltip`}),` node attaches words to data: by data (each item's own field) or by range (a
table of rows over positions), as text or Markdown. Every reader shows the same words, and an SVG export can put them
in its `,(0,d.jsx)(t.code,{children:`<title>`}),`s. `,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-tooltips--by-data`,children:`Features › Tooltips`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`The card is the application's.`}),` The hover card is composed by `,(0,d.jsx)(t.strong,{children:`card providers`}),`, registry entries in the viewer
spec run in order, each adding rows. The viewer's own sections are built-in providers. A host adds one, replaces one
or leaves one out, and it can draw the card itself through the card's port, with its own styles. The floor is the item
and the place: a composition without them gets a warning.
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-hover-card-and-keys--host-card`,children:`Features › Hover card and keys`}),` shows a host's card.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`where-next`,children:`Where next`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-extending--docs`,children:`Extending`}),`: commands, bindings and providers an extension adds.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Stories: `,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-selection--tracks`,children:`Selection`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-highlights--overlapping-channels`,children:`Highlights`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-addressing-bookmarks--bookmarks`,children:`Bookmarks`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-addressing-links--links`,children:`Links`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-track-headers--built-ins`,children:`Track headers`}),` and
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-story--story`,children:`Story`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`For contributors: `,(0,d.jsx)(t.a,{href:`?path=/docs/seq-design-ux-foundations--docs`,children:`Design › UX foundations`}),` and
`,(0,d.jsx)(t.a,{href:`?path=/docs/seq-design-navigators--docs`,children:`Design › Navigators`}),`.`]}),`
`]})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=i(),o(),t(),s()})))()}f();export{u as default};