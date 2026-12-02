import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{n as s,t as c}from"./docs-style-B5CFOAPF.js";import{_ as l,a as u,c as d,d as f,f as p,g as m,h,i as g,l as _,m as v,n as y,o as b,p as x,r as S,s as C,t as w,u as T}from"./visual-language.stories-DCXkUFc1.js";function E(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(r,{title:`Viewer/Design/Visual language`}),`
`,(0,O.jsx)(`style`,{children:c}),`
`,(0,O.jsx)(t.h1,{id:`visual-language`,children:`Visual language`}),`
`,(0,O.jsxs)(t.blockquote,{children:[`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Provisional, for review.`}),` These rules are a draft. They are reviewed with the
`,(0,O.jsx)(t.a,{href:`?path=/docs/struct-viewer-design-ux-principles--docs`,children:`UX principles`}),` before more of the viewer is drawn. Revised
after the author's second review: bigger icons on the type strip, squircle swatches with a concentric ring, folds that
keep their place, the narrow width, and three patterns the author chose from an earlier viewer: the inspector, the
canvas toolbar and the export card.`]}),`
`]}),`
`,(0,O.jsxs)(t.p,{children:[`The viewer's look is `,(0,O.jsxs)(t.strong,{children:[(0,O.jsx)(t.code,{children:`@molstar/ui`}),`'s foundations applied strictly`]}),`: its tokens, the 4 px grid, the type scale, rows
of 24 px with 20 px controls, one inset, one label column, the trailing column, radii by role, elevation only for what
floats, the view frame's padding and rhythm, and its view primitives (`,(0,O.jsx)(t.code,{children:`ViewStack`}),`, `,(0,O.jsx)(t.code,{children:`ViewRow`}),`, `,(0,O.jsx)(t.code,{children:`ViewEmpty`}),`, `,(0,O.jsx)(t.code,{children:`ViewError`}),`,
`,(0,O.jsx)(t.code,{children:`ViewFooter`}),`, `,(0,O.jsx)(t.code,{children:`Expandable`}),`). On top of them the viewer adds the eleven rules below, so that every panel looks like one
UI without styling of its own. A host that builds its own UI may look as it likes and still gets the viewer's behavior.`]}),`
`,(0,O.jsxs)(t.p,{children:[`Each rule has its reason and a `,(0,O.jsx)(t.strong,{children:`Do / Don't`}),` pair, live, at a docked panel's width (340 px) on the theme's surface.
Switch the toolbar's theme to see both in light and dark. A `,(0,O.jsx)(t.strong,{children:`Do`}),` uses only `,(0,O.jsx)(t.code,{children:`@molstar/ui`}),`'s components and tokens on
fake data; where it needs something `,(0,O.jsx)(t.code,{children:`@molstar/ui`}),` does not have yet, it draws the plainest version and says "Proposed
`,(0,O.jsx)(t.code,{children:`@molstar/ui`}),` addition" under it. A `,(0,O.jsx)(t.strong,{children:`Don't`}),` shows the mistake the rule prevents, taken from the first design mocks; it
may hand-style on purpose, and says so under it.`]}),`
`,(0,O.jsx)(t.h2,{id:`1-labels-only-where-the-content-does-not-say-what-it-is`,children:`1. Labels: only where the content does not say what it is`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A control gets a label when its value alone does not name it`}),`: a number, a select of plain words, a switch's state,
a text field. `,(0,O.jsx)(t.strong,{children:`It gets none when its content does`}),`: a color swatch with its value, a switch or check with its own
text, a button.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A strip of shortcuts gets a caption that names its value`}),`, above it: the name muted, the current value strong
("Type `,(0,O.jsx)(t.strong,{children:`Cartoon`}),`", "Color `,(0,O.jsx)(t.strong,{children:`Chain ID`}),`"). Its icons and swatches carry no label of their own (each has its tooltip).
The caption says what the strip cannot (which one is picked, in words, also when the value has no shortcut), so it is
not noise; a label beside the strip only repeated it.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A group heading names several`}),`; its controls do not repeat it ("Lighting" → "Ambient", "Key", never "Lighting
ambient"). Never a label that repeats the title or the section.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Labels sit in the form's label column`}),`, one width per form, never wrapping. An unlabelled control spans the label
and value columns, so a strip reads as its own row, not as a value of the row above.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Units and formats`}),`: the unit after the number, figures tabular, thousands separated ("3,624 atoms"), the precision
the value needs ("1.5 σ", "0.78 Å"; opacity 0–1 with two places).`]}),`
`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Why`}),`: a label beside a self-describing control is noise that pushes the control off the value column and doubles the
reading.`]}),`
`,(0,O.jsx)(n,{of:d}),`
`,(0,O.jsx)(t.h2,{id:`2-spacing-and-rhythm-the-grid-and-nothing-touching`,children:`2. Spacing and rhythm: the grid, and nothing touching`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Everything on the 4 px grid`}),`. In a panel: 4 (a control inside its row), 8 (between top-level blocks), 12 (the
inset), 16 and 24 (around empty states and the inspector's identity).`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Rows stack at the row height`}),` (24) with the control centred (20), so stacked controls keep a 4 px gap by
construction. A taller control is a whole number of units: the type strip 40 (32 px segments in a well), the swatch
strip 32 (24 px tiles and a unit above and below), a caption 16 a unit above its strip.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Tiles are two units apart`}),` (8, also when they wrap): a picked tile's ring reaches a unit outside it (2 px offset, 2
px ring), so a unit stays clear between a ring and its neighbour.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Between groups of controls two units`}),`; a fold's open body keeps the same rhythm inside.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Panel edges`}),` are the view's: its padding and text column; trailing controls end on the trailing column. A view
never adds its own padding.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`One line holds`}),` a control and its unit, a value and its trailing action, a strip alone, a swatch strip and the
picked theme's name; never two independent controls.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Nothing touches`}),`: a strip, a field, a slider and the next row are at least a unit apart; nothing sits on a
hairline.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A fold keeps its place`}),`: nothing above or below a fold moves when it opens, except what the fold pushes down; its
header stays where it was.`]}),`
`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Why`}),`: things placed by the scale land where other things placed by it do; a panel with uneven gaps reads as broken
before anyone reads it.`]}),`
`,(0,O.jsx)(n,{of:p}),`
`,(0,O.jsx)(t.h2,{id:`3-hierarchy-identity-then-quick-settings-then-details`,children:`3. Hierarchy: identity, then quick settings, then details`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A title says what the thing is now, and each value shows once`}),`: a representation's inspector is titled by the node
it is for, its component ("Polymer"), its kind muted on the right ("Representation") before the eye; the current type
and theme are named by their captions, not again in the title.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`One title per view`}),`: md, strong, one line, fading when cut. Headings inside a view are section headers or small
muted headings.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Folds are neutral`}),`: a fold's heading is in the text color with its chevron on the trailing column, never the
accent. Its `,(0,O.jsx)(t.strong,{children:`meta is muted and terse: what changed, not what did not`}),` ("3 changed", or nothing).`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`The inspector's order`}),` (the author's direction, from an earlier viewer they showed: "i like this better, but
adapted to our new UI"): identity (the component, the kind, the eye); the `,(0,O.jsx)(t.strong,{children:`quick section`}),`: the type strip under its
caption (the common types, full width, equal segments, large icons), the color swatches under theirs (the common
themes, a single-color theme dotted), the sliders touched most (Opacity, Size) with their value on the trailing
column; then `,(0,O.jsx)(t.strong,{children:`every param as the regular form`}),`: a select per choice listing every choice (Type, Color theme, Size
theme) with a params button beside it that opens that choice's own params in place; then sections other features
contribute. The strip and the swatches are shortcuts to the common choices, never the only way: there are far more
types and themes than icons. Which are common is configuration (`,(0,O.jsx)(t.code,{children:`viewerSpec.inspector.commonTypes`}),`, `,(0,O.jsx)(t.code,{children:`.commonThemes`}),`).`]}),`
`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Why`}),`: a title kept from an earlier state lies about what is edited, and a value told twice reads as two things;
params behind a fold of their own hide the most used settings; counting defaults counts the wrong thing, and an accent
fold looks like an action.`]}),`
`,(0,O.jsx)(n,{of:b}),`
`,(0,O.jsx)(t.h2,{id:`4-emphasis-and-color-one-accent-for-acting-and-for-the-picked-thing`,children:`4. Emphasis and color: one accent, for acting and for the picked thing`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`The accent marks the primary action and the picked item, one at a time per surface`}),`: the one button a footer leads
with (Download, Run, Apply), the picked choice in a segmented picker or a menu, the open tab's line. Never a heading,
a fold, a label, a hint or a count.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A picked swatch, tile or choice shows the component's own picked state`}),`: a segmented picker's raised segment, a
menu's accent text, a swatch's thin ring; never a heavy accent box.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Swatches take the controls' shape`}),`: `,(0,O.jsx)(t.code,{children:`--msui-radius-md`}),` with the root's corner shape (squircles where the browser
draws them), as the type strip's segments. `,(0,O.jsx)(t.strong,{children:`The ring is concentric`}),`: 2 px of the focus color 2 px outside the tile,
its radius the tile's plus its offset.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Data colors only in data`}),`: chain and theme colors, swatches, legends, a plot's scale. Everything around them is
tokens. A swatch on a surface of nearly its color gets a thin edge.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Danger only for what destroys`}),` (a Remove, an error line); success and warning only in the status and results.`]}),`
`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Why`}),`: an accent used for everything marks nothing; a heavy box outweighs the swatches it marks.`]}),`
`,(0,O.jsx)(n,{of:g}),`
`,(0,O.jsxs)(t.h2,{id:`5-controls-molstaruis-the-one-that-fits-the-param`,children:[`5. Controls: `,(0,O.jsx)(t.code,{children:`@molstar/ui`}),`'s, the one that fits the param`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsxs)(t.strong,{children:[`Only `,(0,O.jsx)(t.code,{children:`@molstar/ui`}),`'s controls`]}),`: never a raw input, select, checkbox or button, never a control restyled in place. A
control the viewer needs and `,(0,O.jsx)(t.code,{children:`@molstar/ui`}),` lacks is added there.`]}),`
`,(0,O.jsx)(`div`,{className:`docs-scroll`,children:(0,O.jsxs)(t.table,{children:[(0,O.jsx)(t.thead,{children:(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.th,{children:`Param`}),(0,O.jsx)(t.th,{children:`Control`})]})}),(0,O.jsxs)(t.tbody,{children:[(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`a choice among many, a few common`}),(0,O.jsx)(t.td,{children:`a select of every choice (a params button beside it); the common ones as shortcuts above`})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`a strip of primary choices with icons`}),(0,O.jsxs)(t.td,{children:[(0,O.jsx)(t.code,{children:`Segmented`}),` `,(0,O.jsx)(t.code,{children:`lg`}),`, full width, icon only with tooltips, under a caption`]})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`2–4 choices with icons (a mode, a side)`}),(0,O.jsxs)(t.td,{children:[(0,O.jsx)(t.code,{children:`Segmented`}),`, icon only with tooltips`]})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`2–4 short words`}),(0,O.jsxs)(t.td,{children:[(0,O.jsx)(t.code,{children:`Segmented`}),` with text`]})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`5 or more choices, or long names`}),(0,O.jsx)(t.td,{children:(0,O.jsx)(t.code,{children:`Select`})})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`the common themes (painted choices)`}),(0,O.jsxs)(t.td,{children:[(0,O.jsx)(t.code,{children:`Swatches`}),` under its caption naming its value`]})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`a color`}),(0,O.jsxs)(t.td,{children:[`a swatch with its value, opening `,(0,O.jsx)(t.code,{children:`ColorPicker`})]})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`a number in a range`}),(0,O.jsx)(t.td,{children:`slider and number (the params form's numeric), unit after`})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`a number without a range`}),(0,O.jsxs)(t.td,{children:[(0,O.jsx)(t.code,{children:`NumberInput`}),` with its unit`]})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`on/off`}),(0,O.jsx)(t.td,{children:`the form's switch, labelled; a check where it sits in a list`})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`text, a name`}),(0,O.jsx)(t.td,{children:(0,O.jsx)(t.code,{children:`TextInput`})})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`a target, a query`}),(0,O.jsx)(t.td,{children:`the target field`})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:`a group, a choice of settings, a list`}),(0,O.jsx)(t.td,{children:`the params form's folds and rows`})]})]})]})}),`
`,(0,O.jsxs)(t.p,{children:[`Controls are 20 in a 24 row; a strip of primary choices 32 segments in a 40 well; swatch tiles 32 × 24; toolbar buttons
32; touch targets 44. `,(0,O.jsx)(t.strong,{children:`Disabled says why`}),`: greyed with its reason in the tooltip, never hidden when it is the expected
action, never enabled only to fail.`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Why`}),`: the components carry the states, the focus, the keyboard and the themes; a raw or restyled control loses them
one by one.`]}),`
`,(0,O.jsx)(n,{of:y}),`
`,(0,O.jsx)(t.h2,{id:`6-rows-and-lists`,children:`6. Rows and lists`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Anatomy`}),` (`,(0,O.jsx)(t.code,{children:`ViewRow`}),`): the icon slot (kept when empty), the label, muted facts on the same line, trailing actions
(the eye, the menu) on the trailing column; one line; the label keeps its width first, then the facts fade.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsxs)(t.strong,{children:[`States are `,(0,O.jsx)(t.code,{children:`@molstar/ui`}),`'s`]}),`: hover the hover step, picked the selected state, keyboard focus the focus ring. `,(0,O.jsx)(t.strong,{children:`No
accent edge, no rounded box around a row, no second highlight.`})]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Truncation by fade`}),`, the whole text in the side tooltip; the UI's own labels are never cut.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Counts and "Show all"`}),` are rows like the others (a muted label), never buttons in a box.`]}),`
`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Why`}),`: a row picked by an edge and a box carries two highlights, and the box breaks the list's columns.`]}),`
`,(0,O.jsx)(n,{of:_}),`
`,(0,O.jsx)(t.h2,{id:`7-surfaces`,children:`7. Surfaces`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A panel's sections are wells`}),` (the author's direction): `,(0,O.jsx)(t.code,{children:`Expandable`}),`'s default well, a quiet surface on the panel
at the concentric radius, holding its header, its rows and an optional footer with its one action (Reset on the left,
the action in the accent on the right). Sections are a unit apart.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`No ad-hoc box`}),`: no border, shadow or fill a view invents around a section, a form, a strip, a list or a plot, and
never a box around a single row; inside a section, space first, a hairline only between groups.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Only what floats is elevated`}),`: menus, popovers, toasts, the selection bar, the hover label, a floating pane, the
command menu take the float shadow; a well is rounded but never shadowed. The panel is square to its column.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Nested corners are concentric`}),`; a popover covers its column.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`The canvas's chrome`}),` (the toolbar, status, selection bar) takes its ink from the canvas and floats. The toolbar is
one compact pill (the author: "the more compact toolbar was nice"): icon buttons, groups told apart by hairlines, the
one place a shadowed pill is right, since it floats over the canvas.`]}),`
`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Why`}),`: an invented box is a surface on a surface; it costs space, and a rounded, shadowed box reads as if it floated
when it does not.`]}),`
`,(0,O.jsx)(n,{of:v}),`
`,(0,O.jsx)(t.h2,{id:`8-icons-type-and-words`,children:`8. Icons, type and words`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`One icon set`}),` (`,(0,O.jsx)(t.code,{children:`@molstar/ui`}),`'s `,(0,O.jsx)(t.code,{children:`Icon`}),`), sized by role and by where it sits: 16 for objects in rows, headers and
toolbar buttons, 12 in controls and menus, 20 in empty states and in a strip of primary choices (the type strip:
`,(0,O.jsx)(t.code,{children:`Segmented`}),`'s `,(0,O.jsx)(t.code,{children:`lg`}),`, set by its prop, never by a local style). A kind has one icon everywhere.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Type`}),`: the four sizes and two weights; strong for the title, section headers, a caption's value and the primary
action only.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Words`}),`: sentence case everywhere; verbs on buttons ("Download", "Apply", "Make a component"); nouns on tabs and
titles; numbers with units and separators; selections in Mol* words ("8 residues", "REA 200 | A"); no implementation
words (cell, transform, ref) outside the state tree; hints say what to do, not what failed inside.`]}),`
`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Why`}),`: an icon is how a row is recognized, so it keeps its size; a word that names an implementation means nothing to
the person reading it.`]}),`
`,(0,O.jsx)(n,{of:m}),`
`,(0,O.jsx)(t.h2,{id:`9-empty-loading-and-error`,children:`9. Empty, loading and error`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Empty`}),` (`,(0,O.jsx)(t.code,{children:`ViewEmpty`}),`): one muted line saying what goes here and how, with its action, at the inset, never centred in
a void. The canvas's empty state is the glass mark.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Loading`}),`: a skeleton in place after a short delay, never a spinner without words; work that takes long is a task in
the status with its label and Cancel.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Error`}),` (`,(0,O.jsx)(t.code,{children:`ViewError`}),`): a line in the content in the danger color with its icon and what to do, not a toast; a failed
command keeps its sentence open with the message.`]}),`
`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Why`}),`: every state is a state a person sees; a blank pane or a lone spinner says nothing about what to do next.`]}),`
`,(0,O.jsx)(n,{of:x}),`
`,(0,O.jsx)(t.h2,{id:`10-density-and-width`,children:`10. Density and width`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`One density per layout`}),`: desktop rows of 24 in panels; compact (below the viewer's compact width) the sheet's touch
rows and 44 px targets. Never a third density, never text scaled to fit.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`The narrowest width a view supports`}),` (180 docked, 240 a window) keeps every rule: labels take at most 40% of the
form and fade, strips wrap by whole tiles, a strip of primary choices steps down a size where its large segments do
not fit, the header's kind word goes before the title fades, nothing overflows.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`The narrow form`}),`: under about 120 px of value column each label goes over its value, and a slider narrower than
about 120 px drops its track and keeps its number; a select with its params button then has the full width.`]}),`
`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Why`}),`: text scaled to fit is unreadable exactly where room is short, and an overflow hides a control.`]}),`
`,(0,O.jsx)(n,{of:S}),`
`,(0,O.jsx)(t.h2,{id:`11-dark-and-contrast`,children:`11. Dark and contrast`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Every view in light, dark and contrast from the tokens alone`}),`; nothing hard-coded but data colors. A swatch keeps
its color; a thin edge separates it from a surface of its tone. Every view is played in both themes.`]}),`
`]}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.strong,{children:`Why`}),`: a hard-coded color is right in one theme only.`]}),`
`,(0,O.jsx)(n,{of:h}),`
`,(0,O.jsx)(t.h2,{id:`worked-examples`,children:`Worked examples`}),`
`,(0,O.jsx)(t.p,{children:`The way every view is reviewed: built by the rules above, then checked against the Visual checks below.`}),`
`,(0,O.jsx)(t.h3,{id:`the-inspector`,children:`The inspector`}),`
`,(0,O.jsx)(t.p,{children:`A component's representation, Cartoon colored by Chain ID, in the pattern the author chose. The title names the node
(the component), its kind muted beside the eye; each value shows once, in its caption. The quick section: the type strip
at full width (the common types, large icons), the swatches (the common themes), Opacity and Size. Then every param as
the regular form: a select per choice listing every choice, its params button opening that choice's params in place.
Pick a shortcut or a select: both set the same field.`}),`
`,(0,O.jsx)(n,{of:C}),`
`,(0,O.jsx)(t.h3,{id:`the-canvas-toolbar`,children:`The canvas toolbar`}),`
`,(0,O.jsx)(t.p,{children:`One compact pill at the canvas's bottom right, icon buttons only, groups told apart by hairlines: spin and the click
mode | camera, expand | illumination | more. A button with a menu has a corner mark: a press runs it, hover or the
keyboard opens the menu. Here the picking level's menu is open: seven levels with their icons, the current one in the
picked state, then "All instances". It floats over the canvas, so it is rounded and shadowed.`}),`
`,(0,O.jsx)(n,{of:w}),`
`,(0,O.jsx)(t.h3,{id:`a-scene-row`,children:`A scene row`}),`
`,(0,O.jsx)(t.p,{children:`Picked, hovered, hidden, and a long name that fades, with its whole text in the side tooltip. "Show all (41)" is a row.`}),`
`,(0,O.jsx)(n,{of:T}),`
`,(0,O.jsx)(t.h3,{id:`the-selection-summary`,children:`The selection summary`}),`
`,(0,O.jsx)(t.p,{children:`The selection in Mol* words as the title, Focus and the menu as the header's actions, one muted line per structure,
then the action sections as wells. An open section has its controls by the Labels and Controls rules and one action,
Apply, in the footer: the only accent in the panel.`}),`
`,(0,O.jsx)(n,{of:f}),`
`,(0,O.jsx)(t.h3,{id:`the-export-card`,children:`The export card`}),`
`,(0,O.jsx)(t.p,{children:`"Image & animation" first: two tabs at full width, icon and word. Under Image, the frame previewed in the card with
Auto-crop on (the default): the dashed box fitted to the picture's content with a small margin once the preview settles;
the chip at the preview's corner shows it and toggles it; dragging the box's edge makes a manual crop and turns it off
(right), a press puts the box back on the content. Then Resolution and Format (selects), Transparent and Axes
(switches), Camera as a fold; the footer reads the cropped size, then Copy and Download, the one accent.`}),`
`,(0,O.jsx)(n,{of:u}),`
`,(0,O.jsx)(t.h2,{id:`visual-checks`,children:`Visual checks`}),`
`,(0,O.jsx)(t.p,{children:`Every view is played against these, light and dark, desktop and compact; each is checkable by looking:`}),`
`,(0,O.jsxs)(t.ol,{children:[`
`,(0,O.jsxs)(t.li,{children:[`Every control is a `,(0,O.jsx)(t.code,{children:`@molstar/ui`}),` control; no raw input, select, check or button; no control restyled in place.`]}),`
`,(0,O.jsx)(t.li,{children:`A label only where the control's content does not name it; no label repeats its title or section.`}),`
`,(0,O.jsx)(t.li,{children:`Rows at the row height; strips a whole number of units; nothing touches; groups two units apart.`}),`
`,(0,O.jsx)(t.li,{children:`Text on the view's text column; labels on one column; values on one column; trailing actions on one column.`}),`
`,(0,O.jsx)(t.li,{children:`Titles say what the thing is now, each value once; one title per view; folds neutral with terse muted meta; a fold's
header stays put when it opens.`}),`
`,(0,O.jsx)(t.li,{children:`The accent only on the primary action and the picked item, one per surface; picked swatches by a thin concentric
ring; swatches and segments in the controls' shape.`}),`
`,(0,O.jsx)(t.li,{children:`A strip of shortcuts sits under a caption naming its value; its full choice is a select in the form.`}),`
`,(0,O.jsxs)(t.li,{children:[`A picked row is `,(0,O.jsx)(t.code,{children:`@molstar/ui`}),`'s selected row: no accent edge, no rounded box.`]}),`
`,(0,O.jsx)(t.li,{children:`Sections are wells; no ad-hoc box, none around a single row; only floating things shadowed.`}),`
`,(0,O.jsx)(t.li,{children:`Icons from the one set at their role's size; sentence case; verbs on buttons; numbers with units and separators.`}),`
`,(0,O.jsx)(t.li,{children:`Empty, loading and error look as the rule says; long text fades; nothing overflows at the narrowest width.`}),`
`,(0,O.jsx)(t.li,{children:`Dark and contrast from the tokens; data colors unchanged.`}),`
`]}),`
`,(0,O.jsx)(t.h3,{id:`checked-mechanically`,children:`Checked mechanically`}),`
`,(0,O.jsx)(t.p,{children:`What a lint rule checks in the viewer's views:`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[`no raw `,(0,O.jsx)(t.code,{children:`input`}),`, `,(0,O.jsx)(t.code,{children:`select`}),`, `,(0,O.jsx)(t.code,{children:`textarea`}),` or `,(0,O.jsx)(t.code,{children:`button`}),` elements (use the components);`]}),`
`,(0,O.jsxs)(t.li,{children:[`no inline style setting a border, radius, background, shadow, outline, padding, margin, font or color on a control or
row (a layout `,(0,O.jsx)(t.code,{children:`display`}),`, a `,(0,O.jsx)(t.code,{children:`gap`}),` from a token and the width of a fixed region are allowed);`]}),`
`,(0,O.jsx)(t.li,{children:`no accent token in a view's own style (the components apply it);`}),`
`,(0,O.jsx)(t.li,{children:`no hard-coded color outside data.`}),`
`]}),`
`,(0,O.jsxs)(t.h2,{id:`proposed-molstarui-additions`,children:[`Proposed `,(0,O.jsx)(t.code,{children:`@molstar/ui`}),` additions`]}),`
`,(0,O.jsxs)(t.p,{children:[`What the rules need from `,(0,O.jsx)(t.code,{children:`@molstar/ui`}),`. Built (awaiting review), and used by the examples above:`]}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsxs)(t.strong,{children:[(0,O.jsx)(t.code,{children:`Segmented`}),` `,(0,O.jsx)(t.code,{children:`lg`})]}),`: 32 px segments with 20 px icons, for a strip of primary choices; its segments share the column
equally, and with icons and words it is the tabs ("Image" | "Animation").`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A picked ring`}),` (`,(0,O.jsx)(t.code,{children:`--msui-picked-ring`}),`, `,(0,O.jsx)(t.code,{children:`--msui-picked-offset`}),`): 2 px of the focus color, 2 px outside a picked
swatch or tile, concentric.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:(0,O.jsx)(t.code,{children:`Swatches`})}),`: a strip of painted choices (themes, palettes), tiles 32 × 24 in the controls' shape, two units apart,
a single-color choice dotted, a radio group at the keyboard, wrapping by whole tiles.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:(0,O.jsx)(t.code,{children:`Caption`})}),`: a strip's caption, muted name and strong value (`,(0,O.jsx)(t.code,{children:`Segmented`}),`'s and `,(0,O.jsx)(t.code,{children:`Swatches`}),`' `,(0,O.jsx)(t.code,{children:`label`}),`), naming the
value also when it has no shortcut (`,(0,O.jsx)(t.code,{children:`valueLabel`}),`).`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A kind word`}),` in a view's header (`,(0,O.jsx)(t.code,{children:`kind`}),`), muted, before its actions; a narrow header drops it first.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A number's unit`}),` after its value in the params form (`,(0,O.jsx)(t.code,{children:`units`}),`: "100 %", "1.00 ×").`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`The narrow form`}),`: a slider that drops its track, and labels over values, below about 120 px of value column.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`The picking level as a badge`}),` on a toolbar button's corner (`,(0,O.jsx)(t.code,{children:`Toolbar`}),`'s `,(0,O.jsx)(t.code,{children:`badge`}),`); a press held or on the corner
mark opens a button's menu.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A section's footer inside its well`}),` (`,(0,O.jsx)(t.code,{children:`Expandable`}),`'s `,(0,O.jsx)(t.code,{children:`footer`}),`, an `,(0,O.jsx)(t.code,{children:`ActionFooter`}),`).`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Unlabelled blocks`}),` (`,(0,O.jsx)(t.code,{children:`.msui-block`}),`): a self-describing block (a strip, a caption, a plot) on the text column.`]}),`
`]}),`
`,(0,O.jsx)(t.p,{children:`Still drawn plainly here and marked where they appear:`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`The export preview`}),`: the frame, the crop box with its handles, the Auto-crop chip (the export view's own).`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`Fold meta`}),`: `,(0,O.jsx)(t.code,{children:`Expandable`}),`'s trailing slot already draws muted; the params form would compute "N changed".`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.strong,{children:`A subtitle`}),` under a view's title, and `,(0,O.jsxs)(t.strong,{children:[`a picked and a hovered state on `,(0,O.jsx)(t.code,{children:`ViewRow`})]}),`, which the worked examples
draw.`]}),`
`]})]})}function D(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,O.jsx)(t,{...e,children:(0,O.jsx)(E,{...e})}):E(e)}var O;function k(){return(k=e((()=>{O=i(),o(),t(),l(),s()})))()}k();export{D as default};