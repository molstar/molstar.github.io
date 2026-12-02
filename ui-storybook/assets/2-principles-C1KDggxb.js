import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";import{n as o,t as s}from"./docs-style-B5CFOAPF.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Viewer/Docs/Principles`}),`
`,(0,u.jsx)(`style`,{children:s}),`
`,(0,u.jsx)(t.h1,{id:`principles`,children:`Principles`}),`
`,(0,u.jsxs)(t.p,{children:[`The rules Struct* follows, as it follows them today. Each says what it means for someone using the product, and points
to a place where you can see it. How the viewer should look and feel is the
`,(0,u.jsx)(t.a,{href:`?path=/docs/struct-viewer-design-ux-principles--docs`,children:`UX principles`}),` page; this page is about how the product is built
and why that matters to you.`]}),`
`,(0,u.jsx)(t.h2,{id:`commands-are-the-one-way-in`,children:`Commands are the one way in`}),`
`,(0,u.jsxs)(t.p,{children:[`Everything Struct* does is a `,(0,u.jsx)(t.strong,{children:`command`}),`: loading a file, coloring a chain, moving the camera, opening a panel. A
button is a command's face, a key is a command's shortcut, a gesture is bound to a command, and a host or an agent runs
the same command by id with the same arguments. A view changes nothing on its own: it reads models and runs commands.`]}),`
`,(0,u.jsx)(t.p,{children:`What follows from it:`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`The command menu`}),` (Cmd/Ctrl+K) lists everything, searchable by title or alias, with each command's key and the
reason when it cannot run now ("Nothing is loaded."). A host that removes a command removes its key and its buttons
with it. See `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-command-menu--browsing`,children:`Command menu › Browsing`}),` and
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-command-menu--a-failure`,children:`A failure`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Results are words and codes.`}),` A run returns an outcome (`,(0,u.jsx)(t.code,{children:`ok`}),`, `,(0,u.jsx)(t.code,{children:`invalid`}),`, `,(0,u.jsx)(t.code,{children:`blocked`}),`, `,(0,u.jsx)(t.code,{children:`not-found`}),`, `,(0,u.jsx)(t.code,{children:`aborted`}),`,
`,(0,u.jsx)(t.code,{children:`failed`}),`) with one line for the person and a stable code for a program, never a throw. The status line says it;
History's Log keeps it (`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-history--log-problems-story`,children:`History › Log with problems`}),`).`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Gestures are a table.`}),` What a click, a double-click or a modified click does on the canvas, the sequence band or a
scene row is one table of bindings, which a host can change and Help lists
(`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-help--canvas-bindings`,children:`Help › Canvas bindings`}),`).`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Commands › Results`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Events › Bindings`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`one-step-per-gesture-and-undo-for-the-document`,children:`One step per gesture, and undo for the document`}),`
`,(0,u.jsx)(t.p,{children:`Each command declares what it may change, and that decides how undo treats it:`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`A change to the document`}),` (what is loaded, its representations, their colors, the canvas's look) is one step in
History, taken in one engine transaction (one update of the engine's state tree, applied whole or reverted whole).
Undo puts back everything the step changed; a step that fails puts back everything it had started.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`A gesture is one step.`}),` Dragging a slider or a handle makes many runs and one step, so one Undo takes back the
whole drag.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Viewing is not a step.`}),` The camera, the selection, the open panel and the hover are how you look at the document,
not changes to it. The selection keeps its own short history instead: clearing it offers Restore.`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[`History shows each step in words ("Color polymer by secondary structure"), who made it (you, the page, a link) and when;
a row's Undo to moves back to it (`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-history--after-work`,children:`History › After work and an undo`}),`).`]}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › History`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Commands › Effects`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`headless-models-optional-views`,children:`Headless models, optional views`}),`
`,(0,u.jsx)(t.p,{children:`The plugin has no DOM. Every panel of the viewer is a model (Home's, Scene's tree and inspector, Selection's, the
command menu's, Settings', Help's) that holds all of its state and logic, and a thin view that draws it. The models are
tested in Node, and a host that wants its own UI binds the same models the default one does: what hover means and what
Undo restores come with them, the look does not.`}),`
`,(0,u.jsxs)(t.p,{children:[`The plugin also renders headless: in Node, with no GPU, a view can draw an image
(`,(0,u.jsx)(t.code,{children:`@molstar/struct-plugin/testing-canvas`}),` in tests, `,(0,u.jsx)(t.code,{children:`headlessCanvasHost`}),` for real pictures).`]}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Packages`}),`; each view's DOM-free model is in its own section, as
`,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Home`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Scene`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Selection`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Settings`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Help`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`composition-is-data-and-you-pay-for-what-you-compose`,children:`Composition is data, and you pay for what you compose`}),`
`,(0,u.jsxs)(t.p,{children:[`A plugin is made from a `,(0,u.jsx)(t.strong,{children:`spec`}),`: a plain list of features, extensions, configuration and overrides. Nothing registers
itself on import and there is no global registry: what a spec does not list is not in the bundle. The default spec and
the minimal one are fresh values a host edits (leave a feature out, rename a command, change a gesture) instead of
copying them. A typo in a composition fails where it is written, with a code that names it.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Extensions follow the same rule and go further: a `,(0,u.jsx)(t.strong,{children:`lazy`}),` extension composes as a small `,(0,u.jsx)(t.strong,{children:`stub`}),` (a declaration, as
data, of its commands, formats and menu entries: enough to list and bind them), and its code loads only when something
first uses it. The app composes sixteen extensions, most of them lazy: at start it carries their stubs, not their code.
The viewer's panels are `,(0,u.jsx)(t.strong,{children:`chunks`}),` too (code split off the start, fetched when first needed): Selection, Snapshots,
Animation, Export, Settings, History, Help, the state tree and the Story load when first opened.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Composition`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Extensions › Lazy`}),`. Where to see it:
`,(0,u.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-extending--docs`,children:`Extending`}),` and
`,(0,u.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-performance--docs`,children:`Performance`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`files-are-judged-extensions-are-trusted`,children:`Files are judged, extensions are trusted`}),`
`,(0,u.jsxs)(t.p,{children:[`Every read has an `,(0,u.jsx)(t.strong,{children:`origin`}),`: a person's gesture, the host's code, the page's URL, a location inside an opened file, a
command link in a story. A read policy judges each one: a file may not make the viewer fetch from the private network,
and a link in a description may run only commands flagged safe (showing a step, never loading a URL). Extensions are
different: they are code the host chose, and they run as the person.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Security › Origins`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Extensions › Trust`}),`. Where to see it:
`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-snapshots--unsafe-and-unknown`,children:`Snapshots › Unsafe and unknown`}),` (links a description may not
run, said so).`]}),`
`,(0,u.jsx)(t.h2,{id:`the-canvas-first`,children:`The canvas first`}),`
`,(0,u.jsxs)(t.p,{children:[`The structure is the work, and the chrome gives way to it. Panels dock beside the canvas, never over it; only the
stage's own chrome sits over it (the toolbar, the hover label, the status line, the selection bar, the sequence band).
Chrome appears with what it acts on: the camera tools once something is loaded, the selection bar while something is
selected, playback when there are snapshots or frames. An empty viewer is the splash and Home, not a cockpit
(`,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-viewer--empty`,children:`Viewer › Empty`}),`). The rules in full are the
`,(0,u.jsx)(t.a,{href:`?path=/docs/struct-viewer-design-ux-principles--docs`,children:`UX principles`}),`.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Layout`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Stage`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`v5-fidelity`,children:`v5 fidelity`}),`
`,(0,u.jsx)(t.p,{children:`Struct* aims to replace Mol* v5's viewer, so what v5 could do stays reachable: its load actions with their sources,
servers and defaults (Home's wells, proven by running v5's own URL builders), its URL parameters by name, its embedding
options and loading calls, its presets, its focus and selection gestures, and its sessions (a v5 state translated on
open, with what could not be carried said once). A v5 feature the viewer draws differently keeps every param, default
and example of the original.`}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Home › Fidelity`}),`,
`,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Hosts › Parameters`}),`, `,(0,u.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Session › v5`}),`.
Where to see it: `,(0,u.jsx)(t.a,{href:`?path=/story/struct-viewer-home--empty`,children:`Home › Empty`}),` (v5's wells),
`,(0,u.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-embedding--docs`,children:`Embedding`}),` (v5's options and URL).`]}),`
`,(0,u.jsx)(t.h2,{id:`accessible-by-construction`,children:`Accessible by construction`}),`
`,(0,u.jsxs)(t.p,{children:[`The shell has landmarks and named regions; the canvas is a named group in the tab order whose keys are listed; the
status line is a polite live region; menus and popovers return the focus where it was. The shell's main states (Home,
Scene with a structure, Settings, History, Help, the command menu) are checked with axe in the quick test lane, and
fixes land as shared `,(0,u.jsx)(t.code,{children:`@molstar/ui`}),` patterns, so every view gets them.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Specs: `,(0,u.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Hosts › Accessibility`}),`.`]})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),a(),t(),o()})))()}d();export{l as default};