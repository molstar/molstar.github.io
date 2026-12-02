import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,s as n}from"./blocks-wtTkjW64.js";import{a as r}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i,r as a}from"./react-Bg8UoiFE.js";import{n as o,t as s}from"./docs-style-B5CFOAPF.js";function c(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Viewer/Design/UX principles`}),`
`,(0,u.jsx)(`style`,{children:s}),`
`,(0,u.jsx)(t.h1,{id:`ux-principles`,children:`UX principles`}),`
`,(0,u.jsxs)(t.blockquote,{children:[`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.strong,{children:`Provisional, for review.`}),` These principles are a draft. They are reviewed with the
`,(0,u.jsx)(t.a,{href:`?path=/docs/struct-viewer-design-visual-language--docs`,children:`Visual language`}),` before more of the viewer is drawn.`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[`What the Struct* viewer feels like, as rules a contributor can follow and a reviewer can check: how its surfaces share
one interaction grammar, how every state is drawn, how it reads at every width and in both themes, and how it handles
the hard cases (a command with its own form, a scene panel with a thousand rows). They sit on `,(0,u.jsx)(t.code,{children:`@molstar/ui`}),`'s
foundations (tokens, type, density, the shell, the stage, the command layer) and add only what a molecular viewer needs;
where `,(0,u.jsx)(t.code,{children:`@molstar/ui`}),` has a rule, it holds here.`]}),`
`,(0,u.jsxs)(t.p,{children:[`The rules are the default UI's. The plugin holds the models and commands each rule rests on, so a host's own UI inherits
the behavior (what hover means, what Undo restores) without inheriting the look. How the viewer looks is the
`,(0,u.jsx)(t.a,{href:`?path=/docs/struct-viewer-design-visual-language--docs`,children:`Visual language`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`1-the-canvas-first`,children:`1. The canvas first`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`The canvas is the work; chrome yields to it.`}),` Panels dock beside the canvas, never over it. Only the stage's own
chrome sits over it: the toolbar, the hover label, the status, the selection bar, the trajectory bar, the sequence
band, the empty mark. `,(0,u.jsx)(t.em,{children:`Why`}),`: a panel over a structure hides what it is about; the camera frames the visible canvas, so
docking never hides a molecule.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Chrome appears with what it acts on`}),`: camera tools once something is loaded, the selection bar while something is
selected, playback when there are snapshots or frames. Nothing is shown greyed for a state that does not exist yet.
`,(0,u.jsx)(t.em,{children:`Why`}),`: an empty viewer is the splash and Home, not a cockpit.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`The glass splash is the one empty state of the canvas`}),`, shown after a short wait (a load never flashes it), one
still frame under reduced motion.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`2-one-grammar-on-every-surface`,children:`2. One grammar on every surface`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Hover highlights the same thing everywhere.`}),` Hovering an atom in 3D, a residue in the sequence band, a row in the
scene panel, a level in a histogram lights the same atoms on every surface that shows them, and the hover label names
it in the same words. One model holds it.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`The selection is one set`}),`, shared by every surface and by every command that takes the selection. Changing it
anywhere changes it everywhere. It is never an undo step (it is viewing, as the camera is); it has its own short
history instead: clearing it offers Restore.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`The gestures are the same where the thing is the same`}),` (the matrix below): click selects, Shift+click extends,
Cmd/Ctrl+click toggles, double-click focuses, right-click opens the atom menu, Escape clears from the inside out
(never the camera). A surface that cannot do one says so, never silently does something else.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Focus is the camera's subject`}),`, shared: focusing frames the target in the visible canvas, and the focus history
goes back.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Objects and atoms are told apart.`}),` A scene row is an object (a structure, a component, a representation): a click
picks it for the inspector; its atoms are reached by its menu (Select) or a double-click (Focus). Atoms are what the
canvas and the band pick. `,(0,u.jsx)(t.em,{children:`Why`}),`: picking a row to edit it must never lose the selection the edit is for.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`3-every-action-is-a-command`,children:`3. Every action is a command`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Everything the UI does runs a command`}),`, with the same id, title and params a host or a script uses; a button is a
command's face. A view changes nothing directly except its own presentation (a fold, a scroll, a search text).`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`The command menu is the index of everything`}),`: every command findable by title or alias, with its key, and saying
why when it cannot run. Buttons and menus show the same key and the same reason. `,(0,u.jsx)(t.em,{children:`Why`}),`: one place to learn, and a host
that removes a command removes its key and its buttons with it.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Commands read as sentences`}),`: params inline, completions, the defaults said, a Run. A command whose params need
their own UI brings a form (section 7).`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Results are words.`}),` Every run says what it did in one line ("Shown as cartoon: 2 components"), or what it could not
do and why, and offers Undo where it applies.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`4-direct-reversible-never-asked-twice`,children:`4. Direct, reversible, never asked twice`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Undo instead of confirmation.`}),` A step runs at once and is undoable; no "are you sure?". Only what cannot be undone
asks, inline and once (clearing everything, forgetting kept data, opening a session over unsaved changes). `,(0,u.jsx)(t.em,{children:`Why`}),`:
dialogs train people to click through them.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`A drag is one step`}),`: a slider, a handle, a level marker, a reorder previews while held and commits once on release.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`What Undo restores is fixed and said`}),`: the scene, the look, components, measurements, cuts, opening a session;
never the camera, the selection, the focus, the mode, the frame shown or the layout. What is not undone keeps its own
short history where losing it hurts: the selection (Restore) and the camera (Back).`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Desired state, not toggles, underneath.`}),` A command takes the state wanted; asking twice changes nothing and makes
no step. Buttons may toggle; they send the state wanted.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`5-progressive-disclosure-and-density`,children:`5. Progressive disclosure and density`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`The first layer is the common case.`}),` A row shows its name, one line of facts, its eye and its menu; the inspector
shows quick settings (type, color, opacity, size) above the full form; a load form opens with the one field it needs.
Options fold away, and a fold's head says what changed, never what did not.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`One density, stepped by room`}),`: one-line rows (28 px desktop, 44 px touch), the rail stepping by its height, the
toolbar folding into one menu on a narrow stage. Nothing scales text to fit.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Numbers are figures`}),` with units and separators ("3,624 atoms", "1.5 σ", "0.78 Å"); identifiers in Mol* words ("A
120", "REA 200 | A", "Model 3 of 10", counted from 1).`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`6-every-state-is-designed`,children:`6. Every state is designed`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Empty, loading, partial, error and crowded are each drawn`}),` for every view. An empty view says what would fill it
and offers the command that does ("Nothing selected. Turn on Select mode or type a target."). Never a blank pane,
never a spinner without a label.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Feedback within 100 ms.`}),` A press shows its effect or its pending state within a frame or two; work past half a
second is a task in the status with its label, progress when known, and Cancel. Previews wait for a rest, never for
each keystroke.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Failure says what and what next`}),`: the message, a hint, the place to go ("Open the Log"). A partial result (a
session opened with three parts missing) succeeds with its count and the first reason.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Long and many are normal`}),`: long names fade with the full name in the tooltip; lists past a screen are virtual;
groups past a handful show the first few and "Show all (N)".`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`7-custom-ui-inside-commands-and-rows`,children:`7. Custom UI inside commands and rows`}),`
`,(0,u.jsx)(t.p,{children:`What a command form or a row contributed by a feature or an extension follows, so a host's addition looks native:`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`One form, every surface.`}),` A param looks and behaves the same in the command menu, the inspector, Settings and a
card. A command, a provider (a representation, a theme) or a param type may bring its own editor, and it shows
wherever that param is drawn; one without gets the generic form. Edits from any form are commands.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`A command's own form sits under its sentence`}),` in the command menu, the sentence keeping focus and keys; Tab moves
into the form and back, Escape steps out. A form never opens a dialog of its own.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Nested params get a full form, not a guess`}),`: groups and lists open as the params form in an Options fold (its head
muted: "3 changed" or nothing). A command never runs silently with defaults the person did not see.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`A command opened from a button, a key or a row`}),` opens on that command alone, prefilled with its subject; Escape
closes it.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`A failed run keeps the sentence open`}),` with the error under it; a command that cannot run is listed greyed with its
reason.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Rows are one height`}),`: a contributed row has a label, one line, an optional eye and a menu, like the built-in ones;
a row with nothing to say is absent, not empty; a row whose data is fetched shows a quiet Loading line.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`The inspector is the row's editor`}),`, below the tree: facts, quick settings, the full form, contributed sections. An
edit in flight is never overwritten by a change from elsewhere.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Type changes keep what carries over`}),` (opacity, the color theme), with the focus kept on the type control.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Names that collide are told apart`}),` ("1CBS" and "1CBS (2)"); commands opened from a row carry the node, never the
label.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Many and lazy children`}),`: a list computes on first expand with a Loading row; past eight children, the first eight
and "Show all (N)".`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`8-keyboard-complete`,children:`8. Keyboard complete`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Every view works without a pointer`}),`: the rail is a tab list, trees have roving focus over virtual rows, menus
follow the menu-button pattern, cards trap and restore focus. Everything the canvas does by picking can be done by a
typed target.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Keys are commands' keys`}),`, scoped (global, canvas, a panel; the nearest wins), shown wherever the command is, and
remappable. Keys never fire inside a text field except Cmd/Ctrl chords; only the viewer owning the focus reacts.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Escape closes the innermost thing`}),`, one per press: a menu, a tool, a card, the panel, then the selection (with
Restore); never the camera.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`9-every-width-both-themes`,children:`9. Every width, both themes`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Compact below 720 px of the viewer's own width`}),` (not the window's): panels become a bottom sheet, the stage keeps
the status and the selection bar, the toolbar folds.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Embedded`}),` in a page: the rail starts hidden, nothing opens at start, the layout is not kept.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Light and dark are both first-class`}),`; the chrome over the canvas takes its ink from the canvas's color, the panels
from the UI theme.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Accessibility`}),`: WCAG 2.2 AA: text and controls at 4.5:1 (3:1 for large and non-text), targets of 24 px (44 px
compact), no meaning by color alone, reduced motion honored, a text alternative for the canvas, one polite live
region. Dragging has a single-pointer and a keyboard alternative (Move up / Move down, Alt+arrows).`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`10-motion`,children:`10. Motion`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Motion explains a change, never decorates.`}),` The camera animates to a focus or a reset (cut under reduced motion);
panels and cards slide; the splash gathers; nothing else moves on its own. A playing thing (a trajectory, a snapshot
show, a spinning camera) always has its stop in view.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`11-naming`,children:`11. Naming`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Words people use`}),`: "Show as cartoon", "Color by chain", "Make a component", "Focus", "Clear"; verbs on buttons,
nouns on tabs. Mol* terms where they are the field's (assembly, entity, chain, component, representation); never an
implementation's (cell, transform, ref) outside the expert state tree panel.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`One name per thing`}),` across the rail, the command menu, menus, the status and the docs; the command's title is the
button's tooltip.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`12-one-visual-language`,children:`12. One visual language`}),`
`,(0,u.jsxs)(t.p,{children:[`The viewer's look is `,(0,u.jsx)(t.code,{children:`@molstar/ui`}),`'s foundations applied strictly, with the viewer's rules on labels, spacing,
hierarchy, emphasis, controls, rows, surfaces and words: the
`,(0,u.jsx)(t.a,{href:`?path=/docs/struct-viewer-design-visual-language--docs`,children:`Visual language`}),` page.`]}),`
`,(0,u.jsx)(t.h2,{id:`core-tasks-counted`,children:`Core tasks, counted`}),`
`,(0,u.jsx)(t.p,{children:`The tasks a person does every day, with the default UI's steps (a step: a press, a key, or a typed field with Enter). A
design that adds a step to one of them says why.`}),`
`,(0,u.jsx)(`div`,{className:`docs-scroll`,children:(0,u.jsxs)(t.table,{children:[(0,u.jsx)(t.thead,{children:(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.th,{children:`Task`}),(0,u.jsx)(t.th,{children:`Steps`}),(0,u.jsx)(t.th,{children:`How`})]})}),(0,u.jsxs)(t.tbody,{children:[(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Open a PDB entry`}),(0,u.jsx)(t.td,{children:`2`}),(0,u.jsx)(t.td,{children:`Home's field (focused on an empty viewer): type the id, Enter`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Color a chain`}),(0,u.jsx)(t.td,{children:`3`}),(0,u.jsx)(t.td,{children:`right-click a residue of it, "Color chain…", a swatch`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Show a ligand's surroundings`}),(0,u.jsx)(t.td,{children:`1`}),(0,u.jsx)(t.td,{children:`click the ligand (Interact mode)`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Measure a distance`}),(0,u.jsx)(t.td,{children:`3`}),(0,u.jsx)(t.td,{children:`the Measure tool (M), click the first atom, click the second`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Hide the solvent`}),(0,u.jsx)(t.td,{children:`2`}),(0,u.jsx)(t.td,{children:`the scene row's eye on "Water"; or select it and press Hide on the selection bar`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Make a figure`}),(0,u.jsx)(t.td,{children:`3`}),(0,u.jsx)(t.td,{children:`Export image (Cmd/Ctrl+E), a size preset or a print size, Download (or Copy)`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Save and reopen`}),(0,u.jsx)(t.td,{children:`1 + 1`}),(0,u.jsx)(t.td,{children:`Cmd/Ctrl+S saves the session file; Cmd/Ctrl+O opens one (or drop it)`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`Share what I see`}),(0,u.jsx)(t.td,{children:`2`}),(0,u.jsx)(t.td,{children:`Share, Copy link (an entry and a view; a session stays a file)`})]})]})]})}),`
`,(0,u.jsx)(t.h2,{id:`the-interaction-matrix`,children:`The interaction matrix`}),`
`,(0,u.jsxs)(t.p,{children:[`What a person acts on, against the verbs: each cell is the gesture or key and the command, or `,(0,u.jsx)(t.strong,{children:`no`}),` with why. A design
that adds a surface or an action fills its row and column.`]}),`
`,(0,u.jsx)(`div`,{className:`docs-scroll`,children:(0,u.jsxs)(t.table,{children:[(0,u.jsx)(t.thead,{children:(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.th,{children:`What`}),(0,u.jsx)(t.th,{children:`hover`}),(0,u.jsx)(t.th,{children:`select`}),(0,u.jsx)(t.th,{children:`extend`}),(0,u.jsx)(t.th,{children:`add / remove`}),(0,u.jsx)(t.th,{children:`focus`}),(0,u.jsx)(t.th,{children:`clear / back`}),(0,u.jsx)(t.th,{children:`hide`}),(0,u.jsx)(t.th,{children:`menu`}),(0,u.jsx)(t.th,{children:`edit`})]})}),(0,u.jsxs)(t.tbody,{children:[(0,u.jsxs)(t.tr,{children:[(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.strong,{children:`an atom or residue in 3D`}),` (Select mode)`]}),(0,u.jsx)(t.td,{children:`lights it everywhere; the hover label`}),(0,u.jsxs)(t.td,{children:[`click at the picking level; `,(0,u.jsx)(t.code,{children:`selection.set`})]}),(0,u.jsxs)(t.td,{children:[`Shift+click, from the last picked; `,(0,u.jsx)(t.code,{children:`selection.extend`})]}),(0,u.jsxs)(t.td,{children:[`Cmd/Ctrl+click toggles; `,(0,u.jsx)(t.code,{children:`selection.toggle`})]}),(0,u.jsxs)(t.td,{children:[`double-click; `,(0,u.jsx)(t.code,{children:`focus.set`})]}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`no: hide a component or entity`}),(0,u.jsx)(t.td,{children:`right-click: the atom menu`}),(0,u.jsx)(t.td,{children:`no: data is not edited`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.strong,{children:`an atom or residue in 3D`}),` (Interact mode)`]}),(0,u.jsx)(t.td,{children:`as above`}),(0,u.jsx)(t.td,{children:`Cmd/Ctrl+click toggles it in`}),(0,u.jsxs)(t.td,{children:[`Shift+click; `,(0,u.jsx)(t.code,{children:`selection.extend`})]}),(0,u.jsx)(t.td,{children:`Cmd/Ctrl+click`}),(0,u.jsxs)(t.td,{children:[`click; `,(0,u.jsx)(t.code,{children:`focus.set`})]}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`right-click: the atom menu`}),(0,u.jsx)(t.td,{children:`—`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.strong,{children:`empty canvas`})}),(0,u.jsx)(t.td,{children:`clears the hover`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`a click clears the selection in Select mode, with Restore`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`right-click: the canvas menu`}),(0,u.jsx)(t.td,{children:`—`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.strong,{children:`a handle`}),` (a cut, a move, the measure tool)`]}),(0,u.jsx)(t.td,{children:`lights the handle`}),(0,u.jsx)(t.td,{children:`no: a tool claims the click`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`Escape ends the tool`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`drag; one step on release`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.strong,{children:`a scene row`})}),(0,u.jsx)(t.td,{children:`lights its atoms`}),(0,u.jsx)(t.td,{children:`click picks it for the inspector`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`double-click`}),(0,u.jsx)(t.td,{children:`Escape unpicks`}),(0,u.jsx)(t.td,{children:`the eye`}),(0,u.jsx)(t.td,{children:`"…" or right-click; Shift+F10`}),(0,u.jsx)(t.td,{children:`rename (F2) for components; the inspector`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.strong,{children:`the selection summary`}),` (tab, bar)`]}),(0,u.jsx)(t.td,{children:`lights the selection`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`Focus button; Enter`}),(0,u.jsx)(t.td,{children:`Clear (with Restore)`}),(0,u.jsx)(t.td,{children:`Hide`}),(0,u.jsx)(t.td,{children:`the bar's menu`}),(0,u.jsx)(t.td,{children:`Color, Show as, Hide on the bar; Make a component, measure, clip, move`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.strong,{children:`a style layer row`})}),(0,u.jsx)(t.td,{children:`lights its target`}),(0,u.jsx)(t.td,{children:`click picks it`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`double-click`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`no: remove it`}),(0,u.jsx)(t.td,{children:`"…": Select target, Remove`}),(0,u.jsx)(t.td,{children:`its value inline; remove`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.strong,{children:`a measurement row`})}),(0,u.jsx)(t.td,{children:`lights its atoms`}),(0,u.jsx)(t.td,{children:`click picks it`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`double-click`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`the eye`}),(0,u.jsx)(t.td,{children:`"…": Select points, Remove`}),(0,u.jsx)(t.td,{children:`style inline; remove`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.strong,{children:`a residue in the sequence band`})}),(0,u.jsx)(t.td,{children:`lights it in 3D`}),(0,u.jsxs)(t.td,{children:[`click; `,(0,u.jsx)(t.code,{children:`selection.set`})]}),(0,u.jsx)(t.td,{children:`Shift+click or drag: the range`}),(0,u.jsxs)(t.td,{children:[`Cmd/Ctrl+click; `,(0,u.jsx)(t.code,{children:`selection.toggle`})]}),(0,u.jsx)(t.td,{children:`double-click`}),(0,u.jsx)(t.td,{children:`Escape clears the selection (with Restore); never the camera`}),(0,u.jsx)(t.td,{children:`no: hide a track`}),(0,u.jsx)(t.td,{children:`the track menu`}),(0,u.jsx)(t.td,{children:`no`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.strong,{children:`a snapshot row`})}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`click or Enter applies it (viewing)`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`no: remove it`}),(0,u.jsx)(t.td,{children:`"…": Retake, Move up/down, Remove`}),(0,u.jsx)(t.td,{children:`name, key, description in its editor`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.strong,{children:`a level marker or curve point`}),` (volume)`]}),(0,u.jsx)(t.td,{children:`lights the level`}),(0,u.jsx)(t.td,{children:`click picks it`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`click adds a point; double-click removes`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`drag, arrows; one step on release`})]})]})]})}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.strong,{children:`One gesture, one meaning`}),`: Shift+click `,(0,u.jsx)(t.strong,{children:`extends`}),` (from the last picked to this one), Cmd/Ctrl+click `,(0,u.jsx)(t.strong,{children:`toggles`}),`
(adds or removes), on every surface and in both modes; Interact mode keeps a plain click for focus and selects only with
a modifier. Nothing a gesture does to the selection is lost for good: clearing it says "Selection cleared · Restore",
and the camera is never reset by a stray click or Escape: Reset camera is a command (R, the canvas menu), and Back steps
the camera's history.`]}),`
`,(0,u.jsx)(t.h3,{id:`row-clicks`,children:`Row clicks`}),`
`,(0,u.jsx)(t.p,{children:`One meaning per row kind.`}),`
`,(0,u.jsx)(`div`,{className:`docs-scroll`,children:(0,u.jsxs)(t.table,{children:[(0,u.jsx)(t.thead,{children:(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.th,{children:`Row kind`}),(0,u.jsx)(t.th,{children:`Click`}),(0,u.jsx)(t.th,{children:`Double-click`}),(0,u.jsx)(t.th,{children:`Menu ("…", right-click)`})]})}),(0,u.jsxs)(t.tbody,{children:[(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`scene node (structure, component, representation, volume, entity, chain, measurement, style layer, an extension's row)`}),(0,u.jsx)(t.td,{children:`picks it: the inspector shows it; never changes the selection`}),(0,u.jsx)(t.td,{children:`focuses it`}),(0,u.jsx)(t.td,{children:`its commands, including Select (its atoms)`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`snapshot`}),(0,u.jsx)(t.td,{children:`applies it (viewing, not undone)`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`Retake, Move, Remove`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`history step`}),(0,u.jsx)(t.td,{children:`goes to it`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`—`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:`a selection history entry, a named selection, a recent file`}),(0,u.jsx)(t.td,{children:`restores, applies or opens it`}),(0,u.jsx)(t.td,{children:`—`}),(0,u.jsx)(t.td,{children:`Forget, Remove`})]})]})]})}),`
`,(0,u.jsx)(t.h2,{id:`the-atom-menu`,children:`The atom menu`}),`
`,(0,u.jsx)(t.p,{children:`A right-click on an atom or residue in 3D, in both modes (a long press on touch), opens the atom menu:`}),`
`,(0,u.jsxs)(t.ol,{children:[`
`,(0,u.jsx)(t.li,{children:`the hovered target's label, then`}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Select`}),`, `,(0,u.jsx)(t.strong,{children:`Add to selection`}),`, `,(0,u.jsx)(t.strong,{children:`Focus`}),`, `,(0,u.jsx)(t.strong,{children:`Show surroundings`}),`,`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Color…`}),`, `,(0,u.jsx)(t.strong,{children:`Show as…`}),`,`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Measure from here`}),`, `,(0,u.jsx)(t.strong,{children:`Make a component`}),`, `,(0,u.jsx)(t.strong,{children:`Copy address`}),`;`]}),`
`,(0,u.jsx)(t.li,{children:`extensions add their rows.`}),`
`]}),`
`,(0,u.jsx)(t.p,{children:`The menu offers the hovered residue, its chain and its entity, so "Color chain…" is three steps from a residue.`}),`
`,(0,u.jsx)(t.h2,{id:`configuration`,children:`Configuration`}),`
`,(0,u.jsx)(`div`,{className:`docs-scroll`,children:(0,u.jsxs)(t.table,{children:[(0,u.jsx)(t.thead,{children:(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.th,{children:`Item`}),(0,u.jsx)(t.th,{children:`Default`}),(0,u.jsx)(t.th,{children:`Why`})]})}),(0,u.jsxs)(t.tbody,{children:[(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`config.interaction.clickMode`})}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.code,{children:`interact`}),` (a click focuses)`]}),(0,u.jsx)(t.td,{children:`a first click looks at a structure; selecting is a decision`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`config.interaction.granularity`})}),(0,u.jsx)(t.td,{children:`residue`}),(0,u.jsx)(t.td,{children:`what people mean by "this" in a protein`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`viewerSpec.interaction.clickSlopPx`})}),(0,u.jsx)(t.td,{children:`4 px (10 on touch)`}),(0,u.jsx)(t.td,{children:`a press that moved past it was a rotate: it never clears the selection`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`config.selection.historySize`})}),(0,u.jsx)(t.td,{children:`10`}),(0,u.jsx)(t.td,{children:`a lost selection is one Restore away`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`config.camera.historySize`})}),(0,u.jsx)(t.td,{children:`20`}),(0,u.jsx)(t.td,{children:`a reset or a stray move is one Back away`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`viewerSpec.hoverLabel.position`})}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.code,{children:`auto`}),`: a corner when roomy, by the pointer when narrow`]}),(0,u.jsx)(t.td,{children:`out of the way, near the eye on a small stage`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`viewerSpec.layout.compactBelowPx`})}),(0,u.jsx)(t.td,{children:`720 px of the viewer`}),(0,u.jsx)(t.td,{children:`the shell's`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`config.history.limit`})}),(0,u.jsx)(t.td,{children:`10`}),(0,u.jsx)(t.td,{children:`checkpoints cost memory on large scenes`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`viewerSpec.theme`})}),(0,u.jsxs)(t.td,{children:[(0,u.jsx)(t.code,{children:`auto`}),` (the system's)`]}),(0,u.jsx)(t.td,{children:`follows the person`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`viewerSpec.density.rowPx`})}),(0,u.jsx)(t.td,{children:`28 desktop, 44 compact`}),(0,u.jsx)(t.td,{children:`one-line rows; touch targets`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`viewerSpec.targets.minPx`})}),(0,u.jsx)(t.td,{children:`24 desktop, 44 compact`}),(0,u.jsx)(t.td,{children:`WCAG 2.2 AA target size`})]}),(0,u.jsxs)(t.tr,{children:[(0,u.jsx)(t.td,{children:(0,u.jsx)(t.code,{children:`config.reporting.tasks.showAfterMs`})}),(0,u.jsx)(t.td,{children:`500 ms`}),(0,u.jsx)(t.td,{children:`work past it is a task in the status with Cancel`})]})]})]})}),`
`,(0,u.jsx)(t.h2,{id:`open-questions`,children:`Open questions`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Two click modes or one.`}),` A mode is hidden state; one mode (click selects, double-click focuses) is simpler but
makes "look at this" two clicks and lets a stray click change the selection. Kept: two modes, the current one always
shown on the canvas; revisited with first-time users.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Docked panels on a small laptop.`}),` Docking takes canvas width; the compact layout and folding the panel to the rail
answer it, to be measured on a 1280 × 800 screen.`]}),`
`]})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),a(),t(),o()})))()}d();export{l as default};