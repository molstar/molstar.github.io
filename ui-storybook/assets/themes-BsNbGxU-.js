import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Themes and legends`}),`
`,(0,c.jsx)(t.h1,{id:`themes-and-legends`,children:`Themes and legends`}),`
`,(0,c.jsx)(t.p,{children:`A theme says why a mark has its color or size, as data in the spec, so the canvas, the SVG, a headless render and
another viewer draw it the same way, and a legend can read it back to the reader.`}),`
`,(0,c.jsx)(t.h2,{id:`the-writer-chooses-the-meaning-the-reader-how-it-looks`,children:`The writer chooses the meaning; the reader how it looks`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`In the spec`}),`: each channel of a layer: which field, palette, scale, rules or scheme.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`The reader's`}),`: light or dark, forced colors, a color-blind safe substitution (`,(0,c.jsx)(t.code,{children:`theme.cvdSafe`}),`), where the legend
goes. These change how a meaning is shown, never which, so a published figure still reads for its reader.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A theme never hides a mark.`}),` Hiding items by kind or score is a filter on the layer's data (`,(0,c.jsx)(t.code,{children:`layer.filter`}),`); the
track then shows an "n filtered" chip that clears it.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`a-slot-per-channel`,children:`A slot per channel`}),`
`,(0,c.jsxs)(t.p,{children:[`Each layer reads some channels: `,(0,c.jsx)(t.code,{children:`color`}),`, `,(0,c.jsx)(t.code,{children:`ink`}),` (the letters' color), `,(0,c.jsx)(t.code,{children:`size`}),`, `,(0,c.jsx)(t.code,{children:`opacity`}),`, `,(0,c.jsx)(t.code,{children:`line`}),` (seven styles), `,(0,c.jsx)(t.code,{children:`arrow`}),`
and `,(0,c.jsx)(t.code,{children:`shape`}),`. A channel changes the mark, never its place or what a click finds. Each channel's value is one of five
forms, printed as S-expressions:`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Form`}),(0,c.jsx)(t.th,{children:`Says`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`uniform`})}),(0,c.jsx)(t.td,{children:`one value (a plain string is this form, so every older spec stays valid)`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`field`})}),(0,c.jsxs)(t.td,{children:[`a field's value through a scale: `,(0,c.jsx)(t.code,{children:`(field :name score :scale /views/conservation)`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`rules`})}),(0,c.jsxs)(t.td,{children:[`the first rule whose clauses all hold: thresholds, `,(0,c.jsx)(t.code,{children:`one-of`}),`, `,(0,c.jsx)(t.code,{children:`in`}),` a location`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`scheme`})}),(0,c.jsxs)(t.td,{children:[`a named scheme, with overrides: `,(0,c.jsx)(t.code,{children:`(scheme :name clustal-x)`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`letters`})}),(0,c.jsx)(t.td,{children:`a color by letter, with labeled groups`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`palettes-and-scales`,children:`Palettes and scales`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Palettes are categorical, direct (the field holds a color), binned or continuous, evaluated as Mol*'s value palettes
so a value has one color in MolViewSpec and here.`}),`
`,(0,c.jsx)(t.li,{children:`A value a palette does not list takes the same color everywhere: a published hash of its text, which any reader can
reproduce.`}),`
`,(0,c.jsxs)(t.li,{children:[`A `,(0,c.jsx)(t.strong,{children:`scale`}),` is a node with an address. Layers naming one scale share its domain and palette: one edit changes them
all, in one undo step, and they get one legend. An open end of a domain is the union of what is in view.`]}),`
`,(0,c.jsx)(t.li,{children:`Missing is never zero: a missing value takes the neutral missing color, never a ramp's low end.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`schemes`,children:`Schemes`}),`
`,(0,c.jsxs)(t.p,{children:[`Residue and nucleotide schemes (Clustal X, Zappo, Taylor, hydrophobicity, ESPript and more), number ramps (viridis,
cividis, the pLDDT bins), category palettes (Okabe–Ito, Tableau) and the Giemsa stains are named entries with their
provenance, a dark variant, and whether they are color-blind safe. A scheme is offered only where it fits. The defaults
come from the theme's tokens and pass a color-vision check in both themes. A scheme that is not safe declares a safe
substitute, drawn under the reader's `,(0,c.jsx)(t.code,{children:`theme.cvdSafe`}),`: the protein schemes' is `,(0,c.jsx)(t.code,{children:`classes-safe`}),`, the residue classes on
Okabe–Ito hues; `,(0,c.jsx)(t.code,{children:`classes`}),` stays the default. A layer's default theme belongs to the language, never the host, so one
spec draws alike everywhere; a host recolors through `,(0,c.jsx)(t.code,{children:`--seq-*`}),` tokens.`]}),`
`,(0,c.jsx)(t.h2,{id:`colors`,children:`Colors`}),`
`,(0,c.jsxs)(t.p,{children:[`A color in a spec is a hex literal, a token (`,(0,c.jsx)(t.code,{children:`token:range`}),`) or `,(0,c.jsx)(t.code,{children:`light-dark(a, b)`}),` for a writer's color that must read in
both themes. Ink on a colored mark follows its fill, and the hover outline holds 3:1 against the track it sits on (over
a saturated fill it fails, a double outline, light and dark). In the dark theme a letter cell draws a hairline edge,
since its dark fill sits close to the page.`]}),`
`,(0,c.jsx)(t.h2,{id:`legends`,children:`Legends`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`A legend is derived from a channel, never written: a ramp, steps, swatches or sizes, merged when two say the same, and
honest about values it could not list. It states its domain: over an open domain a ramp says "in view", its ends the
values the view settled on; a categorical key says whether it lists the vocabulary or what was painted.`}),`
`,(0,c.jsxs)(t.li,{children:[`It is a part a host places: beside a track header (a compact one-line form), in a panel, in a band under the canvas
(legends stacked or in a row), or in a Mol* plugin's own legend control. Seq* never draws one over the data. The
host chooses which legends (`,(0,c.jsx)(t.code,{children:`of`}),`, `,(0,c.jsx)(t.code,{children:`omit`}),`); a figure marks a layer's key as not worth showing with `,(0,c.jsx)(t.code,{children:`legend: none`}),`,
which the part and the export both read. No command hides a legend.`]}),`
`,(0,c.jsx)(t.li,{children:`A legend is acted on: click an entry to select its items, Cmd/Ctrl+click to toggle them, hover to highlight them. A
swatch's tooltip says "Click to highlight · the eye hides the layer": a click never hides. Hovering an item outlines
its entry. Every entry is reached from the keyboard. Changing a value's color, a ramp's domain or the scheme is the
application's to offer, through the library's commands (one edit each, previewed).`}),`
`,(0,c.jsxs)(t.li,{children:[`A legend's row has an eye after its title ("Hide Contacts"): it hides the layer (one edit, one undo step), never the
legend. A hidden layer's row stays where it was, dimmed, the eye-off showing it again, its entries inert (the pointer
says so); a legend over several layers has one eye opening the track header's Layers menu: the layers, then Show all
and Hide all (one edit each, disabled when they would change nothing). A host turns the eye off (`,(0,c.jsx)(t.code,{children:`layers: false`}),`)
where the legend is printed. See
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--kinds-of-links-contacts-hidden`,children:`Kinds of links, contacts hidden`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`The active highlight channels show as a row under the legend, with a clear; the row keeps its height when empty, so a
highlight never moves the page (`,(0,c.jsx)(t.code,{children:`channels: reserve`}),`, the default; `,(0,c.jsx)(t.code,{children:`collapse`}),` for a host that wants the space).`]}),`
`,(0,c.jsxs)(t.li,{children:[`An SVG export draws legends in a band outside the data only when asked (`,(0,c.jsx)(t.code,{children:`legend: below`}),` or `,(0,c.jsx)(t.code,{children:`right`}),`).`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`the-small-layers`,children:`The small layers`}),`
`,(0,c.jsx)(t.p,{children:`The ruler (numbering by any scheme, insertion labels as minor ticks), secondary structure, variants, values as bars,
line or area, and ranges with line styles and arrowheads each read their channels from the same grammar.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};