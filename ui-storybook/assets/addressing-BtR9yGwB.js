import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Addressing`}),`
`,(0,c.jsx)(t.h1,{id:`addressing`,children:`Addressing`}),`
`,(0,c.jsx)(t.p,{children:`Everything in a view has an address, so a paper, a notebook, a chat with an agent or another viewer can point at it.`}),`
`,(0,c.jsx)(t.h2,{id:`ids-and-addresses`,children:`Ids and addresses`}),`
`,(0,c.jsxs)(t.p,{children:[`Ids are local: an id only has to be unique among its siblings. A node's address is the path of ids from the root, the
way an IPv6 address is a path of groups: `,(0,c.jsx)(t.code,{children:`/data/p53/features`}),`. `,(0,c.jsx)(t.code,{children:`/data/p53/*`}),` names a whole subtree. What data makes (a
structure's chains, an alignment's rows, items) is reached by forms, such as `,(0,c.jsx)(t.code,{children:`/data/1tup/(chain :id A)`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`A segment can also be a query form, `,(0,c.jsx)(t.code,{children:`(kind :key value)`}),`, which selects among what the path so far names. Forms compose
as MolQL's: each maps over every element the path so far yields and concatenates the results (`,(0,c.jsx)(t.code,{children:`(elements :atom C1)`}),` over
a glycan's three residues gives three atoms; an element with none gives nothing). It is the same grammar meso* uses:`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Address`}),(0,c.jsx)(t.th,{children:`Names`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`/data/p53/(range :from 120 :to 130 :numbering uniprot)`})}),(0,c.jsx)(t.td,{children:`residues 120 to 130 in UniProt numbering`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`/data/1tup/(chain :id A)/(at :label 94A :numbering auth)`})}),(0,c.jsx)(t.td,{children:`one residue by author number and insertion code`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`/data/p53/features/(item :type domain)`})}),(0,c.jsx)(t.td,{children:`every domain`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`/data/1fin/(elements :chain A :beg 10 :end 20 :atom CA)`})}),(0,c.jsx)(t.td,{children:`eleven Cα atoms of CDK2's glycine loop`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`/data/1fin/(elements :chain A :atom CA)/(filter :test (> (prop b-factor) 60))`})}),(0,c.jsx)(t.td,{children:`the mobile ones among them`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`/data/globins/(rect :rows (rows :from "HBA_HUMAN/1-141" :to "HBB_HUMAN/1-146") :columns (range :from 30 :to 60))`})}),(0,c.jsx)(t.td,{children:`a block of an alignment`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`/data/trna/pairs/(rect :a (range :from 10 :to 25) :b (range :from 40 :to 55))`})}),(0,c.jsx)(t.td,{children:`a rectangle of a dot plot`})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Forms have roles, as MolQL's: generators (`,(0,c.jsx)(t.code,{children:`elements`}),`, a structure's schema selection; `,(0,c.jsx)(t.code,{children:`groups`}),`, one key per residue or
atom), a filter over a predicate, modifiers (`,(0,c.jsx)(t.code,{children:`expand`}),`, `,(0,c.jsx)(t.code,{children:`linked`}),`), and combinators (`,(0,c.jsx)(t.code,{children:`merge`}),`, `,(0,c.jsx)(t.code,{children:`intersect`}),`, `,(0,c.jsx)(t.code,{children:`except`}),`).
Inside a predicate, operators take their operands in order (`,(0,c.jsx)(t.code,{children:`(> (prop b-factor) 60)`}),`); everywhere else, params are
named. A predicate reads properties: a chain, a residue's number or component, an atom's name or element, a value from
an annotation, or one an extension adds.`]}),`
`,(0,c.jsxs)(t.p,{children:[`A schema selection is the record a structure viewer speaks: its fields have short names (`,(0,c.jsx)(t.code,{children:`:chain`}),`, `,(0,c.jsx)(t.code,{children:`:auth-seq`}),`) and
MolViewSpec's long ones (`,(0,c.jsx)(t.code,{children:`:label_asym_id`}),`, `,(0,c.jsx)(t.code,{children:`:auth_seq_id`}),`), both read, the short one printed. Several items can be
written as records (`,(0,c.jsx)(t.code,{children:`:items [(fields :chain A :seq 33) (fields :chain B :seq 145)]`}),`) or as columns
(`,(0,c.jsx)(t.code,{children:`:chain [A B] :seq [33 145]`}),`), which mean the same.`]}),`
`,(0,c.jsx)(t.p,{children:`Rects (two ranges over two axes) can be selected, highlighted, focused and linked just like ranges.`}),`
`,(0,c.jsx)(t.h2,{id:`your-own-refs`,children:`Your own refs`}),`
`,(0,c.jsxs)(t.p,{children:[`A `,(0,c.jsx)(t.code,{children:`refs`}),` container holds names you define, each pointing at an address: `,(0,c.jsx)(t.code,{children:`/refs/dbd`}),` for the DNA-binding domain, say. A
ref works anywhere an address does: in layers, focus, commands, links and other refs. Bookmarks and location sets are
refs. When a node moves or is renamed, everything that names it is rewritten. A ref whose target is gone is reported,
and the rest of the spec still opens.`]}),`
`,(0,c.jsx)(t.h2,{id:`what-acts-on-addresses`,children:`What acts on addresses`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Commands`}),`: focus, reveal, select, highlight, hover, step a snapshot. Every command with a target takes an address,
so a link, a menu, a key, an agent and a test all drive the view the same way.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Links`}),`: an action plus an address, in Mol*'s link grammar, for example `,(0,c.jsx)(t.code,{children:`!seq-focus=/refs/dbd`}),`. One link can carry
both Mol*'s and Seq*'s keys, and each viewer runs the keys it knows.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Copy link`}),`: the view gives back the address of whatever is under the pointer or selected, in its shortest stable
form: a ref if one names it, otherwise ids and forms.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`The showcases to come: a text whose links drive a view and a structure; copy link from the view back into text; and one
location addressed in several numberings.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};