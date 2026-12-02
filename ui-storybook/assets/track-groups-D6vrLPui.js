import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Track groups`}),`
`,(0,c.jsx)(t.h1,{id:`track-groups`,children:`Track groups`}),`
`,(0,c.jsx)(t.p,{children:`A writer puts a section's tracks under named groups ("Features", "Variants", "Signals"); a reader folds a group to one
row that still shows what its tracks hold, and opens it again, as often as they scroll. A section of 30 tracks then
reads as six rows.`}),`
`,(0,c.jsx)(t.h2,{id:`a-group-is-the-writers-its-fold-the-readers`,children:`A group is the writer's, its fold the reader's`}),`
`,(0,c.jsxs)(t.p,{children:[`A `,(0,c.jsx)(t.code,{children:`group`}),` is a node of the spec (language `,(0,c.jsx)(t.code,{children:`0.11.0`}),`): a section's child holding tracks, one level deep, with a `,(0,c.jsx)(t.code,{children:`label`}),`,
the opening state `,(0,c.jsx)(t.code,{children:`collapsed`}),`, `,(0,c.jsx)(t.code,{children:`hidden`}),`, and `,(0,c.jsx)(t.code,{children:`summary`}),` (`,(0,c.jsx)(t.code,{children:`auto`}),`, `,(0,c.jsx)(t.code,{children:`none`}),`, or one of its own tracks). Its tracks are its
children, so a track in a group has the address `,(0,c.jsx)(t.code,{children:`/views/v/<section>/<group>/<track>`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Folding is session state, as a tree's clades are: a click on the header folds or opens one group and is not an undo
step; Collapse all and Expand all are jumps of the view's history, so Alt+Left brings the folds back with the window.
"Keep these folds as the opening state" writes the folds shown into the groups' `,(0,c.jsx)(t.code,{children:`collapsed`}),`, one patch.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-header-and-the-folded-row`,children:`The header and the folded row`}),`
`,(0,c.jsx)(t.p,{children:`An open group draws a header line above its first track: a chevron, its label, and on hover its slots and "⋯"; its
tracks' labels are indented. A folded group is one row: its label column the header with a quiet count ("3 tracks"), its
band the summary.`}),`
`,(0,c.jsx)(t.p,{children:`The summary draws each of the group's tracks in its layer's summary form, in one band: ranges in one shared lane without
labels; values as thin strips, at most four. Secondary structure, variants and pairs lay their own lanes, and a rows
track's consensus row is not built (a rows track is left out). Letters, logos and rulers are left out. A writer may name
one of the group's tracks as its summary instead: that track shows only while the group is folded.`}),`
`,(0,c.jsx)(t.h2,{id:`elsewhere`,children:`Elsewhere`}),`
`,(0,c.jsxs)(t.p,{children:[`Text and ring layouts draw every group open, with no header line. An exported figure draws the folds it is given. A
ranges track can also be drawn in one lane with its labels off (`,(0,c.jsx)(t.code,{children:`lanes: 'one'`}),`), the form a folded group draws its
ranges in.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};