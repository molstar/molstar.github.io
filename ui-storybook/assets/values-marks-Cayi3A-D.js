import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Values marks`}),`
`,(0,c.jsx)(t.h1,{id:`values-marks`,children:`Values marks`}),`
`,(0,c.jsx)(t.p,{children:`A reader of a genome-wide association plot sees the SNPs as dots at their height (-log10 p) and a line at the
genome-wide significance threshold (7.3, p = 5e-8): the dots over it are the finding. A reader of a signal track sees a
zero line or the mean it is read against. A writer says where the line is, once, in the spec, and it stays right at
every zoom, on a linear or a log scale, in light and dark.`}),`
`,(0,c.jsx)(t.h2,{id:`a-param-of-the-layer`,children:`A param of the layer`}),`
`,(0,c.jsxs)(t.p,{children:[`A `,(0,c.jsx)(t.code,{children:`values`}),` layer takes `,(0,c.jsx)(t.code,{children:`reference`}),`: up to four lines, each `,(0,c.jsx)(t.code,{children:`{ at, label?, color?, style? }`}),` (language `,(0,c.jsx)(t.code,{children:`0.11.0`}),`). `,(0,c.jsx)(t.code,{children:`at`}),` is
a value of the layer's y scale (on a log scale 5e-8 stays 5e-8); `,(0,c.jsx)(t.code,{children:`label`}),` names the line for people; `,(0,c.jsx)(t.code,{children:`color`}),` is a color
or token (default the muted text ink); `,(0,c.jsx)(t.code,{children:`style`}),` is `,(0,c.jsx)(t.code,{children:`solid`}),`, `,(0,c.jsx)(t.code,{children:`dashed`}),` (the default) or `,(0,c.jsx)(t.code,{children:`dotted`}),`.`]}),`
`,(0,c.jsx)(t.p,{children:`The line is a hairline across the well, drawn over the bars, the profile and the dots and under the hover. It is never
hit and never hovered: its value is in the label and the accessible text.`}),`
`,(0,c.jsx)(t.h2,{id:`through-the-layers-scale`,children:`Through the layer's scale`}),`
`,(0,c.jsxs)(t.p,{children:[`A line sits where a value at it sits, headroom included, so a dot at the threshold and its line coincide. On a log scale
`,(0,c.jsx)(t.code,{children:`at <= 0`}),` is not on the scale: no line. On a closed domain a line outside it is not drawn (said once), as clamping would
claim a position it does not have. On an open end the lines are part of what the end is computed from, so a track whose
tallest SNP is 6.1 still shows its 7.3 line, and a plot with no significant SNP is seen to have none.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-label`,children:`The label`}),`
`,(0,c.jsx)(t.p,{children:`A label draws at the right end, above the line, 10 px in the muted ink over a patch of the well's ground, only when the
well is at least 40 px tall; near the top it goes below the line; of two overlapping labels the later is dropped and its
line stays. The text is the label and the value ("genome-wide · 7.3", the value as the legends write one); a line
without a label draws the value alone, so a height reads without a y axis. The accessible text reads "reference line at
7.3 (genome-wide)".`}),`
`,(0,c.jsx)(t.h2,{id:`not-here`,children:`Not here`}),`
`,(0,c.jsx)(t.p,{children:`A band between two values, a line from a field, a baseline other than zero, a y axis with ticks.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};