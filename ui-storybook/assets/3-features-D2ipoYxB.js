import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";import{n as o,t as s}from"./docs-style-B5CFOAPF.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Viewer/Docs/Features`}),`
`,(0,u.jsx)(`style`,{children:s}),`
`,(0,u.jsx)(t.h1,{id:`features`,children:`Features`}),`
`,(0,u.jsx)(t.p,{children:`What is built, area by area. Each area names its stories (the viewer with the real plugin, each with its design notes
and a strip of the commands it ran) and the spec section that holds its rules. Every action below is a command, so a
host or an agent can do what the person does.`}),`
`,(0,u.jsxs)(t.p,{children:[`The viewer's frame is a `,(0,u.jsx)(t.strong,{children:`rail`}),` of panels beside the `,(0,u.jsx)(t.strong,{children:`stage`}),` (the 3D canvas and the chrome over it). The rail's head
is Home; its strip the work (Scene, Selection, Snapshots, Export, and an extension's tabs); its foot History, Settings,
Help and the theme. Under 720 px of its own width the viewer goes compact: the panels become a bottom sheet
(`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-viewer--compact`,children:`Viewer › Compact`}),`).`]}),`
`,(0,u.jsx)(t.h2,{id:`home`,children:`Home`}),`
`,(0,u.jsx)(t.p,{children:`Where a session starts. v5's load actions are its wells, each with v5's fields where they were: Download structure (PDB,
PDB-IHM, AlphaFold DB, Model Archive and more, with their servers and encodings), Download density, Download file, Load
trajectory, Download, Paste data, and Open files (choose or drop files). Under them, an extension's import section
(Zenodo's); above them, once something is loaded, the session line with Clear.`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-home--empty`,children:`Empty`}),` · `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-home--loaded`,children:`Loaded`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-home--open-files`,children:`Open files`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-home--a-failed-load`,children:`A failed load`})]}),`
`,(0,u.jsxs)(t.p,{children:[`Spec: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Home`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Home › Fidelity`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`scene`,children:`Scene`}),`
`,(0,u.jsx)(t.p,{children:`What is loaded, as a tree: each structure with its components and their representations, its entities, its frames and
its Other group (an extension's rows: a symmetry, a PAE plot); volumes with their isosurfaces, slices and streamed
density; particle lists. A row's eye shows or hides it, a pick opens its inspector (a representation's whole form, a
component's look), a double-click focuses it. The toolbar opens Preset and Styles.`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-scene--one-structure`,children:`One structure`}),` · `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-scene--focused`,children:`Focused`}),`
· `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-scene--entities`,children:`Entities`}),` · `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-scene--same-names`,children:`Same names`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-scene--other-row`,children:`Other row`})]}),`
`,(0,u.jsxs)(t.p,{children:[`Volumes: `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-volume--map-with-slice`,children:`a map with a slice`}),`,
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-volume--direct-volume`,children:`a direct volume`}),`,
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-volume--streamed-xray`,children:`streamed X-ray density`}),`,
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-volume--em-map`,children:`an EM map`}),`. Particles:
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-particles--list-with-targets`,children:`a list with its targets`}),`,
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-particles--tiled-list`,children:`a list read by tiles`}),`.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Spec: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Scene`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Volume`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Particles`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`selection`,children:`Selection`}),`
`,(0,u.jsxs)(t.p,{children:[`One selection, shared by the canvas, the band, the scene and every command that takes it. The Selection panel says what
is selected and what to do with it: show it as, color it, hide it, measure, label, focus, save it under a name. The
selection bar over the canvas carries the common actions while something is selected; clearing it offers Restore. The
tools take the canvas while on: `,(0,u.jsx)(t.strong,{children:`Measure`}),` (distances, angles, dihedrals, labels), `,(0,u.jsx)(t.strong,{children:`Clipping`}),` (cut through a
structure, keep a part whole), `,(0,u.jsx)(t.strong,{children:`Move`}),` (move a copy by hand), `,(0,u.jsx)(t.strong,{children:`Superpose`}),` (pick atoms in two structures, or align
them).`]}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-selection--selected`,children:`Selected`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-selection--hide-the-solvent`,children:`Hide the solvent`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-selection--measure`,children:`Measure`}),` · `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-selection--clipping`,children:`Clipping`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-selection--move`,children:`Move`}),` · `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-selection--superpose`,children:`Superpose`})]}),`
`,(0,u.jsxs)(t.p,{children:[`Spec: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Selection`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Tools`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`the-sequence-band`,children:`The sequence band`}),`
`,(0,u.jsx)(t.p,{children:`The loaded complex as one row over the canvas, drawn by Seq*: a block a chain, the ruler on top, the residues as boxes,
the ligands a chip each after the chains (ions, water and sugars too, from the node's menu). Hover and selection are the
canvas's: a click adds to the selection, a double-click focuses. Its node in Scene lists the chains and the tracks; an
extension adds tracks (PAE's). Trajectories and NMR models play as frames, with their row in Scene and their chip in the
stage.`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-sequence--band`,children:`Band`}),` · `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-sequence--ligands`,children:`Ligands`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-sequence--tracks`,children:`Tracks`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-sequence--big-structure`,children:`1,000 chains`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-sequence--trajectory`,children:`A trajectory`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-sequence--nmr-models`,children:`NMR models`})]}),`
`,(0,u.jsxs)(t.p,{children:[`Spec: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Sequence`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Trajectory`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`looks`,children:`Looks`}),`
`,(0,u.jsx)(t.p,{children:`Presets (whole looks for a structure: Polymer and ligand, Atomic detail, …, and your own saved ones), quick styles,
color themes as painted tiles, a palette, style layers (transparency, emissive, a color over a part), the legends of the
themes in use, and the canvas's own look (lighting, outline, background) in Canvas settings.`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-looks--preset`,children:`Preset`}),` · `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-looks--styles`,children:`Styles`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-looks--style-layers`,children:`Style layers`}),` · `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-looks--color-by`,children:`Color by`}),`
· `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-looks--palette`,children:`Palette`}),` · `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-looks--legends`,children:`Legends`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-looks--canvas-settings`,children:`Canvas settings`})]}),`
`,(0,u.jsxs)(t.p,{children:[`Spec: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Looks`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Presets`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Themes`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`snapshots-and-story`,children:`Snapshots and Story`}),`
`,(0,u.jsx)(t.p,{children:`Snapshots are steps of a story: each keeps the scene, the camera and a description in Markdown, with links that show a
step, light a part or run a safe command. The Snapshots tab lists them with their thumbnails, and its editor changes a
step's title, description, what it keeps and how it moves to the next. The Story panel plays them, the playback bar
steps through them, and a session or a MolViewSpec file with a story opens on it.`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-snapshots--eight-snapshots`,children:`Eight snapshots`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-snapshots--editor`,children:`Editor`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-snapshots--story-with-links`,children:`Story with links`}),` · MolViewSpec stories:
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-molviewspec-stories--kinase`,children:`Kinase`}),`,
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-molviewspec-stories--animation`,children:`Animation`})]}),`
`,(0,u.jsxs)(t.p,{children:[`Spec: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Snapshots`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Story`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Session › Snapshots`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`animation`,children:`Animation`}),`
`,(0,u.jsx)(t.p,{children:`The Animation tab plays what this plugin can play: the camera spinning or rocking, a trajectory's frames, the snapshots,
and v5's state animations (unwind an assembly, spin a structure, explode its units, interpolate snapshots); and it
applies a wiggle to the representations. Video export (an extension) records an animation or a story.`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-video-export--spin`,children:`Video export › Spin`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-video-export--story`,children:`Story`})]}),`
`,(0,u.jsxs)(t.p,{children:[`Spec: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Animation`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Canvas › Animation`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`export`,children:`Export`}),`
`,(0,u.jsx)(t.p,{children:`One tab for everything that leaves the viewer: an image (its preview and crop, size, transparency, the axes, scale and
legend drawn in), the camera's facts, the session and the state, the models, geometry (an extension), a video (an
extension).`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-export--image`,children:`Image`}),` · `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-export--camera`,children:`Camera`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-export--files`,children:`Files`})]}),`
`,(0,u.jsxs)(t.p,{children:[`Spec: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Export`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Canvas › Image`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`the-consoles`,children:`The consoles`}),`
`,(0,u.jsx)(t.p,{children:`The places to see and drive everything directly:`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`The command menu`}),` (Cmd/Ctrl+K): every command, as a sentence with its params inline, its key, and why it cannot run
now. Prefixes switch it to another language: the command language's PyMOL and VMD commands, a query.
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-command-menu--browsing`,children:`Browsing`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-command-menu--sentence`,children:`A sentence`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-command-menu--two-structures`,children:`Two structures`})]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`The console`}),` (the command language extension): PyMOL and VMD commands and scripts, each line a run.
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-console--after-runs`,children:`After runs`})]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`The state tree`}),`: the engine's cells for experts, each cell's whole form.
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-statetree--the-page`,children:`The page`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-statetree--failed-cell`,children:`A failed cell`})]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`History and Log`}),`: the steps (undo to any of them) over the log of what was said.
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-history--after-work`,children:`After work`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-history--running-task`,children:`A running task`})]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Help`}),`: the basics, the clicks by mode, and every key, searchable and remappable.
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-help--keys`,children:`Keys`}),` · `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-help--remap`,children:`Remap`})]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[`Spec: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Command menu`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › State tree`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › History and Log`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Help`}),`,
`,(0,u.jsx)(t.code,{children:`packages/extensions/command-language/_spec/README.md › 11.2 The Console`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`settings`,children:`Settings`}),`
`,(0,u.jsx)(t.p,{children:`One tab with two parts: the canvas (part of the scene: undone step by step, kept in snapshots and sessions), then your
preferences (kept between visits, never in a session): appearance, camera controls, performance, behaviors (what the
viewer does on its own, each with an off switch), storage. One search covers both; an extension adds its section.`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-settings--settings`,children:`Settings`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-settings--extension-section`,children:`An extension's section`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-settings--search`,children:`Search`}),` ·
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-settings--storage-full`,children:`Storage full`})]}),`
`,(0,u.jsxs)(t.p,{children:[`Spec: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Settings`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Persistence`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`the-extensions`,children:`The extensions`}),`
`,(0,u.jsx)(t.p,{children:`The app composes Mol*'s extensions, each a plugin part (commands, formats, themes, presets) and, where it shows
something, a viewer part (a Scene row, a pane, a section). Most are lazy: a stub until first used.`}),`
`,(0,u.jsx)(`div`,{className:`docs-scroll`,children:(0,u.jsxs)(t.table,{children:[(0,u.jsx)(t.thead,{children:(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.th,{children:`Extension`}),(0,u.jsx)(t.th,{children:`What it adds`}),(0,u.jsx)(t.th,{children:`Stories`})]})}),(0,u.jsxs)(t.tbody,{children:[(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Assembly symmetry`}),(0,u.jsx)(t.td,{children:`RCSB PDB's symmetry of an assembly, its axes and a coloring`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-assembly-symmetry--shown`,children:`Shown`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-assembly-symmetry--failed`,children:`Failed`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`ANVIL`}),(0,u.jsx)(t.td,{children:`the membrane around a protein: its planes, fit and embedded residues`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-anvil--row`,children:`Row`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-anvil--shown`,children:`Shown`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Backgrounds`}),(0,u.jsx)(t.td,{children:`v5's background styles (a gradient, an image, a skybox), Settings › Canvas`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-backgrounds--presets`,children:`Presets`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-backgrounds--skybox`,children:`Skybox`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Command language`}),(0,u.jsx)(t.td,{children:`PyMOL and VMD commands: the console and the menu's prefixes`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-console--empty`,children:`Empty`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-console--chip`,children:`A script given`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Debug helpers`}),(0,u.jsx)(t.td,{children:`a Settings section: what the engine's debug helpers draw`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-debug-helpers--open`,children:`Open`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-debug-helpers--spheres-on`,children:`Spheres on`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`DNATCO`}),(0,u.jsx)(t.td,{children:`the NtC views of nucleic acids: confal pyramids, the NtC tube`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-dnatco--pyramids`,children:`Pyramids`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-dnatco--tube`,children:`Tube`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-dnatco--no-steps`,children:`No steps`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`G3D`}),(0,u.jsxs)(t.td,{children:[`genome 3D models (`,(0,u.jsx)(t.code,{children:`.g3d`}),`): a component per haplotype`]}),(0,u.jsx)(t.td,{children:(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-g3d--opened`,children:`Opened`})})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Geometry export`}),(0,u.jsx)(t.td,{children:`the scene as glTF, STL, OBJ, USDZ: Export › Geometry`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-geometry-export--section`,children:`Section`}),` (`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-export--files`,children:`without it`}),`, the section says whose it is)`]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Kinemage`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.code,{children:`.kin`}),` files: vectors, dots and balls`]}),(0,u.jsx)(t.td,{children:(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-kinemage--opened`,children:`Opened`})})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Model Archive`}),(0,u.jsx)(t.td,{children:`the PAE plot of a predicted model, docked or floating, its track`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-pae--docked`,children:`Docked`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-pae--band-track`,children:`Band track`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Model Archive quality`}),(0,u.jsx)(t.td,{children:`pLDDT and QMEAN: the quality presets and themes, the confidence track`}),(0,u.jsx)(t.td,{children:(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-model-archive-quality--plddt`,children:`pLDDT`})})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`PDBe`}),(0,u.jsx)(t.td,{children:`the structure quality report as a color theme, the preferred assembly and the domains`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-pdbe--quality`,children:`Quality`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-pdbe--failed`,children:`Failed`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`RCSB`}),(0,u.jsx)(t.td,{children:`the wwPDB validation report: geometry quality and the clashes`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-rcsb--geometry-quality`,children:`Geometry quality`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-rcsb--clashes`,children:`Clashes`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-rcsb--failed`,children:`Failed`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`SB NCBR`}),(0,u.jsx)(t.td,{children:`partial charges (the charge set, a color theme) and ChannelsDB's tunnels on Home`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-sb-ncbr--tunnels-loaded`,children:`Tunnels loaded`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-sb-ncbr--charges`,children:`Charges`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-sb-ncbr--charges-colored`,children:`Charges colored`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Video export`}),(0,u.jsx)(t.td,{children:`a video of an animation or a story`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-video-export--spin`,children:`Spin`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-video-export--rendering`,children:`Rendering`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`wwPDB`}),(0,u.jsx)(t.td,{children:`chemical components (ideal and model coordinates) and a structure's connections`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-wwpdb--chemical-component`,children:`Chemical component`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-wwpdb--connection`,children:`Connection`})]})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Zenodo`}),(0,u.jsx)(t.td,{children:`a record's files on Home`}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-zenodo--listed`,children:`Listed`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-zenodo--imported`,children:`Imported`}),`, `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-extensions-zenodo--failed`,children:`Failed`})]})]})]})]})}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/extensions/assembly-symmetry/_spec/README.md › Two entries, both lazy`}),`,
`,(0,u.jsx)(t.code,{children:`packages/extensions/model-archive/_spec/README.md › Viewer part`}),`,
`,(0,u.jsx)(t.code,{children:`packages/extensions/video-export/_spec/README.md › Viewer part`}),`, and each extension's `,(0,u.jsx)(t.code,{children:`_spec/`}),` in
`,(0,u.jsx)(t.code,{children:`packages/extensions/<name>/_spec/`}),`. Every row has its stories under `,(0,u.jsx)(t.code,{children:`Struct*/Viewer/Extensions/`}),` and a quick test that
composes it (`,(0,u.jsx)(t.code,{children:`_test/extension-entries.test.ts`}),`).`]})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),a(),t(),o()})))()}d();export{l as default};