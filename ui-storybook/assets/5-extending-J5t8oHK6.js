import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,n as r,s as i}from"./blocks-wtTkjW64.js";import{a}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as o,r as s}from"./react-Bg8UoiFE.js";import{n as c,t as l}from"./docs-style-B5CFOAPF.js";import{a as u,r as d}from"./live.stories-Dzj8lZwG.js";var f;function p(){return(p=e((()=>{f=`/** @jsxImportSource @molstar/ui/dom */

/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// A minimal extension, end to end: the Extending page shows this file as its code and runs it live. A plugin part
// (one command) and a viewer part (one canvas overlay that runs it), each composed by id.

import { derive, State } from '@molstar/core/reactive';
import type { StructExtension } from '@molstar/struct-plugin';
import type { StructViewContext, StructViewerExtension } from '@molstar/struct-viewer';
import { Button } from '@molstar/ui/components/button/button';
import { domView } from '@molstar/ui/dom';

/**
 * The plugin part: \`hello.count\`, a read that says what is loaded. Headless: no view, no DOM. Eager: its code is in the
 * start bundle (\`hello-lazy.ts\` is the same part, lazy).
 */
export const Hello: StructExtension = {
  id: 'hello',
  title: 'Hello',
  commands: (ctx) => [
    {
      id: 'hello.count',
      title: 'Count what is loaded',
      category: 'Hello',
      // a read changes nothing: no undo step, never refused while a load runs
      effect: 'read',
      // a link in a story step may run it
      safe: true,
      async run() {
        const roots = ctx.models.scene.roots.value;
        const names = roots.map((r) => r.label).join(', ');
        return { message: roots.length ? \`\${roots.length} loaded: \${names}\` : 'Nothing is loaded', data: roots.length };
      },
    },
  ],
};

/** The overlay: what the scene holds, live, and a button that runs the command as the person. */
function HelloOverlay(props: { ctx: StructViewContext }) {
  const { plugin, viewer } = props.ctx;
  const said = new State('');
  const count = derive(plugin.models.scene.roots, (r) => \`\${r.length} in the scene\`);
  const run = async () => {
    const r = await viewer.run('hello.count');
    said.set(r.ok ? (r.message ?? '') : \`\${r.detail?.code ?? r.code}: \${r.message}\`);
  };
  return (
    <div style="display: grid; gap: var(--msui-space-1); padding: var(--msui-space-2); background: var(--msui-surface); border: 1px solid var(--msui-line); border-radius: var(--msui-radius-md, 6px);">
      <span class="msui-label">{count}</span>
      <Button size="xs" onClick={() => void run()}>
        Count
      </Button>
      <span class="msui-muted" role="status">
        {said}
      </span>
    </div>
  );
}

/** The viewer part: one entry in the top-left corner over the canvas, owned by the extension's id. */
export const HelloViews: StructViewerExtension = {
  id: 'hello',
  places: [
    {
      place: 'canvas-overlay',
      id: 'hello.overlay.count',
      label: 'Hello',
      corner: 'top-left',
      view: domView<StructViewContext>(({ ctx }) => <HelloOverlay ctx={ctx} />),
    },
  ],
};
`})))()}var m;function h(){return(h=e((()=>{m=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The Extending page's Hello, lazy: the same command declared in a stub (what the menu, the keys and a host see before
// the code loads), and a \`load()\` that brings the eager part (\`hello-extension.tsx\`) in a chunk at the first run.

import type { LazyStructExtension } from '@molstar/struct-plugin';

export const HelloLazy: LazyStructExtension = {
  id: 'hello',
  title: 'Hello',
  stub: {
    // the commands move here, as data: no \`run\`; the declared effect lets the first run load and run in one step
    commands: [{ id: 'hello.count', title: 'Count what is loaded', category: 'Hello', effect: 'read' }],
  },
  // the chunk: imported only when \`hello.count\` first runs (or \`plugin.extensions.load('hello')\`)
  load: () => import('./hello-extension.js').then((m) => m.Hello),
};
`})))()}function g(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(i,{title:`Viewer/Docs/Extending`}),`
`,(0,v.jsx)(`style`,{children:l}),`
`,(0,v.jsx)(n.h1,{id:`extending`,children:`Extending`}),`
`,(0,v.jsxs)(n.p,{children:[`An extension is a feature from another package. It is composed the way the built-ins are, by listing it, and it has two
halves: a `,(0,v.jsx)(n.strong,{children:`plugin part`}),` (commands, models, behaviors, formats, themes, presets, label lines, sequence tracks;
headless) and, when it shows something, a `,(0,v.jsx)(n.strong,{children:`viewer part`}),` (entries in the viewer's places). Each half is composed into
its own spec, owned by the extension's id.`]}),`
`,(0,v.jsx)(n.h2,{id:`a-minimal-extension-end-to-end`,children:`A minimal extension, end to end`}),`
`,(0,v.jsxs)(n.p,{children:[`One command and one overlay over the canvas. The plugin part adds `,(0,v.jsx)(n.code,{children:`hello.count`}),`, a read that says what is loaded; the
viewer part puts a box in the canvas's top-left corner that counts the scene's roots as they change and runs the command
on a press. Press `,(0,v.jsx)(n.strong,{children:`Count`}),`, then open the command menu (Cmd/Ctrl+K) and type "count": the same command is there, in its
category, as every built-in is.`]}),`
`,(0,v.jsx)(r,{of:d}),`
`,(0,v.jsx)(n.p,{children:`The code, whole:`}),`
`,(0,v.jsx)(t,{code:f.replace(/^(\/\*\*[\s\S]*?\*\/\s*)+/,``),language:`tsx`,dark:!0}),`
`,(0,v.jsx)(n.p,{children:`And the composition, a host's few lines:`}),`
`,(0,v.jsx)(n.pre,{children:(0,v.jsx)(n.code,{className:`language-ts`,children:`import { createStructPlugin } from '@molstar/struct-plugin';
import { DefaultStructPluginSpec } from '@molstar/struct-plugin/default';
import { createStructViewer, DefaultStructViewerSpec, domCanvasHost, domPorts } from '@molstar/struct-viewer';

const spec = DefaultStructPluginSpec();
const plugin = await createStructPlugin({ ...spec, extensions: [...(spec.extensions ?? []), Hello] }, domPorts());
const viewerSpec = DefaultStructViewerSpec();
const viewer = await createStructViewer(
  plugin,
  element,
  { ...viewerSpec, extensions: [...(viewerSpec.extensions ?? []), HelloViews] },
  { canvasHost: domCanvasHost },
);
`})}),`
`,(0,v.jsxs)(n.p,{children:[(0,v.jsx)(n.strong,{children:`Hello is eager`}),`: its code is in the start bundle, and `,(0,v.jsx)(n.code,{children:`extensions: [Hello]`}),` activates it when the plugin is made. To
make it lazy, its `,(0,v.jsx)(n.code,{children:`commands`}),` move into a `,(0,v.jsx)(n.code,{children:`stub`}),` (as data: the id, title, category and effect, no `,(0,v.jsx)(n.code,{children:`run`}),`) and a `,(0,v.jsx)(n.code,{children:`load()`}),`
imports the eager part, which becomes a chunk fetched when `,(0,v.jsx)(n.code,{children:`hello.count`}),` first runs
(`,(0,v.jsx)(n.a,{href:`#lazy-parts-and-their-stubs`,children:`Lazy parts and their stubs`}),` below). Composed as `,(0,v.jsx)(n.code,{children:`extensions: [HelloLazy]`}),`, it lists and
runs the same way:`]}),`
`,(0,v.jsx)(t,{code:m.replace(/^(\/\*\*[\s\S]*?\*\/\s*)+/,``),language:`ts`,dark:!0}),`
`,(0,v.jsx)(n.p,{children:`What the example shows:`}),`
`,(0,v.jsxs)(n.ul,{children:[`
`,(0,v.jsxs)(n.li,{children:[(0,v.jsx)(n.strong,{children:`The command is a definition, not a function on a panel.`}),` Its effect (`,(0,v.jsx)(n.code,{children:`read`}),`) says it changes nothing, so it is no
undo step and is never queued behind a load; `,(0,v.jsx)(n.code,{children:`safe`}),` lets a story's link run it. The view runs it as the person
(`,(0,v.jsx)(n.code,{children:`viewer.run`}),`), so it lands in the status line and the log like any run.`]}),`
`,(0,v.jsxs)(n.li,{children:[(0,v.jsx)(n.strong,{children:`The view reads models and runs commands.`}),` It never reaches the engine; the count follows `,(0,v.jsx)(n.code,{children:`plugin.models.scene`}),`.`]}),`
`,(0,v.jsxs)(n.li,{children:[(0,v.jsx)(n.strong,{children:`Ids are namespaced`}),`: the extension's id is the area of its commands (`,(0,v.jsx)(n.code,{children:`hello.count`}),`) and the owner of its parts
(`,(0,v.jsx)(n.code,{children:`hello.overlay.count`}),`). A viewer part whose plugin part is not composed fails creation, naming it.`]}),`
`]}),`
`,(0,v.jsxs)(n.p,{children:[`The `,(0,v.jsx)(n.a,{href:`?path=/story/struct-viewer-places--every-place`,children:`Places`}),` story puts a stand-in extension in every place at once.`]}),`
`,(0,v.jsx)(n.h2,{id:`the-extension-host`,children:`The extension host`}),`
`,(0,v.jsxs)(n.p,{children:[(0,v.jsx)(n.code,{children:`plugin.extensions`}),` lists every extension with its state (`,(0,v.jsx)(n.code,{children:`stub`}),`, `,(0,v.jsx)(n.code,{children:`loading`}),`, `,(0,v.jsx)(n.code,{children:`loaded`}),`, `,(0,v.jsx)(n.code,{children:`failed`}),`), loads a lazy one
(`,(0,v.jsx)(n.code,{children:`load(id)`}),`) and mounts one at run time (`,(0,v.jsx)(n.code,{children:`mount(extension)`}),`, which resolves to its removal). An activation is all or
nothing: a throw anywhere undoes what it did, in reverse, and the failure names the extension.`]}),`
`,(0,v.jsxs)(n.p,{children:[`An extension gets a `,(0,v.jsx)(n.strong,{children:`narrow context`}),`: the models, its settings, the command manager by id, the storage port, a
checkpoint level of its own (so its state is undone with the step that changed it). It never gets the engine. Its one
route there is its `,(0,v.jsx)(n.strong,{children:`engine hook`}),`, which registers what the engine needs (a color theme, a representation, a behavior,
a config item) through a registrar that undoes everything when the extension goes.`]}),`
`,(0,v.jsxs)(n.p,{children:[`Extensions are `,(0,v.jsx)(n.strong,{children:`trusted`}),`: they are code the host chose, running in the page as the person, with no sandbox. What the
plugin judges is what comes in as data (a file, a URL, a session, a link), never a composed part.`]}),`
`,(0,v.jsxs)(n.p,{children:[`Specs: `,(0,v.jsx)(n.code,{children:`packages/struct/plugin/_spec/README.md › Extensions`}),`,
`,(0,v.jsx)(n.code,{children:`packages/struct/plugin/_spec/README.md › Extensions › Engine hook`}),`,
`,(0,v.jsx)(n.code,{children:`packages/struct/plugin/_spec/README.md › Extensions › Mount`}),`,
`,(0,v.jsx)(n.code,{children:`packages/struct/plugin/_spec/README.md › Extensions › Trust`}),`.`]}),`
`,(0,v.jsx)(n.h2,{id:`the-places`,children:`The places`}),`
`,(0,v.jsxs)(n.p,{children:[`A place is a slot in the UI with its own rules. A viewer part is a list of entries, each naming its place, its id and
its view; the built-ins are entries too, so an override (`,(0,v.jsx)(n.code,{children:`null`}),` removes, an object patches) and the order lists (`,(0,v.jsx)(n.code,{children:`tabs`}),`,
`,(0,v.jsx)(n.code,{children:`cards`}),`, `,(0,v.jsx)(n.code,{children:`toolbar`}),`, with `,(0,v.jsx)(n.code,{children:`'...'`}),` for every entry not named) treat a host's and an extension's the same.`]}),`
`,(0,v.jsx)(`div`,{className:`docs-scroll`,children:(0,v.jsxs)(n.table,{children:[(0,v.jsx)(n.thead,{children:(0,v.jsxs)(n.tr,{children:[(0,v.jsx)(n.th,{children:`Place`}),(0,v.jsx)(n.th,{children:`What goes there`})]})}),(0,v.jsxs)(n.tbody,{children:[(0,v.jsxs)(n.tr,{children:[(0,v.jsx)(n.td,{children:(0,v.jsx)(n.code,{children:`rail-tab`})}),(0,v.jsx)(n.td,{children:`a panel on the rail, optionally while a condition holds`})]}),(0,v.jsxs)(n.tr,{children:[(0,v.jsxs)(n.td,{children:[(0,v.jsx)(n.code,{children:`card`}),`, `,(0,v.jsx)(n.code,{children:`stage-pane`})]}),(0,v.jsx)(n.td,{children:`a panel opened on demand: docked in the panel, or a window over the canvas (PAE)`})]}),(0,v.jsxs)(n.tr,{children:[(0,v.jsx)(n.td,{children:(0,v.jsx)(n.code,{children:`stage-top`})}),(0,v.jsx)(n.td,{children:`a band over the canvas (the sequence band)`})]}),(0,v.jsxs)(n.tr,{children:[(0,v.jsx)(n.td,{children:(0,v.jsx)(n.code,{children:`canvas-toolbar`})}),(0,v.jsx)(n.td,{children:`a button in the toolbar's pill or its More menu, or a pane's toggle`})]}),(0,v.jsxs)(n.tr,{children:[(0,v.jsx)(n.td,{children:(0,v.jsx)(n.code,{children:`canvas-overlay`})}),(0,v.jsx)(n.td,{children:`a view in a corner of the canvas, at most two a corner and the rest behind "N more"`})]}),(0,v.jsxs)(n.tr,{children:[(0,v.jsx)(n.td,{children:(0,v.jsx)(n.code,{children:`rail-item`})}),(0,v.jsx)(n.td,{children:`an item under the rail's foot`})]}),(0,v.jsxs)(n.tr,{children:[(0,v.jsxs)(n.td,{children:[(0,v.jsx)(n.code,{children:`atom-menu`}),`, `,(0,v.jsx)(n.code,{children:`summary-menu`}),`, `,(0,v.jsx)(n.code,{children:`node-menu`})]}),(0,v.jsx)(n.td,{children:`a row in the atom menu, the selection's menu, a scene node's menu`})]}),(0,v.jsxs)(n.tr,{children:[(0,v.jsxs)(n.td,{children:[(0,v.jsx)(n.code,{children:`scene-row-part`}),`, `,(0,v.jsx)(n.code,{children:`scene-other-row`})]}),(0,v.jsx)(n.td,{children:`a part of each scene row (a badge), a row in a structure's Other group`})]}),(0,v.jsxs)(n.tr,{children:[(0,v.jsx)(n.td,{children:(0,v.jsx)(n.code,{children:`editor`})}),(0,v.jsx)(n.td,{children:`a control for a param wherever a form draws it (the inspector, the state tree)`})]}),(0,v.jsxs)(n.tr,{children:[(0,v.jsxs)(n.td,{children:[(0,v.jsx)(n.code,{children:`home-import`}),`, `,(0,v.jsx)(n.code,{children:`*-section`})]}),(0,v.jsx)(n.td,{children:`a section in Home, Selection, Settings, Export, Canvas settings, an inspector`})]})]})]})}),`
`,(0,v.jsxs)(n.p,{children:[`The plugin has places of its own, declared by the plugin part: command menu `,(0,v.jsx)(n.strong,{children:`prefixes`}),` (a character that switches the
menu to the extension's language: the command language's `,(0,v.jsx)(n.code,{children:`pymol `}),`, `,(0,v.jsx)(n.code,{children:`vmd `}),` and `,(0,v.jsx)(n.code,{children:`!`}),`), `,(0,v.jsx)(n.strong,{children:`label lines`}),` in the hover label,
load `,(0,v.jsx)(n.strong,{children:`formats`}),`, `,(0,v.jsx)(n.strong,{children:`tools`}),` (a mode that takes the canvas), and `,(0,v.jsx)(n.strong,{children:`sequence tracks`}),` for the band.`]}),`
`,(0,v.jsx)(n.p,{children:`A part that fails never takes the shell down: a condition that throws leaves its entry out, a view whose mount throws
draws nothing, each said once in the log.`}),`
`,(0,v.jsxs)(n.p,{children:[`Specs: `,(0,v.jsx)(n.code,{children:`packages/struct/viewer/_spec/README.md › Places`}),`,
`,(0,v.jsx)(n.code,{children:`packages/struct/plugin/_spec/README.md › Extensions › Places`}),`, `,(0,v.jsx)(n.code,{children:`packages/struct/viewer/_spec/README.md › Composition`}),`.
The stories: `,(0,v.jsx)(n.a,{href:`?path=/story/struct-viewer-places--every-place`,children:`Places › Every place`}),`,
`,(0,v.jsx)(n.a,{href:`?path=/story/struct-viewer-places--pane-floating`,children:`Places › Pane floating`}),`.`]}),`
`,(0,v.jsx)(n.h2,{id:`lazy-parts-and-their-stubs`,children:`Lazy parts and their stubs`}),`
`,(0,v.jsxs)(n.p,{children:[`A lazy extension is a `,(0,v.jsx)(n.strong,{children:`stub`}),` and a `,(0,v.jsx)(n.code,{children:`load()`}),`. The stub declares, as data, everything the start must offer without the
code: its commands (id, title, category, key, and optionally params and effect), formats, themes, presets, menu
prefixes, label lines, sequence tracks, session kinds. So the command menu lists its commands, a key runs one, a file of
its format is recognized, a theme it brings is in the picker, and a session that names it opens, all before a byte of
its code has loaded. `,(0,v.jsx)(n.strong,{children:`First use loads it`}),`: a run of one of its commands, a file of its format, a session naming its
kinds, a press on its placeholder. Calls while it loads share one load; the load is a task with progress; the loaded
part is checked against its stub.`]}),`
`,(0,v.jsx)(n.pre,{children:(0,v.jsx)(n.code,{className:`language-ts`,children:`export const Zenodo: LazyStructExtension = {
  id: 'zenodo',
  title: 'Zenodo',
  stub: {
    commands: [
      { id: 'zenodo.list', title: 'List a Zenodo record’s files', category: 'Zenodo', effect: 'read' },
      { id: 'zenodo.load', title: 'Load a file from Zenodo', category: 'Zenodo', effect: 'commit' },
    ],
  },
  load: () => import('./struct/plugin.js').then((m) => m.ZenodoLoaded),
};
`})}),`
`,(0,v.jsxs)(n.p,{children:[`A viewer part is lazy the same way (`,(0,v.jsx)(n.code,{children:`LazyStructViewerExtension`}),`): its places are given whole in the stub, their views
chunks (`,(0,v.jsx)(n.code,{children:`chunkView(() => import(...))`}),`), so the start carries ids, labels and conditions only. Until the part loads, a
Scene row shows as a placeholder with the part's state; a failed load keeps the stub, says why, and offers Retry. A
chunk gone after a deploy says "A newer version is available: reload".`]}),`
`,(0,v.jsxs)(n.p,{children:[`Specs: `,(0,v.jsx)(n.code,{children:`packages/struct/plugin/_spec/README.md › Extensions › Lazy`}),`,
`,(0,v.jsx)(n.code,{children:`packages/struct/viewer/_spec/README.md › Composition`}),`, `,(0,v.jsx)(n.code,{children:`packages/extensions/zenodo/_spec/README.md › Plugin part`}),`. The
stories: the lazy extensions at each state,
`,(0,v.jsx)(n.a,{href:`?path=/story/struct-viewer-extensions-assembly-symmetry--row`,children:`Assembly symmetry › Row`}),` (the stub's row, not loaded),
`,(0,v.jsx)(n.a,{href:`?path=/story/struct-viewer-extensions-assembly-symmetry--fetching`,children:`Fetching`}),`,
`,(0,v.jsx)(n.a,{href:`?path=/story/struct-viewer-extensions-assembly-symmetry--failed`,children:`Failed`}),`; and
`,(0,v.jsx)(n.a,{href:`?path=/story/struct-viewer-extensions-pae--offer`,children:`PAE › Offer`}),`.`]}),`
`,(0,v.jsx)(n.h2,{id:`changing-the-built-ins`,children:`Changing the built-ins`}),`
`,(0,v.jsx)(n.p,{children:`The same mechanisms change what is built in, without copying the default composition:`}),`
`,(0,v.jsxs)(n.ul,{children:[`
`,(0,v.jsxs)(n.li,{children:[(0,v.jsx)(n.strong,{children:`Overrides`}),` by id: `,(0,v.jsx)(n.code,{children:`overrides: { 'focus': null }`}),` leaves a feature out (and what depends on it is moved or refused,
named); `,(0,v.jsx)(n.code,{children:`'look.command.structure.apply-preset': { title: … }`}),` renames a command; a behavior's id patches its params or
switches it off.`]}),`
`,(0,v.jsxs)(n.li,{children:[(0,v.jsx)(n.strong,{children:`Behaviors`}),` at run time: `,(0,v.jsx)(n.code,{children:`plugin.behaviors.update('core.behavior.pointer-bindings', { table })`}),` changes what a
gesture does; a host may replace a behavior under its id.`]}),`
`,(0,v.jsxs)(n.li,{children:[(0,v.jsx)(n.strong,{children:`The viewer spec`}),`: the order lists and overrides move, rename or remove a tab, a card or a toolbar button.`]}),`
`]}),`
`,(0,v.jsxs)(n.p,{children:[`Specs: `,(0,v.jsx)(n.code,{children:`packages/struct/plugin/_spec/README.md › Composition › Parts`}),`,
`,(0,v.jsx)(n.code,{children:`packages/struct/plugin/_spec/README.md › Behaviors › Composed`}),`.`]}),`
`,(0,v.jsx)(n.h2,{id:`where-next`,children:`Where next`}),`
`,(0,v.jsxs)(n.ul,{children:[`
`,(0,v.jsxs)(n.li,{children:[(0,v.jsx)(n.a,{href:`?path=/docs/struct-viewer-docs-embedding--docs`,children:`Embedding`}),`: where the composed viewer goes.`]}),`
`,(0,v.jsxs)(n.li,{children:[(0,v.jsx)(n.a,{href:`?path=/docs/struct-viewer-docs-features--docs`,children:`Features`}),`: the extensions the app composes.`]}),`
`]})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=a(),s(),n(),u(),p(),h(),c()})))()}y();export{_ as default};