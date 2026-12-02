import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Stories`}),`
`,(0,c.jsx)(t.h1,{id:`stories`,children:`Stories`}),`
`,(0,c.jsx)(t.p,{children:`A story is a sequence of view states over one spec, like slides. Seq* computes each state, plans the transition between
two states from their difference, and samples it at any time. The application's clock decides what is shown and when:
Seq* runs no animation loop of its own.`}),`
`,(0,c.jsx)(t.h2,{id:`a-step-is-a-full-state`,children:`A step is a full state`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`A story's steps are kept in order, each with an id, a label, its content, its view and its timing.`}),`
`,(0,c.jsxs)(t.li,{children:[`A step's content is a `,(0,c.jsx)(t.strong,{children:`patch`}),` over the spec (small, and it follows edits of the spec) or a `,(0,c.jsx)(t.strong,{children:`full state`}),` (a figure
that must not move when the spec is edited). The writer picks per step, and can convert one into the other.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Keyframes and deltas`}),`, as a video codec or a rewinding game stores them: a full state and a patch over the spec are
keyframes; a patch from another step is a delta. A step is at most `,(0,c.jsx)(t.code,{children:`story.maxChain`}),` deltas (8) from a keyframe, so
reaching any step costs a bounded number of applies. `,(0,c.jsx)(t.code,{children:`story.store: smaller`}),` picks the smallest form per step.`]}),`
`,(0,c.jsx)(t.li,{children:`States in memory share every unchanged subtree, so many states cost what differs. Sampled frames are never stored.`}),`
`,(0,c.jsx)(t.li,{children:`Entering a step is navigation: no undo step, no change to the spec. Edits while a patch step is shown edit the spec;
while a full-state step is shown they are refused, with a hint to edit the step.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`transitions-are-planned-from-the-difference`,children:`Transitions are planned from the difference`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`plan(from, to)`}),` returns plain data: a list of channels, each one property that changes, with its kind, its start and
end values and its time window. An application may inspect, retime, drop or add channels.`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Channel`}),(0,c.jsx)(t.th,{children:`What changes`}),(0,c.jsx)(t.th,{children:`Default`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`view`}),(0,c.jsx)(t.td,{children:`a section's range, the view shown`}),(0,c.jsx)(t.td,{children:`pan when the ranges overlap, else out, across and in`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`number`}),(0,c.jsx)(t.td,{children:`a height, a domain, an opacity`}),(0,c.jsx)(t.td,{children:`tweened`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`color`}),(0,c.jsx)(t.td,{children:`a color or a theme's resolved colors`}),(0,c.jsx)(t.td,{children:`blended in a perceptual space`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`enter`}),(0,c.jsx)(t.td,{children:`a track, layer or section appears, goes`}),(0,c.jsx)(t.td,{children:`fades and grows or shrinks; the layout moves the rest`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`order`}),(0,c.jsx)(t.td,{children:`children reordered`}),(0,c.jsx)(t.td,{children:`each moves to its new place`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`cut`}),(0,c.jsx)(t.td,{children:`anything else`}),(0,c.jsx)(t.td,{children:`switched at the channel's time (the midpoint by default)`})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Data does not animate: data arriving during a transition draws in place. Reduced motion makes every channel a cut;
whether motion plays is the viewer's one setting, `,(0,c.jsx)(t.code,{children:`view.motion`}),` (`,(0,c.jsx)(t.code,{children:`platform`}),`, `,(0,c.jsx)(t.code,{children:`cut`}),`, `,(0,c.jsx)(t.code,{children:`animate`}),`), for jumps and stories
alike.`]}),`
`,(0,c.jsx)(t.h2,{id:`sampling-is-pure-a-frame-is-shown-never-committed`,children:`Sampling is pure; a frame is shown, never committed`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`sample(plan, t)`}),` is deterministic and allocation-free once warm: the same function for preview, scrubbing and export. A
frame is drawn as a transient layer over the shown state. It makes no patch, no revision and no undo step.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-application-owns-the-clock`,children:`The application owns the clock`}),`
`,(0,c.jsxs)(t.p,{children:[`The animation port has two faces, like the history port: the application drives Seq* (`,(0,c.jsx)(t.code,{children:`show(frame)`}),` or
`,(0,c.jsx)(t.code,{children:`progress(plan, t)`}),`, then `,(0,c.jsx)(t.code,{children:`clear()`}),`), and Seq*'s own motions (focus, reveal, a step's view) are plans handed to the
application, so a host that animates a structure's camera runs both on one clock. The default composition runs requested
plans on the page's animation frames; the headless one runs a fake clock frame by frame, which is how a story is
exported.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c,l;function u(){return(u=e((()=>{c=r(),a(),t(),l=[]})))()}u();export{l as __namedExportsOrder,s as default};