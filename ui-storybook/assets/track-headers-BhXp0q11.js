import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Track headers`}),`
`,(0,c.jsx)(t.h1,{id:`track-headers`,children:`Track headers`}),`
`,(0,c.jsx)(t.p,{children:`A track's header is its line in the label column: its name, its states and its actions. A section's header is a line
above its first track, drawn only when a section entry gives it a slot. Hidden tracks are the application's: the view
draws nothing for them.`}),`
`,(0,c.jsx)(t.h2,{id:`actions-are-entries`,children:`Actions are entries`}),`
`,(0,c.jsx)(t.p,{children:`Every action (hide, color, layers, move) is a registry entry that names a command, the built-ins included. A host adds
its own (such as "color by this track" for a structure viewer) or leaves a built-in out. Actions show in fixed slots
while the pointer or the keyboard cursor is on the track, with the "⋯" at the column's end and the slots left of it; on
touch, a tap on the label shows them and a tap on a slot runs it. Every entry is also in the track's menu.`}),`
`,(0,c.jsx)(t.h2,{id:`states-are-chips`,children:`States are chips`}),`
`,(0,c.jsxs)(t.p,{children:[`What is not shown is a count chip: "12 filtered", "1 layer hidden". On a short track or in a narrow column they become
small marks, all of them or none, their words in the mark's card. A click undoes one in one step (the "n filtered" chip
even in a viewer without the header actions); its menu brings back one thing at a time. A hidden track leaves no chip
and no line (hiding never moves the view): the application lists the hidden tracks and restores them (the toolbar's eye
button, `,(0,c.jsx)(t.code,{children:`mountHiddenTracks`}),`), and the menu's "Show hidden" does too.`]}),`
`,(0,c.jsx)(t.h2,{id:`drawn-or-the-hosts-own`,children:`Drawn or the host's own`}),`
`,(0,c.jsxs)(t.p,{children:[`By default the slots and chips are drawn on the canvas, so they scroll and export with the picture. A host may instead
place its own DOM parts over the same header geometry, which the viewer publishes; Seq* ships a reference set built on
`,(0,c.jsx)(t.code,{children:`@molstar/ui`}),`. Exported figures look the same either way.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-menu`,children:`The menu`}),`
`,(0,c.jsxs)(t.p,{children:[`The "⋯" slot, the menu key or a secondary click open the menu for what is under the pointer: an item's entries first,
then its track's and its section's. Where a secondary click opens it is the composing application's choice; with Shift
it is always the browser's own menu. A submenu (Color, Layers, Show hidden) opens beside its row, never in the menu's
place, when clicked or when the pointer rests on its row; the menu's clicks and hover never reach the view below it. The
Layers submenu ends with a separator and Show all and Hide all (one edit each, disabled with their reason when they
would change nothing); the legend's eye menu is the same menu. A track whose lanes scroll inside it (more than its cap
holds) offers "Show every lane" (its `,(0,c.jsx)(t.code,{children:`height`}),` becomes `,(0,c.jsx)(t.code,{children:`content`}),`); a track at `,(0,c.jsx)(t.code,{children:`content`}),` offers "Cap the lanes" (the
`,(0,c.jsx)(t.code,{children:`height`}),` removed): one edit and one undo step each, never on a ring's track.`]}),`
`,(0,c.jsx)(t.h2,{id:`stories`,children:`Stories`}),`
`,(0,c.jsx)(t.p,{children:`See them under Features / Track headers: the built-ins drawn and as DOM parts, a host's entry beside a built-in left
out, the hidden tracks' list, short tracks, a ring through its menu, a host's own widget placed from the published
geometry, and "Color by this track" with the fake structure viewer (shared with Features / Structure link).`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};