import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Seq data ports`}),`
`,(0,c.jsx)(t.h1,{id:`seq-data-ports`,children:`Seq data ports`}),`
`,(0,c.jsx)(t.p,{children:`An application that already holds a structure in memory (a 3D viewer's model) can give Seq* its chains, residues and
values without downloading or parsing the file again. Seq*'s own file reading is the default of the same path: the
application replaces a reader for the data it holds, and nothing else changes.`}),`
`,(0,c.jsx)(t.h2,{id:`one-path`,children:`One path`}),`
`,(0,c.jsxs)(t.p,{children:[`Every format has one reader, a data adapter. The core's readers are the defaults; an application's adapter answers from
memory for the entries it holds and hands the rest to the default. The spec still names the data by its file (`,(0,c.jsx)(t.code,{children:`format`}),`,
`,(0,c.jsx)(t.code,{children:`uri`}),`), so the same spec opens with the application and without it. Data with no file (an edited model) may be named by
a `,(0,c.jsx)(t.code,{children:`ref`}),` the application understands, and is said to be not portable.`]}),`
`,(0,c.jsx)(t.h2,{id:`a-structure-described-once`,children:`A structure, described once`}),`
`,(0,c.jsx)(t.p,{children:`Every reader of a structure fills one neutral description (entities, chain instances, residues, links, named values such
as B-factors or pLDDT), named in mmCIF's words. One converter turns it into Seq*'s nodes, with keys taken from the
data's identifiers, so a selection or a bookmark made with the file holds with the application's data, and the reverse.`}),`
`,(0,c.jsx)(t.h2,{id:`updates-and-the-way-back`,children:`Updates and the way back`}),`
`,(0,c.jsx)(t.p,{children:`When the application edits its structure (a chain removed, a residue mutated), its adapter says so and the source is
read again in place: nodes keep their identity by key, what was removed is dropped and said once. Annotations go back to
the application as rows on its units, which it writes in its own terms.`}),`
`,(0,c.jsx)(t.h2,{id:`in-the-storybook`,children:`In the Storybook`}),`
`,(0,c.jsxs)(t.p,{children:[`The fake structure viewer serves 2OCJ from its own table (its chains, entities, compounds, bonds and each residue's
B-factor): `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-host-data--served-by-the-fake`,children:`Host data`}),` shows the B-factors of two chains
reading from it and the nodes it brings, with no file read, and dropping a chain is followed by the sequences a frame
later. A button composes the same spec with the default adapter, which reads the file: the same nodes. A table that
carries pLDDT (a predicted model) serves it by name the same way; 2OCJ is a crystal structure and has none.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};