import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Molecules`}),`
`,(0,c.jsx)(t.h1,{id:`molecules`,children:`Molecules`}),`
`,(0,c.jsxs)(t.p,{children:[`What is not a linear polymer of letters: a ligand, an ion, a drug, a glycan, and the modified residues inside a polymer.
Seq* holds `,(0,c.jsx)(t.strong,{children:`pointers and labels, never chemistry`}),`: a component code, a SMILES or a GlyTouCan id is a string it
matches and shows; parsing and depicting chemistry is a host's. Built in the fourth slice (language 0.5.0).`]}),`
`,(0,c.jsx)(t.h2,{id:`kinds`,children:`Kinds`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`A `,(0,c.jsx)(t.strong,{children:`molecule`}),` sits beside a sequence: its positions are its components (one for ATP, several for a glycan), it
carries identifiers as open words (`,(0,c.jsx)(t.code,{children:`ccd:ATP`}),`, `,(0,c.jsx)(t.code,{children:`smiles:…`}),`, `,(0,c.jsx)(t.code,{children:`glytoucan:…`}),`), and optionally its heavy atoms as a second
form. Its residues and atoms are joined by a many-to-one map applied only at a path's ends.`]}),`
`,(0,c.jsxs)(t.li,{children:[`A `,(0,c.jsx)(t.strong,{children:`modified residue`}),` keeps its parent's letter (MSE draws as M, PSU as U) and carries its component, marked on the
letter and named on hover; several components at one position are all kept. A modification known by name only (a
UniProt PTM) is a `,(0,c.jsx)(t.code,{children:`modified`}),` range, found by the same query: `,(0,c.jsx)(t.code,{children:`(filter :test (= (prop modified) true))`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`A `,(0,c.jsx)(t.strong,{children:`complex`}),` has `,(0,c.jsx)(t.strong,{children:`units`}),` (chains and molecules in a structure, each with its author numbering); copies are derived.
Its `,(0,c.jsx)(t.strong,{children:`links`}),` (a drug on a lysine, a glycan on an asparagine, a disulfide) are a pairs node.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`queries`,children:`Queries`}),`
`,(0,c.jsxs)(t.p,{children:[`A structure's parts are selected with one record, as MolViewSpec and MolQL write it:
`,(0,c.jsx)(t.code,{children:`(elements :component HEM :atom FE)`}),` gives 4HHB's four irons, `,(0,c.jsx)(t.code,{children:`(elements :chain A :beg 10 :end 20 :atom CA)`}),` eleven of
CDK2's Cα atoms. The finest field says how deep it goes: chains, residues or atoms. `,(0,c.jsx)(t.code,{children:`(groups …)`}),` gives one key per
residue (or atom, unit, molecule), and a filter tests any property. Chains and molecules as nodes stay `,(0,c.jsx)(t.code,{children:`(chain …)`}),` and
`,(0,c.jsx)(t.code,{children:`(molecule …)`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`on-an-axis`,children:`On an axis`}),`
`,(0,c.jsx)(t.p,{children:`A modified residue is drawn as its parent's letter with a mark: a dot at the cell's corner by default (a tick above the
strip when zoomed out), or its code in place of the letter (as Mol*'s sequence panel), or an outlined cell, or nothing;
the track's choice. None of these widens a cell: the default is compact. A row of markers by kind, as UniProt's feature
viewers draw, is a ranges track over the sites.`}),`
`,(0,c.jsxs)(t.p,{children:[`A molecule is a chip in every layout by default (its label, a fixed slot, however many residues it has); its residues
(labeled by their codes) or its atoms (by their element symbols) by patch, `,(0,c.jsx)(t.code,{children:`block.form`}),`, one undo step, which changes
that one block while the rest of the section still follows the complex. A section of a complex lays out a block a unit:
polymers first, then glycans, ligands and ions; water is left out unless asked; copies are one block, “×200” for a
capsid's. A chip is hit, hovered and selected as its whole molecule. Links are arcs, each end on its own chain. Where a
molecule binds, and whether hovering it lights its linked sites (`,(0,c.jsx)(t.code,{children:`links.hover`}),`), is the application's to turn on; the
examples turn it on. Hovering a residue says its component and name (`,(0,c.jsx)(t.code,{children:`PSU (pseudouridine)`}),`), an atom its name, element
and residue; the hover carries the molecule's identifiers for a host's card.`]}),`
`,(0,c.jsxs)(t.p,{children:[`See it in `,(0,c.jsx)(t.strong,{children:`Features › Molecules`}),`: A section of a complex, Whole, residues, atoms, Modified residues, As text and Two
hundred copies, each in the light and the dark theme. On the recorded entries, each with `,(0,c.jsx)(t.code,{children:`links.hover`}),` on:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-globins-hemoglobin--hemoglobin`,children:`Hemoglobin`}),` (4HHB's hemes, the heme molecule with its atoms,
a chip ×4), `,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-trna-views--arcs`,children:`tRNA-Phe's arcs`}),` (1EHZ's fourteen modified residues marked,
found by their bookmark), `,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-antibody-views--fc-glycan`,children:`the Fc and its N297 glycan`}),` and
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-antibody-views--glycan-residues`,children:`its residues`}),` (3AVE's branched glycan, a chip or its
residues by one patch) and `,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-p53-structure--structure`,children:`p53's structure`}),` (2OCJ's four chains and
zincs, P04637 mapped by SIFTS and by an alignment).`]}),`
`,(0,c.jsx)(t.h2,{id:`reading`,children:`Reading`}),`
`,(0,c.jsxs)(t.p,{children:[`From the `,(0,c.jsx)(t.code,{children:`seq`}),` format, and from mmCIF through an opt-in runtime on `,(0,c.jsx)(t.code,{children:`@molstar/io`}),`'s reader. Sharing the parsed
representation with a host such as Mol*, rather than parsing again, is a design of its own: the seq data ports.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};