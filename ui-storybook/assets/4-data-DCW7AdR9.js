import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{c as s,r as c}from"./live.stories-BQ915Xgp.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{title:`Docs/Data`}),`
`,(0,d.jsx)(t.h1,{id:`data`,children:`Data`}),`
`,(0,d.jsxs)(t.p,{children:[`Data reaches a view by one path. A spec names a `,(0,d.jsx)(t.strong,{children:`source`}),`, a `,(0,d.jsx)(t.strong,{children:`format runtime`}),` opens it, and the `,(0,d.jsx)(t.strong,{children:`store`}),` reads from
it by region what the view needs. Your application chooses the runtimes. Seq* never fetches on its own: files are read
through an assets port with a policy, and in-memory data comes through an adapter.`]}),`
`,(0,d.jsx)(t.h2,{id:`sources-and-formats`,children:`Sources and formats`}),`
`,(0,d.jsxs)(t.p,{children:[`A `,(0,d.jsx)(t.code,{children:`source`}),` node says where the data is (`,(0,d.jsx)(t.code,{children:`uri`}),`, or an inline `,(0,d.jsx)(t.code,{children:`value`}),`) and in what `,(0,d.jsx)(t.code,{children:`format`}),`. Next to that, it can say what
the file's columns mean: which `,(0,d.jsx)(t.code,{children:`fields`}),` are the start, the end or the label, whether positions are 0- or 1-based
(`,(0,d.jsx)(t.code,{children:`base`}),`), whether ends are inclusive (`,(0,d.jsx)(t.code,{children:`ends`}),`), and the column `,(0,d.jsx)(t.code,{children:`types`}),`. These conventions belong to the file, so they sit
on the source and every node that reads it shares one open.`]}),`
`,(0,d.jsx)(t.p,{children:`The readers come as format runtimes:`}),`
`,(0,d.jsxs)(t.table,{children:[(0,d.jsx)(t.thead,{children:(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.th,{children:`Runtime`}),(0,d.jsx)(t.th,{children:`Formats`}),(0,d.jsx)(t.th,{children:`Where`})]})}),(0,d.jsxs)(t.tbody,{children:[(0,d.jsxs)(t.tr,{children:[(0,d.jsxs)(t.td,{children:[`the `,(0,d.jsx)(t.code,{children:`seq`}),` format`]}),(0,d.jsx)(t.td,{children:`the protocol written down`}),(0,d.jsx)(t.td,{children:`in the default viewer spec`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`records`}),(0,d.jsx)(t.td,{children:`TSV, CSV, JSON, MessagePack, GFF3 records`}),(0,d.jsx)(t.td,{children:`in the default viewer spec`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`FASTA; aligned FASTA, Stockholm`}),(0,d.jsx)(t.td,{children:`sequences; alignments`}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`@molstar/seq-core/data/…`}),`, listed by a host`]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`bigWig`}),(0,d.jsx)(t.td,{children:`values by region and zoom level`}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`@molstar/seq-core/runtimes/bigwig`}),`, opt in`]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`BED, bedGraph, BEDPE, chrom sizes`}),(0,d.jsx)(t.td,{children:`intervals, values, pairs`}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`@molstar/seq-core/runtimes/bed`}),`, opt in`]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`GFF3, GTF`}),(0,d.jsx)(t.td,{children:`genes and transcripts`}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`@molstar/seq-core/runtimes/gff`}),`, opt in`]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`VCF (tabix)`}),(0,d.jsx)(t.td,{children:`variants and genotypes`}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`@molstar/seq-core/runtimes/vcf`}),`, opt in`]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`GenBank`}),(0,d.jsx)(t.td,{children:`a record's sequence and features`}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`@molstar/seq-core/runtimes/genbank`}),`, opt in`]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:`mmCIF`}),(0,d.jsx)(t.td,{children:`a structure's molecules, chains and values`}),(0,d.jsxs)(t.td,{children:[(0,d.jsx)(t.code,{children:`@molstar/seq-core/runtimes/mmcif`}),`, opt in`]})]})]})]}),`
`,(0,d.jsxs)(t.p,{children:[`A tree's Newick text is no file format here: it is written inline, on the `,(0,d.jsx)(t.code,{children:`tree`}),` node's `,(0,d.jsx)(t.code,{children:`newick`}),` param.`]}),`
`,(0,d.jsx)(t.p,{children:`A runtime is opt in so that a host that never reads VCF never bundles it. A format that two runtimes registered both
read is an error, so which runtime reads a source never depends on the order they are listed in. A spec and its files
can also be saved as one zip archive.`}),`
`,(0,d.jsxs)(t.p,{children:[`Stories: `,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-files--uniprot-entry`,children:`Features › Files`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-genome-formats-gff3--tp-53`,children:`Genome formats › GFF3`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-genome-formats-vcf--tp-53-clin-var`,children:`› VCF`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-genome-formats-bed--cytobands`,children:`› BED`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-genome-formats-genbank--plasmid`,children:`› GenBank`}),` and
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-archives--plasmid-saved`,children:`Features › Archives`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`whole-or-by-region`,children:`Whole or by region`}),`
`,(0,d.jsxs)(t.p,{children:[`A small file is read whole once. A large one, such as a genome's signal or its variants, is `,(0,d.jsx)(t.strong,{children:`read by region`}),`. The
store asks for tiles, of 1,024 bins at a level, that cover what is on screen plus a margin. A coarser level is read when
zoomed out. Pairs, grids and matrices are read by region on one or two axes, so a contact map of a whole genome costs
what the screen shows.`]}),`
`,(0,d.jsx)(t.p,{children:`The gene's region below arrives region by region: each transcript is a node the source brings with its tiles, becomes a
track of its own, and shows its domains through its codon map.`}),`
`,(0,d.jsx)(n,{of:c}),`
`,(0,d.jsx)(t.h2,{id:`the-store`,children:`The store`}),`
`,(0,d.jsxs)(t.p,{children:[`Every tile has a state: `,(0,d.jsx)(t.strong,{children:`pending`}),`, `,(0,d.jsx)(t.strong,{children:`loaded`}),`, `,(0,d.jsx)(t.strong,{children:`empty`}),` (nothing there), `,(0,d.jsx)(t.strong,{children:`failed`}),` (with an issue) or `,(0,d.jsx)(t.strong,{children:`evicted`}),`.
Only what reads an entry is told when it changes.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Pending is never empty.`}),` A track that is still waiting looks different from one with nothing in it, and an export
waits for its data before it draws (a timeout ends the wait).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Bounded before the work starts.`}),` Too many tiles for a view, or too many bytes for a layer, and nothing is asked:
the layer reads a coarser level, or says "zoom in". A parse checks its rows and bytes before it allocates.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Failures are retried with backoff.`}),` A malformed answer waits out a cooldown. "Not served" and "too large" are never
retried. Each cause is reported once per source.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`The cache is bounded`}),` (64 MB by default). The least recently used tiles go first, and never the ones in view.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Shared.`}),` The viewer and an export share one store, and an export's requests never disturb the view's.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Stories: `,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-zoom-in--zoom-in-to-read`,children:`Region reads › Zoom in`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-pairs--zoomed-in`,children:`› Pairs`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-region-reads-hi-c--over-the-genome`,children:`› Hi-C`}),` and
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-features-genome-formats-vcf--zoom-in`,children:`Genome formats › VCF, zoom in`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`a-hosts-own-data-seq-data-ports`,children:`A host's own data: seq data ports`}),`
`,(0,d.jsxs)(t.p,{children:[`A structure viewer already holds its model in memory, so reading the file again would be waste. Instead, the host gives
Seq* an `,(0,d.jsx)(t.strong,{children:`adapter`}),`: a format runtime for the same format (`,(0,d.jsx)(t.code,{children:`mmcif`}),`, say), put in place of the default with
`,(0,d.jsx)(t.code,{children:`withAdapter`}),`. The spec does not change. With the host, the data comes from memory; without it, the default runtime
reads the `,(0,d.jsx)(t.code,{children:`uri`}),`.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`The adapter passes the same conformance suite as the built-in runtimes, so reading by region, pending, issues and node
identity behave the same.`}),`
`,(0,d.jsx)(t.li,{children:`When the host's data changes (a chain removed, a model edited), the adapter says so. The source reopens in place, and
nodes that are still there keep their identity, so selections and bookmarks hold.`}),`
`,(0,d.jsxs)(t.li,{children:[`A source can carry a host's name for data that has no file (`,(0,d.jsx)(t.code,{children:`ref`}),`, for an edited or predicted model). Next to a `,(0,d.jsx)(t.code,{children:`uri`}),`
the spec stays portable; on its own, an issue says that only that host can open it.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.a,{href:`?path=/story/seq-features-host-data--served-by-the-fake`,children:`Features › Host data`}),` shows a fake structure viewer serving
PDB 2OCJ from memory, then dropping a chain.
`,(0,d.jsx)(t.a,{href:`?path=/story/seq-examples-services--composing-services`,children:`Examples › Services`}),` composes several services the same way.`]}),`
`,(0,d.jsx)(t.h2,{id:`where-next`,children:`Where next`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.a,{href:`?path=/docs/seq-docs-interaction--docs`,children:`Interaction`}),`: what a user does with the view.`]}),`
`,(0,d.jsxs)(t.li,{children:[`For contributors: `,(0,d.jsx)(t.a,{href:`?path=/docs/seq-design-sources--docs`,children:`Design › Sources`}),`,
`,(0,d.jsx)(t.a,{href:`?path=/docs/seq-design-region-reads--docs`,children:`Design › Region reads`}),` and
`,(0,d.jsx)(t.a,{href:`?path=/docs/seq-design-seq-data-ports--docs`,children:`Design › Seq data ports`}),`.`]}),`
`]})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=i(),o(),t(),s()})))()}f();export{u as default};