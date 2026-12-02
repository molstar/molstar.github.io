import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{n as s,t as c}from"./docs-style-B5CFOAPF.js";import{a as l,n as u}from"./live.stories-Dzj8lZwG.js";function d(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(r,{title:`Viewer/Docs/Embedding`}),`
`,(0,p.jsx)(`style`,{children:c}),`
`,(0,p.jsx)(t.h1,{id:`embedding`,children:`Embedding`}),`
`,(0,p.jsxs)(t.p,{children:[`A page embeds Struct* in one of three ways: `,(0,p.jsx)(t.strong,{children:`one call`}),`, `,(0,p.jsx)(t.strong,{children:`the custom element`}),`, or `,(0,p.jsx)(t.strong,{children:`the app's URL`}),`. All three read
into one contract (`,(0,p.jsx)(t.code,{children:`@molstar/struct-viewer/host`}),`), so an option or a load does the same from each, and each speaks v5's
names: a page that embedded Mol* v5 finds its options, its loading calls and its URL parameters here.`]}),`
`,(0,p.jsxs)(t.h2,{id:`one-call-createstructviewerhost`,children:[`One call: `,(0,p.jsx)(t.code,{children:`createStructViewerHost`})]}),`
`,(0,p.jsxs)(t.p,{children:[`v5's `,(0,p.jsx)(t.code,{children:`Viewer.create(elementOrId, options)`}),`. It makes the plugin (the default spec, or `,(0,p.jsx)(t.code,{children:`pluginSpec`}),`), the viewer (the
default viewer spec, or `,(0,p.jsx)(t.code,{children:`viewerSpec`}),`) and the canvas in the element, applies the options, then runs the loads in order
as the host's:`]}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-ts`,children:`import { createStructViewerHost } from '@molstar/struct-viewer/host';

const host = await createStructViewerHost('viewer', {
  options: { embedded: true, theme: 'dark', pixelScale: 1, illumination: true },
  loads: [{ kind: 'entry', source: 'pdb', ids: ['1cbs'] }],
});
await host.loaded; // the loads' results, in order

host.plugin.api.focus.set({ target: 'ligand' }); // the plugin's API, as any host's
await host.load({ kind: 'url', url: 'https://example.org/model.bcif', format: 'mmcif', binary: true });
await host.dispose();
`})}),`
`,(0,p.jsxs)(t.p,{children:[`It returns `,(0,p.jsx)(t.code,{children:`{ plugin, viewer, options, loaded, load, loadAs, dispose }`}),`. `,(0,p.jsx)(t.code,{children:`load`}),` runs as the host (`,(0,p.jsx)(t.code,{children:`host`}),`);
`,(0,p.jsx)(t.code,{children:`loadAs('url', …)`}),` runs as what the page's markup or a link names, so the read policy judges it as a URL parameter. A
creation that fails disposes what it made before it rejects.`]}),`
`,(0,p.jsxs)(t.p,{children:[`The app composes the same call over its own composition, with its extensions: `,(0,p.jsx)(t.code,{children:`createViewer(element, init)`}),` in
`,(0,p.jsx)(t.code,{children:`apps/struct-viewer`}),`.`]}),`
`,(0,p.jsxs)(t.p,{children:[`Here it is with `,(0,p.jsx)(t.code,{children:`embedded: true`}),` (the rail starts hidden; the star in the corner brings it back) and 1CBS as one of its
loads:`]}),`
`,(0,p.jsx)(n,{of:u}),`
`,(0,p.jsxs)(t.p,{children:[`The same option on the viewer story: `,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-viewer--embedded`,children:`Viewer › Embedded`}),`.`]}),`
`,(0,p.jsx)(t.h3,{id:`options`,children:`Options`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`StructHostOptions`}),` are v5's `,(0,p.jsx)(t.code,{children:`ViewerOptions`}),`, by what they do here:`]}),`
`,(0,p.jsx)(`div`,{className:`docs-scroll`,children:(0,p.jsxs)(t.table,{children:[(0,p.jsx)(t.thead,{children:(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.th,{children:`Group`}),(0,p.jsx)(t.th,{children:`Options`})]})}),(0,p.jsxs)(t.tbody,{children:[(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:`layout`}),(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`embedded`}),`, `,(0,p.jsx)(t.code,{children:`panel`}),` (`,(0,p.jsx)(t.code,{children:`hidden`}),`, `,(0,p.jsx)(t.code,{children:`collapsed`}),`), `,(0,p.jsx)(t.code,{children:`controls`}),`, `,(0,p.jsx)(t.code,{children:`expanded`}),`, `,(0,p.jsx)(t.code,{children:`theme`}),`, `,(0,p.jsx)(t.code,{children:`splash`})]})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:`data`}),(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`pdbProvider`}),`, `,(0,p.jsx)(t.code,{children:`emdbProvider`}),`, `,(0,p.jsx)(t.code,{children:`volumeStreamingServer`}),`, `,(0,p.jsx)(t.code,{children:`stateServer`})]})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:`device (for this visit)`}),(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`pixelScale`}),`, `,(0,p.jsx)(t.code,{children:`pickScale`}),`, `,(0,p.jsx)(t.code,{children:`transparency`}),`, `,(0,p.jsx)(t.code,{children:`resolutionMode`}),`, `,(0,p.jsx)(t.code,{children:`graphicsBackend`}),`, `,(0,p.jsx)(t.code,{children:`powerPreference`})]})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:`canvas`}),(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`allowMajorPerformanceCaveat`}),`, `,(0,p.jsx)(t.code,{children:`illumination`}),`, `,(0,p.jsx)(t.code,{children:`backgroundColor`})]})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:`diagnostics`}),(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`debug`}),`, `,(0,p.jsx)(t.code,{children:`timing`})]})]})]})]})}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.strong,{children:`Host settings are overrides, never preferences.`}),` The device options are the host's values for this run: they win over
what the person kept, the person's own change in the run wins over them, and they are never written into the person's
preferences. A host that wants the plugin's configuration itself passes a `,(0,p.jsx)(t.code,{children:`pluginSpec`}),` with `,(0,p.jsx)(t.code,{children:`config`}),` (a patch over the
defaults), and a host that wants a different UI passes a `,(0,p.jsx)(t.code,{children:`viewerSpec`}),`.`]}),`
`,(0,p.jsx)(t.h3,{id:`loads`,children:`Loads`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`StructHostLoad`}),` is v5's loading calls as data, each one a command run in order (a failure is the status line's, and the
next load still runs):`]}),`
`,(0,p.jsx)(`div`,{className:`docs-scroll`,children:(0,p.jsxs)(t.table,{children:[(0,p.jsx)(t.thead,{children:(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.th,{children:`Load`}),(0,p.jsx)(t.th,{children:`v5`}),(0,p.jsx)(t.th,{children:`Runs`})]})}),(0,p.jsxs)(t.tbody,{children:[(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`{ kind: 'entry', source, ids }`})}),(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`loadPdb`}),`, `,(0,p.jsx)(t.code,{children:`loadPdbIhm`}),`, `,(0,p.jsx)(t.code,{children:`loadAlphaFoldDb`}),`, `,(0,p.jsx)(t.code,{children:`loadModelArchive`})]}),(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`data.load-entry`})})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`{ kind: 'url', url, format? }`})}),(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`loadStructureFromUrl`})}),(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`data.load-url`})})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`{ kind: 'snapshot', url }`})}),(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`loadSnapshotFromUrl`})}),(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`session.open`})})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`{ kind: 'snapshot-id', id }`})}),(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`setRemoteSnapshot`})}),(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`session.open`}),` (state server)`]})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`{ kind: 'mvs', url }`}),`, `,(0,p.jsx)(t.code,{children:`mvs-data`})]}),(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`loadMvsFromUrl`}),`, `,(0,p.jsx)(t.code,{children:`loadMvsData`})]}),(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`data.load-mvs`})})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`{ kind: 'emdb', id }`})}),(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`loadEmdb`})}),(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`data.load-volume`})})]})]})]})}),`
`,(0,p.jsxs)(t.p,{children:[`v5's other calls are the plugin's API as it is: `,(0,p.jsx)(t.code,{children:`loadStructureFromData`}),` and `,(0,p.jsx)(t.code,{children:`loadFiles`}),` are `,(0,p.jsx)(t.code,{children:`plugin.api.data.loadData`}),`
and `,(0,p.jsx)(t.code,{children:`loadFiles`}),`; `,(0,p.jsx)(t.code,{children:`structureInteractivity`}),` is `,(0,p.jsx)(t.code,{children:`selection.set`}),`, `,(0,p.jsx)(t.code,{children:`highlight.*`}),` and `,(0,p.jsx)(t.code,{children:`focus.set`}),`; `,(0,p.jsx)(t.code,{children:`subscribe`}),` is
`,(0,p.jsx)(t.code,{children:`plugin.events`}),` and the models; `,(0,p.jsx)(t.code,{children:`handleResize`}),` is not needed (the canvas follows its element).`]}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Hosts › Embedding`}),`.`]}),`
`,(0,p.jsxs)(t.h2,{id:`the-custom-element-struct-viewer`,children:[`The custom element: `,(0,p.jsx)(t.code,{children:`<struct-viewer>`})]}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-html`,children:`<script type="module">
  import { defineStructViewerElement } from '@molstar/struct-viewer/element';
  defineStructViewerElement();
<\/script>
<struct-viewer pdb="1cbs" theme="dark" hide-controls style="height: 480px"></struct-viewer>
`})}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`The attributes are the URL parameters`}),`, by the same names and the same reader. Loads named by attributes run as
origin `,(0,p.jsx)(t.code,{children:`url`}),`, the way a link's parameters do. Changing a load's attribute (`,(0,p.jsx)(t.code,{children:`pdb`}),`, `,(0,p.jsx)(t.code,{children:`afdb`}),`, `,(0,p.jsx)(t.code,{children:`url`}),`, …) loads what is new;
`,(0,p.jsx)(t.code,{children:`theme`}),`, `,(0,p.jsx)(t.code,{children:`hide-controls`}),` and `,(0,p.jsx)(t.code,{children:`collapse-left-panel`}),` follow their changes; the rest are read when the viewer is made.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`No shadow root`}),`: the viewer mounts straight into the element. Its default look (a block, 320 px high) is written so
that it never outranks the page: any rule the page writes for `,(0,p.jsx)(t.code,{children:`struct-viewer`}),` takes over.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:(0,p.jsx)(t.code,{children:`spec`})}),` (a property: `,(0,p.jsx)(t.code,{children:`{ plugin?, viewer? }`}),`) changes the composition and makes the viewer again; `,(0,p.jsx)(t.strong,{children:(0,p.jsx)(t.code,{children:`viewer`})}),` is
the host while made; `,(0,p.jsx)(t.strong,{children:(0,p.jsx)(t.code,{children:`ready`})}),` is a promise and an event, `,(0,p.jsx)(t.strong,{children:(0,p.jsx)(t.code,{children:`error`})}),` an event.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Moved`}),` within the page it keeps its viewer; `,(0,p.jsx)(t.strong,{children:`removed`}),`, it disposes it a microtask later.`]}),`
`]}),`
`,(0,p.jsxs)(t.p,{children:[`The app defines it over its own composition (`,(0,p.jsx)(t.code,{children:`defineElement()`}),`); its `,(0,p.jsx)(t.code,{children:`embedded.html`}),` puts two viewers and an element on
one page.`]}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Hosts › The custom element`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`the-apps-url`,children:`The app's URL`}),`
`,(0,p.jsxs)(t.p,{children:[`The app reads v5's viewer URL parameters by name, so a v5 link opens in Struct*. The loads run after the viewer is up,
in v5's order (the snapshot, a structure URL, MolViewSpec, the database ids, any URL), as origin `,(0,p.jsx)(t.code,{children:`url`}),`. A name the
reader does not know, or a value it cannot read, is one warning in the log, never dropped silently.`]}),`
`,(0,p.jsx)(`div`,{className:`docs-scroll`,children:(0,p.jsxs)(t.table,{children:[(0,p.jsx)(t.thead,{children:(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.th,{children:`Parameter`}),(0,p.jsx)(t.th,{children:`Does`})]})}),(0,p.jsxs)(t.tbody,{children:[(0,p.jsxs)(t.tr,{children:[(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`pdb`}),`, `,(0,p.jsx)(t.code,{children:`pdb-ihm`}),`, `,(0,p.jsx)(t.code,{children:`afdb`}),`, `,(0,p.jsx)(t.code,{children:`model-archive`})]}),(0,p.jsx)(t.td,{children:`load entries by id (comma or space separated)`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`structure-url`}),`, `,(0,p.jsx)(t.code,{children:`url`}),` (`,(0,p.jsx)(t.code,{children:`-format`}),`, `,(0,p.jsx)(t.code,{children:`-is-binary`}),`)`]}),(0,p.jsxs)(t.td,{children:[`load a URL (`,(0,p.jsx)(t.code,{children:`url`}),` detects the format)`]})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`snapshot-url`}),`, `,(0,p.jsx)(t.code,{children:`snapshot-id`})]}),(0,p.jsx)(t.td,{children:`open a session`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`mvs-url`}),`, `,(0,p.jsx)(t.code,{children:`mvs-data`})]}),(0,p.jsx)(t.td,{children:`open a MolViewSpec file`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`emdb`})}),(0,p.jsx)(t.td,{children:`a density map`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`hide-controls`}),`, `,(0,p.jsx)(t.code,{children:`collapse-left-panel`}),`, `,(0,p.jsx)(t.code,{children:`embedded`})]}),(0,p.jsx)(t.td,{children:`the layout`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`pixel-scale`}),`, `,(0,p.jsx)(t.code,{children:`transparency`}),`, `,(0,p.jsx)(t.code,{children:`graphics-backend`})]}),(0,p.jsx)(t.td,{children:`the device, for this visit`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsxs)(t.td,{children:[(0,p.jsx)(t.code,{children:`theme`}),`, `,(0,p.jsx)(t.code,{children:`illumination`}),`, `,(0,p.jsx)(t.code,{children:`debug-mode`})]}),(0,p.jsx)(t.td,{children:`the UI theme for this visit, the look, the log's debug lines`})]})]})]})}),`
`,(0,p.jsx)(t.p,{children:`The full table, with each parameter's v5 name and what it runs, is the spec's.`}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Hosts › Parameters`}),`,
`,(0,p.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › The app`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`sizing-several-viewers-and-disposal`,children:`Sizing, several viewers, and disposal`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Sized by its element.`}),` The viewer fills the element it is given, and the canvas follows its container. Give the
element a size and the viewer takes it; it never resizes anything outside it.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Several on a page.`}),` Each has its own plugin, viewer, keys (only the focused viewer reacts) and history. An
embedding keeps nothing by default: no layout or preference is written unless the host gives a persist key, one per
viewer.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Disposal`}),` (`,(0,p.jsx)(t.code,{children:`dispose()`}),`, twice is once) removes the viewer's listeners on the window and the document, its root, its
canvas and loop, then disposes the plugin: runs are refused after it. Disposing one viewer leaves the others working.`]}),`
`]}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Hosts › Embedding`}),`,
`,(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › Persistence › Stores`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`your-own-ui`,children:`Your own UI`}),`
`,(0,p.jsxs)(t.p,{children:[`A host may skip the viewer: make the plugin with `,(0,p.jsx)(t.code,{children:`createStructPlugin`}),`, attach a canvas (`,(0,p.jsx)(t.code,{children:`plugin.attachCanvas`}),`), and draw
its own UI over `,(0,p.jsx)(t.code,{children:`plugin.models`}),` and `,(0,p.jsx)(t.code,{children:`plugin.commands`}),`; the command menu's model is the plugin's (`,(0,p.jsx)(t.code,{children:`createStructMenu`}),`,
`,(0,p.jsx)(t.code,{children:`@molstar/struct-plugin/commands/menu`}),`), for any UI to draw. Or keep the viewer and change its composition: the order
lists, the overrides and the places (`,(0,p.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-extending--docs`,children:`Extending`}),`).`]}),`
`,(0,p.jsxs)(t.p,{children:[`Specs: `,(0,p.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Composition`}),`.`]})]})}function f(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=i(),o(),t(),l(),s()})))()}m();export{f as default};