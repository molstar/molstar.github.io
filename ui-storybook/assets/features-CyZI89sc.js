import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Design/Features`}),`
`,(0,c.jsx)(t.h1,{id:`features`,children:`Features`}),`
`,(0,c.jsx)(t.p,{children:`What this version contains and will contain. Each feature links its story here once it runs.`}),`
`,(0,c.jsx)(t.h2,{id:`built`,children:`Built`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Editing`}),`: every edit is a patch, and patches are the only undoable changes.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`patches on streamed things: a bookmark on a transcript read by region is a patch whether or not the transcript is
held, stays (waiting) when its region is evicted, undoes and redoes either way; a jump on it says what it waits for,
asks the source where the transcript is and runs when it arrives, and a key the source does not have is said once:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-addressing-bookmarks--bookmarks`,children:`Features › Addressing › Bookmarks`}),`;`]}),`
`,(0,c.jsxs)(t.li,{children:[`patches through the viewer's commands (hide, show, move a track, color a layer, add a bookmark), each one step of a
host's undo stack that also holds the host's own state:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-editing--editing`,children:`Features › Editing`}),`;`]}),`
`,(0,c.jsx)(t.li,{children:`undo and redo through the host, in order, the host's steps between the viewer's, and a track added as one patch, the
SVG export following: the same story;`}),`
`,(0,c.jsx)(t.li,{children:`previews: a drag's transient change, each move replacing the last, ending in one patch on release or nothing on Esc:
the same two stories;`}),`
`,(0,c.jsx)(t.li,{children:`rebase: a patch that lands mid-gesture leaves the preview over the new spec, and drops it when what it resizes is
gone: tested, not shown in a story.`}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`The small layers`}),`: the ruler, secondary structure, variants, values as a line and an area, ranges as lines and with
arrowheads, each drawn by the canvas and by `,(0,c.jsx)(t.code,{children:`renderSvg`}),` from one spec and hit alike, on a reversed or collapsed axis
as on a plain one:`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`the ruler: labels at steps of 1, 2 or 5 × 10ⁿ that never overlap, insertion labels (100A) as minor ticks where there
is room, the numbering a spec param (a built-in or a sequence's declared one: Kabat, IMGT), a reversed axis counting
down;`}),`
`,(0,c.jsx)(t.li,{children:`secondary structure: helices and strands as blocks, the strand's arrowhead on the piece holding its C-terminal end
whatever the direction, the origin or the codon map, 200 copies drawn as one;`}),`
`,(0,c.jsx)(t.li,{children:`variants: a stem and a head a site, the heads of one site stacked, a count strip where sites are under a pixel;`}),`
`,(0,c.jsx)(t.li,{children:`values as a line (held over half cells at its ends and gaps, broken by missing values) and an area;`}),`
`,(0,c.jsxs)(t.li,{children:[`ranges' line styles anchored to their content and arrowheads on the ends they point to:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-layers--ruler`,children:`Features › Layers`}),`, one story a layer, in the light and the dark theme;`]}),`
`,(0,c.jsxs)(t.li,{children:[`each track in its well, a squircle its data is clipped to, with a padding inside it (top, bottom or both), and every
emphasis a squircle:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-layers--tracks-in-their-wells`,children:`Features › Layers › Tracks in their wells`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`The builder`}),`: `,(0,c.jsx)(t.code,{children:`createSeqSpec`}),` shown as code beside the view it builds:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-builder--first-view`,children:`Features › Builder`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Region reads`}),`: pairs, contact maps and matrices read by region, drawn coarse to fine:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-pairs--zoomed-out`,children:`Features › Region reads`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/docs/seq-design-region-reads--docs`,children:`the Design page`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Across sections`}),`: two genomes stacked with their alignment as ribbons in a band between them (a bridge), locked or
moved together over the band, aligned with Shift+A, three genomes chained, a liftover (an old assembly's genes drawn
on the new one through the chain read by region):
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-across-sections--two-genomes-at-the-fit`,children:`Features › Across sections`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/docs/seq-design-across-sections--docs`,children:`the Design page`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Genotypes`}),`: a VCF's samples as a matrix of genotype classes, each row named by its sample, read by region:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-formats-vcf--genotypes`,children:`Features › Genome formats › VCF › Genotypes`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Addressing`}),`: addresses as `,(0,c.jsx)(t.code,{children:`path/(query :key value)`}),`, resolved and printed back.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`refs and bookmarks, on dynamic nodes too (they wait until the node arrives, then resolve):
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-addressing-bookmarks--bookmarks`,children:`Features › Addressing › Bookmarks`}),`, with a short text
whose links move the view the same way;`]}),`
`,(0,c.jsxs)(t.li,{children:[`links in a text that focus, highlight and select; one residue in two numberings; copy link:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-addressing-links--links`,children:`Features › Addressing › Links`}),`;`]}),`
`,(0,c.jsx)(t.li,{children:`the selection and the focus as addresses: the status lines of the Links and Selection stories.`}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Selection`}),`: the default gesture grammar.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`click, shift and toggle clicks, drag-select, several ranges (Cmd/Ctrl+drag adds, Alt/Option+drag removes, Shift
extends the anchor's range), Esc; the keyboard cursor with its arrows, Space and Enter:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-selection--tracks`,children:`Features › Selection`}),`;`]}),`
`,(0,c.jsxs)(t.li,{children:[`projection: a selection on one section shown on another through the maps, lighter:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-selection--protein-on-its-gene`,children:`Features › Selection › Protein on its gene`}),`: a drag on
the gene's letters, the protein showing the codons, in the canvas and in the SVG; a drag over nucleotides snaps to
whole codons at both ends;`]}),`
`,(0,c.jsx)(t.li,{children:`the selection drawn as one band a section (column) or a box a track (tracks): the shape toggle of those stories.`}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Navigation`}),`: pan and zoom by hand (drag, wheel, pinch), jumps that animate (focus, fit, reveal, step zooms; a cut
under reduced motion), and the view's history of jumps: a double-click on what is focused goes back,
Shift+double-click and `,(0,c.jsx)(t.code,{children:`-`}),` zoom out, `,(0,c.jsx)(t.code,{children:`0`}),` fits, Alt+Left, Backspace or the mouse's back button go back, Alt+Right
forward: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-selection--tracks`,children:`Features › Selection`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Security bounds`}),`: a spec comes from a URL, a link or an agent, so what it sizes is refused with a coded issue
before the work starts: its size (64 MB), depth (256), query depth (64), column length and block values (2^24); the
issues kept are bounded too (the first 10 of a code, at most 100 a node). The viewer holds them on its patches,
previews, story steps and whole roots (a load rejects with the issues), and its store on tables and nodes: tested, not
shown in a story.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`The axis`}),`: a section's direction (`,(0,c.jsx)(t.code,{children:`genomic`}),`, `,(0,c.jsx)(t.code,{children:`reversed`}),`, following another), another system's letters on a section
(a protein a codon wide on its gene), collapsed introns of zero width on every layout:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-coordinates--protein-and-gene-on-one-axis`,children:`Features › Coordinates`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Themes and legends`}),`: field palettes, rules, schemes (Clustal X, ESPript, `,(0,c.jsx)(t.code,{children:`classes`}),` and its safe substitute), shared
domains as `,(0,c.jsx)(t.code,{children:`scale`}),` nodes, size channels, a reader's color-blind substitution, legends a host places, each stating its
domain ("in view" over an open one), each with an eye hiding its layer (the row kept, dimmed):
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-themes--themes`,children:`Features › Themes`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--kinds-of-links-contacts-hidden`,children:`Features › Genome Ring › Kinds of links, contacts hidden`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Layouts`}),`: tracks whose heights fit their content, text and alignment figures, blocks (a row, a stack, chips of one
position), rings with a window a linear detail follows, through one layout interface:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-text--text`,children:`Features › Text`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-complex-blocks--row`,children:`Examples › Complex › Blocks`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-plasmid-ring--ring`,children:`Examples › Plasmid › Ring`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Navigators`}),`: the ruler rail on every linear section, strips, an ideogram, a vertical overview, a miniature, a zoom
strip: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-navigators--rail`,children:`Features › Navigators`}),`; a host's own picture, registered
(`,(0,c.jsx)(t.code,{children:`<id>:<name>`}),`): `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-navigators--coverage-strip`,children:`a coverage strip`}),`; a navigator the host draws
itself through the viewer's navigator model: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-navigators--host-drawn`,children:`host-drawn`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Pairs, grids and dot plots`}),`: arcs above and below, chords on a ring, crossing pairs split, a grid's own section
with its crosshair, rectangles and navigation, linked pairs lit from a hovered or selected range:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-trna-views--arcs`,children:`Examples › tRNA`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-complex-pae-and-contacts--pae`,children:`Examples › Complex › PAE and contacts`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`The logo and the rows layer`}),`: a conservation logo, an alignment's rows beside their tree, clades folded to a
summary row, row columns (a row's fields, identity, length) ordered by a title's click, pinned rows, 10,000 rows held
and millions lazy: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-globins-rows--family`,children:`Examples › Globins › Rows`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-rows--columns`,children:`Features › Rows`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Files and formats`}),`: FASTA, aligned FASTA, Stockholm, Newick, and tables as TSV, CSV, JSON, MessagePack and GFF3,
one source over several sequences: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-files--uniprot-entry`,children:`Features › Files`}),`; queries over
them: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-query--query-box`,children:`Features › Query`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Numbering schemes`}),`: a sequence's declared numbering (Kabat, IMGT) read by queries, addresses, the ruler and the
hover, insertions labelled, the positions it does not number marked; a range written backwards in IMGT is an invalid
label, said with its hint: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-antibody-views--schemes`,children:`Examples › Antibody`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-antibody-views--design-numberings`,children:`Design numberings`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Language versions`}),`: every built-in layer type declares its fallback (`,(0,c.jsx)(t.code,{children:`none`}),` or the simpler type a reader without it
draws); a spec of a newer minor version with a kind this reader lacks gets a warning, not an error, and is drawn as
far as it is known; every example view's spec round-trips through MessagePack.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Interaction`}),`: the keyboard cursor over an alignment's rows and a grid's y, crossing the gaps between blocks (tracks
of blocks, and a grid over two sections of blocks down its y too); the hover card and the keys panel (a port a host
can replace); overlapping highlight channels; copying the selection's letters as shown:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-hover-card-and-keys--hover-card`,children:`Features › Hover card and keys`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-highlights--overlapping-channels`,children:`Features › Highlights`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Stories`}),`: steps as full states or patches, a player on the application's clock, a step's view:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-story--story`,children:`Features › Story`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Export`}),`: SVG and PNG, the same picture as the canvas, with an accessible structure; the `,(0,c.jsx)(t.code,{children:`seq-render`}),` command line.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`The datasets`}),`: p53 (its tracks, its gene, a text figure, its chromosome by region), Globins, Plasmid, tRNA, Complex
and Antibody, each with an index of its sources and licences:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-p53-chromosome--chromosome`,children:`Examples › p53 › Chromosome`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`The structure link`}),`: hover, selection and focus both ways with a structure viewer (a fake here, its host's adapter
over `,(0,c.jsx)(t.code,{children:`structureFacts`}),`), chain maps by `,(0,c.jsx)(t.code,{children:`priority`}),` and `,(0,c.jsx)(t.code,{children:`via`}),`, a structure colored by a track:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-structure-link--hover-both-ways`,children:`Features › Structure link`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Host data`}),`: a host serves its own data through a data adapter (`,(0,c.jsx)(t.code,{children:`withAdapter`}),`), no file read, and an edit reopens
the source in place: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-host-data--served-by-the-fake`,children:`Features › Host data`}),`; a section of the
host's own complex, a block a unit, reflowed when the host drops or restores a chain:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-host-data--the-hosts-complex`,children:`Features › Host data › The host's complex`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Track headers`}),`: actions beside a track's label (drawn or as DOM parts), the state chips and marks, a host's entry
and widget: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-track-headers--built-ins`,children:`Features › Track headers`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Legends placed by the host`}),`: one legend part, compact or full, vertical or horizontal, a layer's `,(0,c.jsx)(t.code,{children:`legend: none`}),`:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-legends--legend-placements`,children:`Features › Legends`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`A minimal viewer`}),`: the layer types and layouts a spec lists, nothing else in its bundle.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Extensions`}),`: an extension's descriptor (its id the namespace of everything it ships), a layer type named
`,(0,c.jsx)(t.code,{children:`<id>:<name>`}),` with its fallback, its plain params and its keys on built-in nodes, a scheme, a command and a binding; a
reader without it draws the fallback and says which extension the figure needs; registered and taken away at run time:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-extensibility--toggled-at-run-time`,children:`Features › Extensibility`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Molecules`}),`: complexes of units sharing molecules, copies addressed by unit, a section of a complex as blocks, whole
residues or atoms (`,(0,c.jsx)(t.code,{children:`block.form`}),`), modified residues marked, links drawn as arcs:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-molecules--section-of-a-complex`,children:`Features › Molecules`}),`; the examples on the new kinds
(4HHB's hemes, 1EHZ's modified residues, 3AVE's Fc glycan, an antibody-drug conjugate):
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-globins-hemoglobin--hemoglobin`,children:`Examples › Globins › Hemoglobin`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Maps between structures and sequences`}),`: numberings by `,(0,c.jsx)(t.code,{children:`offset`}),` and `,(0,c.jsx)(t.code,{children:`segments`}),`, `,(0,c.jsx)(t.code,{children:`segments`}),` and `,(0,c.jsx)(t.code,{children:`structure`}),` maps with
per-residue status, two maps of one pair chosen by `,(0,c.jsx)(t.code,{children:`priority`}),` or `,(0,c.jsx)(t.code,{children:`via`}),`, pairs, ranges and maps on an alignment's
columns: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-p53-structure--structure`,children:`Examples › p53 › Structure`}),`; a protein over its coding
DNA, the codon connector:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-coordinates--protein-over-its-coding-dna`,children:`Features › Coordinates`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Queries by role`}),`: elements and groups, a filter over typed properties, `,(0,c.jsx)(t.code,{children:`expand`}),` and `,(0,c.jsx)(t.code,{children:`linked`}),`, `,(0,c.jsx)(t.code,{children:`merge`}),`, `,(0,c.jsx)(t.code,{children:`intersect`}),`
and `,(0,c.jsx)(t.code,{children:`except`}),`: `,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-query--items-by-category`,children:`Features › Query`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Services and structure files`}),`: UniProt, PDBe SIFTS and AlphaFold DB from recorded fixtures, a structure file
dropped on the view, an opt-in mmCIF reader:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-services--composing-services`,children:`Examples › Services`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Archives`}),`: a spec with its data files saved and opened as a zip over the assets port, bounded:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-archives--plasmid-saved`,children:`Features › Archives`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Range reads and bigWig`}),`: range reads of assets in `,(0,c.jsx)(t.code,{children:`@molstar/core`}),` and an opt-in bigWig reader:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-p53-signal-from-a-bigwig--signal-from-a-big-wig`,children:`Examples › p53 › Signal from a bigWig`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`A second consumer of the resolved view`}),`: a test-only renderer from the resolved view and the store alone, and a
Nightingale showcase on it as a dev dependency:
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-showcases-nightingale--sequence-and-features`,children:`Showcases › Nightingale`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Genomes`}),`: assemblies and blocks on rows and rings, navigators over blocks and the square, data by region (pairs,
matrices, grids, rows), BED, GFF3, GTF, VCF and GenBank with BGZF and tabix, bridges across sections (synteny, the dot
plot, liftover), contact maps, points and log scales, variants by sample, names indexed; the genome ring as an
extension (`,(0,c.jsx)(t.code,{children:`@molstar/seq-ext-rondo`}),`): `,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-genomes-views--synteny`,children:`Examples › Genomes › Views`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-features-genome-ring--kinds-of-links`,children:`Features › Genome Ring`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Search`}),`: exact, IUPAC and regular expression patterns (an automaton, never backtracking) over every sequence the
view draws, both strands and across a circle's origin, bounded and counted past the cap; every hit lit, a count,
stepping with keys, the hits saved as a set; the box the application's (the stories' own):
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-p53-search--search`,children:`Examples › p53 › Search`}),`,
`,(0,c.jsx)(t.a,{href:`?path=/story/seq-examples-plasmid-search--search-across-the-origin`,children:`Examples › Plasmid › Search`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`planned`,children:`Planned`}),`
`,(0,c.jsx)(t.p,{children:`Version 1's close-out builds these (the author, 2026-11-23).`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Layers and themes`}),`: track groups, summaries and collapse; points, log scales and reference lines on values.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`deferred`,children:`Deferred`}),`
`,(0,c.jsx)(t.p,{children:`Each is deferred until the trigger named for it.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A published JSON Schema`}),`: until an outside reader or an agent tool needs one.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Writers (FASTA, PDF)`}),`: until the first writer extension.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Agent tools`}),`, with the language's docs and agent skill and an agent's editing story: until the language description
and addressing are built.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`A React adapter`}),`: until a React host asks.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Past version 1`}),` (the author, 2026-11-23), each until a dataset, a host or a measurement needs it:`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`keyed joins, and a command to keep a streamed region;`}),`
`,(0,c.jsxs)(t.li,{children:[`the `,(0,c.jsx)(t.code,{children:`pairwise`}),` and `,(0,c.jsx)(t.code,{children:`alignment`}),` map kinds with the orthologs view, computed maps, reversed pairs rows;`]}),`
`,(0,c.jsx)(t.li,{children:`A3M and Clustal, 2bit, BigBed and PAF, a source's assembly, every dataset as an archive;`}),`
`,(0,c.jsx)(t.li,{children:`values and ranges split by sample, two grids on one block pair, a MAF over a genome;`}),`
`,(0,c.jsx)(t.li,{children:`approximate search (an application's matcher);`}),`
`,(0,c.jsx)(t.li,{children:`the glyph atlas and band copy, bigWig's own levels;`}),`
`,(0,c.jsx)(t.li,{children:`one typed configuration, presets, node kinds beyond layer types, the other registries;`}),`
`,(0,c.jsx)(t.li,{children:`rects as addresses, refs in data params, query extension forms;`}),`
`,(0,c.jsx)(t.li,{children:`the structure link on Mol*'s new viewer, one href driving it, BinaryCIF, services live, AlphaFill's transplants;`}),`
`,(0,c.jsx)(t.li,{children:`explicit migrations, until the first breaking change after 1.0.`}),`
`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),t()})))()}l();export{s as default};