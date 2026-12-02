import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Introduction`}),`
`,(0,c.jsx)(t.h1,{id:`mol-ui`,children:`Mol* UI`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`@molstar/ui`}),` is the user interface layer of Mol* v6: a small JSX DOM runtime on core's reactive states
(`,(0,c.jsx)(t.code,{children:`@molstar/ui/dom`}),`), and the foundations every view is built on (`,(0,c.jsx)(t.code,{children:`@molstar/ui/styles/foundations.css`}),`).`]}),`
`,(0,c.jsx)(t.h2,{id:`the-runtime`,children:`The runtime`}),`
`,(0,c.jsxs)(t.p,{children:[`Components run once and build real DOM; states (`,(0,c.jsx)(t.code,{children:`@molstar/core/reactive`}),`) update the nodes they bind. No virtual DOM: a
`,(0,c.jsx)(t.code,{children:`watch`}),` re-renders what changed in a microtask, regions (`,(0,c.jsx)(t.code,{children:`Show`}),`, `,(0,c.jsx)(t.code,{children:`For`}),`) own the structure that comes and goes, and
hidden UI pauses. Its rules are in `,(0,c.jsx)(t.code,{children:`packages/ui/src/dom/_spec/README.md`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-foundations`,children:`The foundations`}),`
`,(0,c.jsxs)(t.p,{children:[`Tokens (`,(0,c.jsx)(t.code,{children:`--msui-*`}),`) and a few layout primitives (`,(0,c.jsx)(t.code,{children:`.msui-*`}),`), in one stylesheet:`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Color`}),`: a theme sets a few base colors (`,(0,c.jsx)(t.code,{children:`data-msui-theme`}),`: light, dark, blue, contrast, auto); every shade is mixed
from them, so a subtree with its own theme gets consistent shades.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Type`}),`: four sizes, each with a line height on the 4px grid; two weights; tabular figures for numbers.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Spacing`}),`: one 4px unit and a scale of its multiples; a control sits in a row, so lists and forms line up.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Shape`}),`: radii by role, elevation only for what floats.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Motion`}),`: three durations and two curves; nothing under reduced motion.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Alignment`}),`: what shares a column, and why. One inset for every text start in a surface, icon slots kept when empty,
a level of nesting that is exactly a slot, one label column for every form, values that start where controls write,
numbers by place.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Switch themes in the toolbar; every foundation story follows it.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};