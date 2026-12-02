import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{n as s,t as c}from"./docs-style-B5CFOAPF.js";var l;function u(){return(u=e((()=>{l=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the plugin-context design's code mocks: a plugin in Node, then with a canvas; an extension that needs the engine.
// Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import {
  createStructPlugin,
  MinimalStructPluginSpec,
  type StructCommand,
  type StructExtension,
} from '@molstar/struct-plugin';
import { DefaultStructPluginSpec } from '@molstar/struct-plugin/default';
import { domCanvasHost } from '../api/index.js';

type PluginRegistryEntry = NonNullable<NonNullable<StructExtension['engine']>['registry']>[number];

declare const canvasElement: HTMLElement;
declare const MyTransform: PluginRegistryEntry;
declare const MyProperty: PluginRegistryEntry;
declare const MyMvsExtension: PluginRegistryEntry;

export async function examplePluginInNode() {
  // A full plugin in Node: no canvas, everything through commands; the defaults are Node-safe.
  const plugin = await createStructPlugin(DefaultStructPluginSpec());
  await plugin.commands.run('data.load-entry', { ids: ['1cbs'], source: 'pdb' });
  await plugin.settle();
  plugin.models.scene.roots.value.filter((n) => n.kind === 'structure').length; // 1

  // \`run\` is typed by the command table: a missing required arg is a compile error, the result the command's own.
  // @ts-expect-error \`data.load-entry\` needs its args.
  await plugin.commands.run('data.load-entry');
  const loaded = await plugin.commands.run('data.load-entry', { ids: ['1ema'] });
  if (loaded.ok) loaded.value?.structures; // a \`LoadResult\`, not \`unknown\`
  if (loaded.ok && loaded.result.changed === false) console.log('already loaded: no step');

  // Several runs as one undo step: the group's own \`run\` passes its lane with its signal and origin; one fails, all
  // are undone.
  const both = await plugin.commands.group(
    'Load and color',
    async ({ run }) => {
      await run('data.load-entry', { ids: ['4hhb'] });
      return run('representation.color', { target: 'ligand', color: 'orange' });
    },
    undefined,
    { origin: 'host' },
  );
  if (!both.ok) console.error(both.code, both.message); // the failing run's outcome; the checkpoint restored

  // The same through the typed API.
  await plugin.api.data.loadEntry({ ids: ['1cbs'] });
  await plugin.api.selection.set({ target: 'ligand' });

  // Read state as values; subscribe through reactive states (a state replays its current value first).
  const stop = plugin.models.selection.summary.subscribe((s) => console.log(s.label));

  // Attach a canvas (browser; \`domCanvasHost\` is @molstar/struct-viewer's), or an offscreen renderer (Node, for images;
  // \`headlessCanvasHost\`, imported from \`@molstar/struct-plugin/engine/canvas-host\`, not the root entry):
  // a view, 'main'. Before the first load until the engine's attach-after-load lands (Lifetime).
  const view = await plugin.attachCanvas(domCanvasHost(canvasElement));
  await plugin.commands.run('camera.reset', { view: view.id }); // \`view\` optional: the only one in v6
  const png = await view.image({ size: { width: 1920, height: 1080 } });

  // A minimal plugin: loads mmCIF, draws two presets, nothing else.
  const tiny = await createStructPlugin(MinimalStructPluginSpec());

  stop.unsubscribe();
  await plugin.dispose(); // in-flight work stops, then each feature's disposal is awaited
  return { png, tiny };
}

// An extension that needs the engine: registers a transformer and a custom property; its user actions are commands.
export const MyExtension: StructExtension = {
  id: 'my-ext',
  title: 'My extension',
  engine: { registry: [MyTransform, MyProperty] }, // registered and unregistered by the plugin
  engineHook: ({ registrar }) => {
    // only for what has no declarative form
    registrar.registryEntry(MyMvsExtension);
  },
  commands: (_ctx) =>
    [
      /* StructCommand[] */
    ] satisfies StructCommand[],
};
`})))()}var d;function f(){return(f=e((()=>{d=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the composition design's code: two specs, ports shared by two plugins, a test's composition, a custom UI over the
// headless plugin, the default viewer with one part replaced, the app as the composition root, and behaviors (a host's
// added, one replaced by id, one switched off at run time). Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import { DefaultAssetManager } from '@molstar/core/util/assets';
import type { ReadonlyState } from '@molstar/core/reactive';
import { ParamDefinition as PD } from '@molstar/core/util/param-definition';
import { domView } from '@molstar/ui/dom';
import {
  Core,
  createStructPlugin,
  DefaultStructPluginConfig,
  type LazyStructExtension,
  lazy,
  MinimalStructPluginSpec,
  type StructCommand,
  type StructExtension,
  type StructFeature,
  type StructPluginConfigPatch,
  type StructPluginSpec,
  Security,
  Settings,
  Session,
  type AssetManagerProvider,
  type BehaviorParams,
  type Bindings,
  type StructBehavior,
  Camera,
  Component,
  Data,
  type Ref,
  Look,
  Representation,
  Scene,
  Structure,
  MmcifFormat,
  CartoonRepr,
  BallAndStickRepr,
  PolymerCartoonPreset,
  AtomicDetailPreset,
} from '@molstar/struct-plugin';
import { DefaultStructPluginSpec } from '@molstar/struct-plugin/default';
import { fixtureAssets } from '@molstar/struct-plugin/testing';
import {
  browserStorage,
  createStructViewer,
  DefaultStructViewerExtensions,
  DefaultStructViewerSpec,
  domCanvasHost,
  domPorts,
} from '../api/index.js';

declare const myCanvasElement: HTMLElement;
declare const el: HTMLElement;
declare function NotesView(): HTMLElement;

export async function exampleTwoSpecs() {
  // @molstar/struct-plugin (headless)
  const plugin = await createStructPlugin(DefaultStructPluginSpec(), {});
  // @molstar/struct-viewer (the default UI)
  const viewer = await createStructViewer(plugin, el, DefaultStructViewerSpec());
  return viewer;
}

export async function examplePorts() {
  // Two viewers on one page sharing one byte cache; the host owns the manager.
  const assets = new DefaultAssetManager();
  const shared: AssetManagerProvider = () => ({ manager: assets, disposeWithPlugin: false });
  const a = await createStructPlugin(DefaultStructPluginSpec(), { assets: shared, persistKey: 'left' });
  const b = await createStructPlugin(DefaultStructPluginSpec(), { assets: shared, persistKey: 'right' });

  // A test: fixtures only, headless.
  const plugin = await createStructPlugin(MinimalStructPluginSpec(), { assets: fixtureAssets('1cbs.bcif') });
  return { a, b, plugin };
}

// Loads mmCIF and BinaryCIF (one format entry), two presets, no extension, no sequence view, no snapshots, no
// measurements.
export function MyMinimalSpec(): StructPluginSpec {
  return {
    features: [
      Core, // the target reader with MolScript
      Security, // the read policy: always, right after Core
      Settings, // the settings model: always
      Session, // save, open, clear: the minimal plugin saves a session
      Data.with({ formats: [MmcifFormat] }),
      Scene,
      Structure,
      Look.with({ presets: [PolymerCartoonPreset, AtomicDetailPreset] }),
      Component,
      Representation.with({ types: [CartoonRepr, BallAndStickRepr] }),
      Camera,
    ],
  };
}

export async function exampleCustomUi() {
  const plugin = await createStructPlugin(MinimalStructPluginSpec(), domPorts());
  await plugin.attachCanvas(domCanvasHost(myCanvasElement)); // a StructView ('main'), before the first load

  // The host's own list of structures with eyes, no @molstar/struct-viewer.
  const list = document.getElementById('structures');
  plugin.models.scene.roots.subscribe((roots) => {
    const structures = roots.filter((n) => n.kind === 'structure');
    list?.replaceChildren(
      ...structures.map((s) => {
        const row = document.createElement('label');
        const eye = Object.assign(document.createElement('input'), { type: 'checkbox', checked: s.visible });
        eye.onchange = () => plugin.commands.run('scene.set-visibility', { node: s.id, visible: eye.checked });
        row.append(eye, s.label);
        return row;
      }),
    );
  });
  await plugin.api.data.loadEntry({ source: 'pdb', ids: ['1cbs'] });

  // Or keep the default viewer: two parts removed, a host tab added to the one list and shown after Scene.
  const defaults = DefaultStructViewerSpec();
  await createStructViewer(plugin, el, {
    ...defaults,
    overrides: { 'core.tab.snapshots': null, 'core.toolbar.xr': null },
    places: [
      ...defaults.places,
      { place: 'rail-tab', id: 'host.tab.notes', label: 'Notes', icon: 'pencil', view: domView(NotesView) },
    ],
    tabs: ['core.tab.home', 'core.tab.scene', 'host.tab.notes', '...'], // which show, in what order; '...' the rest
  });
}

// --- apps/struct-viewer/src/index.ts (the spec, options and viewer spec come from compose.ts, tested headless) ---

declare function readUrlOptions(search: string): {
  config: StructPluginConfigPatch;
  ui: { embedded: boolean; restore: boolean };
};
declare function runUrlLoads(plugin: Awaited<ReturnType<typeof createStructPlugin>>, search: string): Promise<boolean>;
declare const AnvilStructExtension: StructExtension;
declare const AssemblySymmetryStructExtension: StructExtension;
declare const InteractionsStructExtension: StructExtension;
declare const WwpdbStructExtension: StructExtension;
declare const PdbeStructExtension: StructExtension;
declare const RcsbStructExtension: StructExtension;
declare const BondOrdersStructExtension: StructExtension;
declare const GeoExportStructExtension: StructExtension;
declare const ModelExportStructExtension: StructExtension;
declare const ZenodoStructExtension: StructExtension;
declare const SbNcbrStructExtension: StructExtension;
declare const G3dStructExtension: StructExtension;
declare const CommandLanguageStructExtensionStub: LazyStructExtension;
declare const ModelArchiveStructExtensionStub: LazyStructExtension;
declare const VolsegStructExtensionStub: LazyStructExtension;
declare const KinemageStructExtensionStub: LazyStructExtension;
declare const VideoExportStructExtensionStub: LazyStructExtension;

export async function exampleApp() {
  const urlOptions = readUrlOptions(location.search); // F-URL-2, F-URL-3: invalid values ignored, logged once
  const plugin = await createStructPlugin(
    {
      ...DefaultStructPluginSpec(),
      extensions: [
        AnvilStructExtension,
        AssemblySymmetryStructExtension,
        InteractionsStructExtension,
        WwpdbStructExtension,
        PdbeStructExtension,
        RcsbStructExtension,
        BondOrdersStructExtension,
        GeoExportStructExtension,
        ModelExportStructExtension,
        ZenodoStructExtension,
        SbNcbrStructExtension,
        G3dStructExtension,
        // the five lazy ones (large bundles; the extensions design), measured in the extension host's slice:
        lazy(CommandLanguageStructExtensionStub),
        lazy(ModelArchiveStructExtensionStub),
        lazy(VolsegStructExtensionStub),
        lazy(KinemageStructExtensionStub),
        lazy(VideoExportStructExtensionStub),
      ],
      config: { ...DefaultStructPluginConfig(), ...urlOptions.config },
    },
    {
      ...domPorts(), // the DOM clock, download, canvas host and key scoping
      storage: browserStorage(), // the app keeps settings, keymap, layout; the library does not
      persistKey: 'struct-viewer',
    },
  );
  const app = document.getElementById('app');
  if (!app) return;
  const viewer = await createStructViewer(plugin, app, {
    ...DefaultStructViewerSpec(),
    extensions: DefaultStructViewerExtensions(), // the viewer parts of the same extensions, lazy
    layout: { mode: urlOptions.ui.embedded ? 'embedded' : 'auto' },
  });
  const loadedFromUrl = await runUrlLoads(plugin, location.search); // F-URL-1: after ready, in a fixed order, origin 'url'
  if (!loadedFromUrl && urlOptions.ui.restore) await plugin.commands.run('session.restore-light');
  (window as unknown as { molstar: object }).molstar = { plugin, viewer };
}

// --- Extending the typed surfaces per area ---------------------------------------------------------------------------
// \`StructCommandTable\` and \`StructModels\` are extended where each area defines its part, with \`declare module\`, so a
// package adds its rows without a central list.

declare module '@molstar/struct-plugin' {
  interface StructCommandTable {
    'volume.example-slice': { args: { structure: Ref; axis: 'x' | 'y' | 'z' }; result: void };
  }
}
declare module '@molstar/struct-plugin' {
  interface StructModels {
    readonly exampleSlices: ReadonlyState<readonly Ref[]>;
  }
}

// --- Behaviors: a host adding one, replacing one by id, switching one off at run time ------------------------------

declare module '@molstar/struct-plugin' {
  interface StructBehaviorTable {
    'host.behavior.focus-on-load': { target: string };
  }
}

/** A host's behavior: after a load, focus a target (the ligand by default). Its effect is a command. */
export const FocusOnLoad: StructBehavior<{ target: string }> = {
  id: 'host.behavior.focus-on-load',
  label: 'Focus the ligand after a load',
  params: { target: PD.Text('ligand') },
  triggers: [{ event: 'loaded' }],
  register(ctx, params) {
    let target = params.target;
    ctx.event('loaded', (e) => {
      if (e.made.length) void ctx.run('focus.set', { target });
    });
    return {
      update: (p) => {
        target = p.target;
      },
      unregister: () => {},
    };
  },
};

/** The click bindings replaced by id: a canvas click inspects, nothing else (same id, same params' type). */
export const InspectOnClick: StructBehavior<BehaviorParams<'core.behavior.pointer-bindings'>> = {
  id: 'core.behavior.pointer-bindings',
  label: 'A click inspects',
  params: { table: PD.Value<Bindings>({}) },
  triggers: [{ gesture: 'canvas.click' }],
  explain: () => [{ trigger: 'canvas.click', label: 'Inspect' }], // what Help lists for a click
  register(ctx) {
    ctx.gesture('canvas.click', (g) => {
      if (g.gesture !== 'click' || !g.target) return undefined;
      void ctx.run('my-ext.inspect', { target: g.target });
      return 'my-ext.inspect';
    });
    return { update: () => {}, unregister: () => {} };
  },
};

export async function exampleBehaviors() {
  const plugin = await createStructPlugin({
    ...DefaultStructPluginSpec(),
    overrides: {
      'camera.behavior.frame-on-load': { params: { when: 'every-load' } }, // merged into its defaults
      'focus.behavior.on-switch': null, // removed: never registered, not listed
      'core.behavior.pointer-bindings': InspectOnClick, // replaced in its place
      // @ts-expect-error an unknown id does not compile: overrides are typed by the ids the composition can have.
      'camera.behavior.frame-on-laod': null,
    },
  });

  // A host adds one at run time (owner \`host\`, listed in Settings › Behaviors), then tunes it.
  await plugin.behaviors.register(FocusOnLoad);
  await plugin.behaviors.update('host.behavior.focus-on-load', { target: 'resn HEM' });

  // Switched off at run time: still listed, its params kept; the person's choice is kept as a preference.
  if (plugin.behaviors.enabled('camera.behavior.frame-on-load'))
    await plugin.behaviors.setEnabled('camera.behavior.frame-on-load', false);

  // A key remap is an update of the keys behavior's table, merged by entry (origin \`host\`: held for the run only).
  // A person's remap from Help is the same update with origin \`person\`, kept as a preference.
  await plugin.behaviors.update('core.behavior.keys', { table: { 'camera.reset': 'home' } });

  // @ts-expect-error a behavior's params are typed: \`when\` is 'first-load' or 'every-load'.
  await plugin.behaviors.update('camera.behavior.frame-on-load', { when: 'never' });

  // What failed, as a host's own list reads it.
  return plugin.models.behaviors.subscribe((list) => console.log(list.filter((b) => b.state === 'failed')));
}

// The look feature narrowed: no engine presets wrapped (the pure catalog only), one preset of the host's beside it.
export function MyLookSpec(): StructPluginSpec {
  const minimal = MinimalStructPluginSpec();
  return {
    ...minimal,
    features: minimal.features.map((f) =>
      'id' in f && f.id === 'look' ? Look.with({ wrapped: false, presets: [PolymerCartoonPreset] }) : f,
    ),
  };
}

declare const rederive: (signal: AbortSignal) => Promise<void>;
declare const openAsItsFile: StructCommand;

// A built-in feature's context: work inside every lane run, and a read judged in a narrower scope.
export const Derived: StructFeature = {
  id: 'derived',
  title: 'Derived cells',
  commands: (ctx) => {
    // The commands the plugin runs; a \`group\` composes others in one history step.
    void ctx.commands.group('Both', async (scope) => scope.run('look.reset'));
    return [openAsItsFile];
  },
  init: (ctx) => {
    // Kept derived in the same transaction and step as the run that moved what it follows; undone with it.
    const off = ctx.runs.finish(rederive);
    // A read judged as the file's, never wider than the run's: an open reads as its file.
    void ctx.runs.narrow({ origin: 'file' }, async () => undefined);
    return off;
  },
};

export function compileProbes() {
  // @ts-expect-error \`wrapped\` is a boolean: the engine's presets are on or off.
  Look.with({ wrapped: 'no' });
  // @ts-expect-error a step's \`label\` is text: "Preset: <title>".
  const wrongLabel: ReturnType<StructCommand['run']> = Promise.resolve({ label: 3 });
  // @ts-expect-error \`replacesData\` is a flag, not a reason.
  const wrongFlag: Pick<StructCommand, 'replacesData'> = { replacesData: 'a step' };
  return { wrongLabel, wrongFlag };
}
`})))()}var p;function m(){return(m=e((()=>{p=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the events design's code mocks: a host's tooltip and panel, bindings replaced then listened to, an audit log,
// another view synced through states. Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import { filter } from '@molstar/core/reactive';
import { createStructPlugin, type StructPlugin, type Target } from '@molstar/struct-plugin';
import { DefaultStructPluginSpec } from '@molstar/struct-plugin/default';

declare const myTooltip: { show(text: string, at?: readonly [number, number]): void };
declare const myPanel: { open(target: Target): void };
declare const audit: { write(entry: { id: string; ok: boolean; ms: number }): void };
declare const otherView: { select(target: Target): void };

export async function exampleEvents(plugin: StructPlugin) {
  // A host's tooltip on hover, from any surface.
  const unlisten = plugin.on('hover', (e) => myTooltip.show(e.label, e.page), { surface: 'canvas' });

  // A host's own panel on click, keeping the default selection behavior.
  plugin.events.click
    .pipe(filter((e) => e.surface === 'canvas' && !!e.target))
    .subscribe((e) => e.target && myPanel.open(e.target));

  // Replacing what a click does: the bindings behavior's table patched in the spec, then listen.
  const plugin2 = await createStructPlugin({
    ...DefaultStructPluginSpec(),
    overrides: {
      'core.behavior.pointer-bindings': {
        params: {
          table: { 'canvas.click@interact': null, 'canvas.click@select': null, 'canvas.dblclick': 'focus.set' },
        },
      },
    },
  });
  plugin2.on('click', (e) => e.target && plugin2.commands.run('my-ext.inspect', { target: e.target }));

  // Logging every command and load, headless.
  plugin.events.command.subscribe((r) => audit.write({ id: r.id, ok: r.result.ok, ms: r.durationMs }));
  plugin.events.loaded.subscribe((l) =>
    console.log(
      'loaded',
      l.made.map((m) => m.kind),
    ),
  );

  // Syncing another view: states, not events.
  plugin.models.selection.byStructure.subscribe(() => otherView.select(plugin.models.selection.asTarget()));

  return unlisten;
}
`})))()}var h;function g(){return(g=e((()=>{h=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the selection design's code mocks: text and data as one target, a named selection, an event's target passed back,
// Loci from the \`loci\` entry. Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import { type StructPlugin, type StructPluginSpec, type Target, MinimalStructPluginSpec } from '@molstar/struct-plugin';
import { QueryLanguages } from '@molstar/struct-plugin/default';
import { toLoci } from '@molstar/struct-plugin/loci';

export async function exampleSelection(plugin: StructPlugin) {
  // Text and data are the same target.
  const t1 = plugin.targets.read('A:12-40'); // { select: { address: 'A:12-40' } }
  const t2: Target = { select: { query: 'resn REA', language: 'pymol' } };
  const r = plugin.targets.resolve(t2); // per structure: bundle, counts

  // The selection as a target, kept as a named selection.
  await plugin.commands.run('selection.set', { target: { select: { keyword: 'ligand' } } });
  await plugin.commands.run('selection.save-named', { name: 'Ligands' });

  // A host passes an event's target straight back.
  plugin.on('click', (e) => e.target && plugin.commands.run('focus.set', { target: e.target, frame: true }));

  // Loci for a host that speaks @molstar/model: one per structure the target selects atoms in.
  const loci = toLoci(plugin, plugin.targets.resolve(t1));
  return { r, loci };
}

export async function exampleSelectionGestures(plugin: StructPlugin) {
  // A gesture's pick at the person's level; a command names its own (add, remove, toggle and extend take one).
  const toggled = await plugin.commands.run('selection.toggle', { target: 'A:12', granularity: 'chain' });
  if (toggled.ok) console.log(toggled.value?.count, toggled.value?.target); // \`{ count, target }\`: what the pick was

  // @ts-expect-error a granularity is one of the levels: there is no 'atom' (it is 'element').
  await plugin.commands.run('selection.add', { target: 'A:12', granularity: 'atom' });
  // @ts-expect-error \`selection.invert\` answers its count, not the target.
  (await plugin.commands.run('selection.invert')).value?.target;

  // A host lists what its plugin reads: the composed keywords and languages, read-only.
  const words = plugin.targets.keywords.map((k) => k.name);
  const languages = plugin.targets.languages.map((l) => l.id); // MolScript; PyMOL, VMD, Jmol with \`QueryLanguages\`
  // @ts-expect-error the composition's lists are read-only: a keyword comes from a feature's \`targets.keywords\`.
  plugin.targets.keywords = [];

  // A measurement the engine could not make is a coded failure, not a throw.
  const m = await plugin.commands.run('measurement.add-distance', {});
  if (!m.ok && m.detail?.code === 'struct.measurement.failed') console.log('no distance:', m.message);
  return { words, languages };
}

// A minimal plugin reads MolScript only; the transpilers are the \`QueryLanguages\` feature.
export function withTranspilers(): StructPluginSpec {
  const minimal = MinimalStructPluginSpec();
  // @ts-expect-error a feature is not narrowed by options: \`QueryLanguages\` has no \`with\`.
  QueryLanguages.with({ languages: ['pymol'] });
  return { ...minimal, features: [...minimal.features, QueryLanguages] };
}
`})))()}var _;function v(){return(v=e((()=>{_=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the scene-model design's code mocks: a host's structure list over the scene model, a component from a query, an
// assembly switch, an extension's scene kind, a property on demand. Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import { type StructPlugin, type SceneKind } from '@molstar/struct-plugin';

declare function render(rows: readonly { id: string; label: string; visible: boolean }[]): void;

export async function exampleSceneModel(plugin: StructPlugin) {
  // A host's own structure list over the headless scene model.
  plugin.models.scene.roots.subscribe((roots) =>
    render(roots.filter((n) => n.kind === 'structure').map((s) => ({ id: s.id, label: s.label, visible: s.visible }))),
  );
  await plugin.commands.run('scene.set-visibility', { node: '1cbs-structure', visible: false });

  // A component from a query; the same again changes nothing.
  const r = await plugin.commands.run('component.add', { target: 'resn REA', label: 'Retinoic acid' });
  // Switch to an assembly: components re-resolve, looks stay; one undo step.
  await plugin.commands.run('structure.set-assembly', { structure: '1cbs-structure', assembly: '1' });

  // A property, on demand.
  await plugin.models.properties.ensure('1cbs-structure', 'secondary-structure');
  return r;
}

// An extension's scene kind.
export const MembraneKind: SceneKind = {
  kind: 'ext:membrane',
  group: 'other',
  match: (c) => c.transformer === 'anvil:membrane',
  parent: (c) => c.structureRef,
  label: () => 'Membrane',
};
`})))()}var y;function b(){return(b=e((()=>{y=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the interaction design's code mocks: an extension's label line, hover from a host's list (the same pipeline as a
// pointer), the picking level for a measuring tool. Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import { type LabelProvider, type ResolvedTarget, type StructPlugin } from '@molstar/struct-plugin';

declare function issuesAt(target: ResolvedTarget): number;
declare function chargeAt(target: ResolvedTarget): number | undefined;
declare const myList: { onHover(fn: (residue: string | undefined) => void): void };

// An extension's label line.
export const ValidationLabel: LabelProvider = {
  id: 'ext:pdbe.validation',
  priority: 10,
  group: 'Validation',
  line: (t) => {
    const n = issuesAt(t);
    return n ? { text: \`\${n} validation issue\${n > 1 ? 's' : ''}\`, tone: 'warning' } : undefined;
  },
};

// A line in inline markup: the provider escapes the data it puts in (a name from the file is text).
export const ChargeLabel: LabelProvider = {
  id: 'ext:sb-ncbr.charge',
  line: (t) => {
    const q = chargeAt(t);
    return q === undefined ? undefined : { text: \`<b>Charge</b> \${q.toFixed(2)} <small>e</small>\`, format: 'html' };
  },
};

export async function exampleInteraction(plugin: StructPlugin) {
  // Hover from a host's own list, lighting every surface; the same pipeline as a pointer.
  myList.onHover((residue) =>
    plugin.commands.run('hover.set', {
      target: residue ? { structures: ['structure-1'], select: { address: residue } } : null,
    }),
  );

  // Picking at element level for a measuring tool, and back.
  await plugin.commands.run('selection.set-granularity', { gesture: 'select', level: 'element' });
}
`})))()}var x;function S(){return(S=e((()=>{x=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the themes design's code mocks: color by a theme, the palette, a color and a transparency over targets (layers),
// painted previews headless. Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import { type StructPlugin } from '@molstar/struct-plugin';

export async function exampleThemes(plugin: StructPlugin) {
  // Color by a theme: offered only where it applies; one undo step.
  await plugin.commands.run('representation.color-by', { target: 'polymer', theme: 'chain-id' });

  // The palette: committed, every categorical theme re-colored at once.
  await plugin.commands.run('representation.set-palette', { palette: 'colorblind' });

  // A color over a target, without a component: compiled into a color layer; again on the same target replaces it.
  await plugin.commands.run('representation.color', { target: 'ligand', color: '#ff8800' });
  await plugin.commands.run('representation.add-layer', { target: 'not ligand', kind: 'transparency', value: 0.5 });

  // Painted previews, headless (a host's own picker).
  const strip = await plugin.models.themes.preview('structure-1', { kind: 'color', name: 'sequence-id' }); // colors
  return strip;
}
`})))()}var C;function w(){return(w=e((()=>{C=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the presets design's code mocks: a pure preset, applying it headless, a dry run of what a preset would change, a
// load with presets and the auto rule's numbers set by the host. Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import {
  createStructPlugin,
  type StructPlugin,
  CommonPresetParams,
  component,
  repr,
  type StructPreset,
} from '@molstar/struct-plugin';
import { DefaultStructPluginSpec } from '@molstar/struct-plugin/default';

// A feature's preset, pure.
export const PolymerAndLigand: StructPreset<typeof CommonPresetParams> = {
  id: 'polymer-and-ligand',
  kind: 'representation',
  title: 'Polymer and ligand',
  group: 'Basic',
  params: () => CommonPresetParams,
  build: (facts, p) => ({
    nodes: [
      component('polymer', 'Polymer', [repr('cartoon', { color: p.theme.global ?? 'chain-id' })]),
      component('ligand', 'Ligand', [
        repr('ball-and-stick', { color: 'element-symbol', colorParams: { carbon: p.theme.carbon } }),
      ]),
      ...(facts.hasCarbohydrates ? [component('branched', 'Carbohydrate', [repr('carbohydrate')])] : []),
    ],
  }),
};

export async function examplePresets(plugin: StructPlugin) {
  // Applying, headless; one undo step.
  await plugin.commands.run('structure.apply-preset', {
    target: '@structure-1',
    preset: 'polymer-and-ligand',
    mode: 'replace',
  });
  await plugin.api.structure.applyPreset({ preset: 'auto' }); // the selection's structures, else all

  // Previewing what a preset would do, without applying: the same command, a dry run.
  const result = plugin.models.presets.build('structure-1', 'molecular-surface', { quality: 'high' });
  const patch = await plugin.commands.run(
    'structure.apply-preset',
    { target: '@structure-1', preset: 'molecular-surface', params: { quality: 'high' } },
    { dryRun: true },
  ); // what would change: added, removed, changed

  // A load with presets and the auto rule's numbers set by the host.
  const plugin2 = await createStructPlugin({
    ...DefaultStructPluginSpec(),
    config: { presets: { auto: { gapRatio: 4 } } },
  });
  await plugin2.api.data.loadEntry({ ids: ['1cbs'], hierarchy: 'default', preset: 'auto' });
  return { result, patch };
}
`})))()}var T;function E(){return(E=e((()=>{T=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the session design's code mocks: save and open, a headless v5 translation, an extension's translator, snapshots.
// Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import {
  type StructPluginSpec,
  createStructPlugin,
  type StructExtension,
  type StructPlugin,
  type SessionKind,
  type V5Translator,
  type LinkCommand,
} from '@molstar/struct-plugin';
import { DefaultStructPluginSpec } from '@molstar/struct-plugin/default';
import { sessionCodecs, translateV5 } from '@molstar/struct-plugin/session-io';

declare const text: string;
declare const composition: { v5Translators: readonly V5Translator[] };
declare const MembraneOrientationKind: SessionKind;

export async function exampleSession(plugin: StructPlugin) {
  // Save: a command; the archive is the default when anything is held.
  const saved = await plugin.commands.run('session.save', {
    form: 'archive',
    include: ['data', 'scene', 'behaviors', 'sequences', 'selections', 'camera'],
  });
  // → { ok: true, value: { name: '1cbs.molsx', bytes: Uint8Array, issues: [] } }

  // Open: any source; the report says what could not be made.
  if (!saved.ok || !saved.value) return;
  const report = await plugin.commands.run('session.open', { file: saved.value });
  // → { ok: true, value: { opened: true, cells: 42, placeholders: 0, issues: [...] } }

  // Headless translation, e.g. in a converter script.
  const { session, issues } = translateV5(JSON.parse(text), { translators: composition.v5Translators });
  const json = sessionCodecs.json.encode(session);

  // Snapshots: a step is a patch over the levels it includes.
  await plugin.commands.run('snapshot.add', { title: 'Binding site', include: ['data', 'camera'] });
  await plugin.commands.run('snapshot.apply', { key: 'binding-site' }); // viewing: no undo step
  const steps = plugin.models.snapshots.steps.value; // read-only, reactive
  return { report, issues, json, steps };
}

export async function exampleSnapshotLinks(plugin: StructPlugin) {
  // A step's on-load links come back, read through the link table; the host runs each as origin \`link\`.
  const shown = await plugin.commands.run('snapshot.next');
  const onLoad: readonly LinkCommand[] = shown.ok ? (shown.value?.onLoad ?? []) : [];
  for (const c of onLoad) await plugin.commands.run(c.id, c.args as never, { origin: 'link' });

  // @ts-expect-error \`onLoad\` is the commands themselves, not their ids.
  const ids: readonly string[] = shown.ok ? (shown.value?.onLoad ?? []) : [];
  return ids;
}

// A private archive keeps a URL asset's request headers; by default they never travel in a shared file.
export function privateArchiveSpec(): StructPluginSpec {
  return { ...DefaultStructPluginSpec(), config: { session: { keepRequestHeaders: true } } };
}

export async function badConfig() {
  return createStructPlugin({
    ...DefaultStructPluginSpec(),
    // @ts-expect-error \`keepRequestHeaders\` is on or off.
    config: { session: { keepRequestHeaders: 'yes' } },
  });
}

// An extension registers its translator with its kinds.
export const AnvilExtension: StructExtension = {
  id: 'anvil',
  title: 'Membrane orientation',
  session: {
    kinds: [MembraneOrientationKind],
    translate: [
      {
        v5: 'ms-plugin.membrane-orientation-3d',
        to: (cell, ctx) => ctx.node('anvil:membrane-orientation', cell.params),
      },
    ],
  },
};
`})))()}var D;function O(){return(O=e((()=>{D=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the canvas design's code mocks: the look (committed), the device (a preference), the camera, one image path in the
// browser and in Node, the export card's dry run, an animation stepped by the clock port. Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import type { StructPlugin } from '@molstar/struct-plugin';
import { manualClock } from '@molstar/struct-plugin/testing';

export async function exampleCanvas(plugin: StructPlugin) {
  // The look: committed, one undo step per edit.
  await plugin.commands.run('canvas.set', {
    view: 'main',
    look: { background: { color: 0x101418 }, outline: { on: true } },
  });

  // The device: a preference, never in the session.
  await plugin.commands.run('settings.set', { area: 'device', values: { pixelScale: 1.5, backend: 'webgpu' } });

  // The camera: frame the selection; reset; transitions from configuration.
  await plugin.commands.run('camera.frame', {});
  await plugin.api.camera.reset({ view: 'main' });

  // An image, in the browser or in Node: the same call.
  const view = plugin.views.value[0];
  const png = await view?.image({ size: { width: 10000, height: 6000 }, crop: 'auto', transparent: true }); // tiled

  // The export card's check: resolved, not rendered.
  const plan = await plugin.commands.run(
    'export.image',
    { size: { width: 180, height: 120, unit: 'mm', dpi: 600 } },
    { dryRun: true },
  );
  // → { ok: true, value: { width: 4252, height: 2835, tiles: 1, off: [], bytes: 149_480_811 } } (the peak: the frame, the PNG rows, the deflate)
  if (plan.ok && plan.value) console.log(plan.value.tiles);

  return png;
}

// An animation, driven by the clock port: deterministic in a test.
export async function exampleAnimation(plugin: StructPlugin, clock = manualClock()) {
  await plugin.commands.run('animation.play', { animation: 'spin', durationMs: 2000, axis: [0, 1, 0] });
  clock.step(1000 / 60);
}
`})))()}var k;function A(){return(A=e((()=>{k=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the reporting design's code mocks: a host cancels a long load; a host routes errors to its own reporting.
// Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import { filter } from '@molstar/core/reactive';
import type { Task } from '@molstar/core/task';
import { type StructPlugin } from '@molstar/struct-plugin';

declare const url: string;
declare function myReport(code: string | undefined, message: string): void;

export async function exampleReporting(plugin: StructPlugin) {
  // A host cancels a long load after 10 s.
  const ac = new AbortController();
  setTimeout(() => ac.abort(), 10_000);
  const r = await plugin.commands.run('data.load-url', { url }, { signal: ac.signal });
  if (!r.ok && r.code === 'aborted') console.log('cancelled; nothing changed');
  else if (!r.ok) console.error(r.detail?.code, r.message, r.hint);

  // A host routes errors to its own reporting.
  plugin.events.log.pipe(filter((e) => e.kind === 'error')).subscribe((e) => myReport(e.code, e.text));
}

// A host's own work as a task: shown in the status column, cancellable, never a history step.
export async function exampleRunTask(plugin: StructPlugin, rows: readonly string[], analysis: Task<number>) {
  const controller = new AbortController();
  // An async function: its progress and its signal from the task's context.
  const counted = await plugin.runTask(
    'Counting contacts',
    async (ctx) => {
      let n = 0;
      for (let i = 0; i < rows.length; i++) {
        if (ctx.signal.aborted) break;
        if (rows[i].includes('HETATM')) n++;
        if (i % 1000 === 0) ctx.progress({ current: i, max: rows.length });
      }
      return n;
    },
    { signal: controller.signal },
  );
  // A @molstar/core Task, as v5's runTask took one: its runtime context's progress is the task's.
  const score = await plugin.runTask(analysis);
  return { counted, score };
}
`})))()}var j;function M(){return(M=e((()=>{j=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the extensions design's Two entries: an extension's plugin part and its viewer part, a scene row placed by id.
// Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import type { ReactiveModel } from '@molstar/core/reactive';
import { type PlaceContext } from '../api/index.js';
import {
  type StructCommand,
  type StructExtension,
  type StructExtensionContext,
  type Ref,
  type SessionKind,
  type V5Translator,
} from '@molstar/struct-plugin';
import { type StructViewerExtension, sceneOtherRow } from '../api/index.js';

type PluginRegistryEntry = NonNullable<NonNullable<StructExtension['engine']>['registry']>[number];
import type { ViewRenderer } from '@molstar/ui/dom';

interface MembraneModel extends ReactiveModel {
  applies(structure: Ref): boolean;
}

declare const anvilShow: StructCommand;
declare const anvilHide: StructCommand;
declare const anvilFit: StructCommand;
declare const anvilLook: StructCommand;
declare const anvilInfo: StructCommand;
declare function createMembraneModel(ctx: StructExtensionContext): MembraneModel;
declare const AnvilProperty: PluginRegistryEntry;
declare const MembraneRepresentation: PluginRegistryEntry;
declare const MembranePreset: PluginRegistryEntry;
declare const AnvilMembraneKind: SessionKind;
declare const translateMembrane: V5Translator;
declare const MembraneRow: ViewRenderer<PlaceContext & { structure: Ref }>;

// @molstar/anvil/struct-plugin
export const Anvil: StructExtension = {
  id: 'anvil',
  title: 'Membrane orientation',
  commands: (_ctx) => [anvilShow, anvilHide, anvilFit, anvilLook, anvilInfo], // \`anvil.show\`, \`anvil.fit\`, …
  models: (ctx) => {
    // An extension's context is the narrow one: no engine (it reaches it through \`engineHook\`).
    // @ts-expect-error \`engine\` is the built-in features' context only.
    ctx.engine;
    // @ts-expect-error nor \`engineData\`: the bridge's writes are the built-in features' too.
    ctx.engineData;
    // The commands, untyped by id: a lane command of its own composes others in a group (the command language's
    // \`script.run\`); a run is still judged by its origin.
    void ctx.commands.group;
    // @ts-expect-error nor \`runs.finish\`: work inside every lane run is the built-in features' (the style layers').
    ctx.runs.finish;
    // @ts-expect-error nor \`runs.narrow\`: an open's reading as its file is the built-in features' too.
    ctx.runs.narrow;
    return { membrane: createMembraneModel(ctx) };
  },
  engine: { registry: [AnvilProperty, MembraneRepresentation, MembranePreset] },
  session: { kinds: [AnvilMembraneKind], translate: [translateMembrane] },
};

// @molstar/anvil/struct-viewer
export const AnvilViews: StructViewerExtension = {
  id: 'anvil',
  places: [
    sceneOtherRow<{ membrane: MembraneModel }>({
      id: 'anvil.row.membrane',
      label: 'Membrane',
      when: (s) => s.models.membrane.applies(s.structure),
      view: MembraneRow,
    }),
  ],
};
`})))()}var N;function P(){return(P=e((()=>{N=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// The the views design's "A custom panel in 50 lines": a host's panel against the public surface only (models as
// \`ReadonlyState\`, one \`Target\` shape, typed results), with one default part mounted alone. Imports are the package's entries; \`../api/index.js\` holds only the viewer.

import { createStructPlugin, type Target, type Ref } from '@molstar/struct-plugin';
import { DefaultStructPluginSpec } from '@molstar/struct-plugin/default';
import { domCanvasHost, domPorts, mountThemePicker } from '../api/index.js';

declare const canvasEl: HTMLElement;
declare const list: HTMLElement;
declare const ligands: HTMLElement;
declare const summary: HTMLElement;
declare const pickerEl: HTMLElement;
declare function showError(message: string): void;

export async function exampleCustomPanel() {
  const plugin = await createStructPlugin(DefaultStructPluginSpec(), domPorts());
  await plugin.attachCanvas(domCanvasHost(canvasEl)); // before the first load (the plugin-context design)
  const r = await plugin.api.data.loadEntry({ source: 'pdb', ids: ['1cbs'] });
  if (!r.ok) return showError(r.message); // typed: r.value.structures on success

  // One way to read state: a model is a ReadonlyState; \`subscribe\` calls back now and on change.
  const structure = r.value?.structures[0];
  if (!structure) return;
  plugin.models.scene.facts(structure).subscribe((facts) => {
    // chains, ligands, entities (the scene-model design); 'pending' while computed
    if (facts === 'pending') return;
    list.replaceChildren(...facts.chains.map((c) => row(c.label, structure, { address: c.id })));
    ligands.replaceChildren(
      ...facts.ligands.map((l) => row(l.label, structure, { query: \`resn \${l.name}\`, language: 'pymol' })),
    );
  });

  // One target shape everywhere: commands, events and models take the same \`Target\`.
  function row(label: string, structure: Ref, select: Target['select']) {
    const el = document.createElement('button');
    el.textContent = label;
    const target: Target = { structures: [structure], select };
    el.onclick = () => plugin.commands.run('selection.set', { target });
    el.onmouseenter = () => plugin.commands.run('hover.set', { target });
    el.onmouseleave = () => plugin.commands.run('hover.clear');
    return el;
  }
  plugin.models.selection.summary.subscribe((s) => {
    summary.textContent = s.label;
  });
  plugin.on('click', (e) => e.target && plugin.commands.run('focus.set', { target: e.target }), { surface: 'canvas' });

  // One default part, alone.
  mountThemePicker(plugin, pickerEl, { target: { select: { selection: true } } });
}
`})))()}var F;function I(){return(I=e((()=>{F=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// An extension's viewer part and the one list of places it and the default UI use, each a contract (what it gives, what
// the default UI draws, its lifecycle); the one editor registry. Follows the extensions design (The places), the
// composition design (The viewer spec, closed places) and the commands design (Parameter UI everywhere).

import type { ReadonlyState } from '@molstar/core/reactive';
import type { ViewRenderer } from '@molstar/ui/dom';
import type { CommandFieldView, CommandFormView } from '@molstar/ui/components/command-menu/types';
import type { IconName } from '@molstar/ui/components/icon/icon';
import type { LabelProvider, Ref, StructPlugin, StructView, Target } from '@molstar/struct-plugin';

/** What every place's view gets beside its own context. */
export interface PlaceContext {
  readonly plugin: StructPlugin;
}

/**
 * A row of a structure's "Other" group; \`opens\` names the view it has elsewhere by its open command (an async one
 * allowed). \`when\` may be a state, followed (EC-40).
 */
export interface SceneOtherRowPlace<M = Readonly<Record<string, unknown>>> {
  place: 'scene-other-row';
  id: string;
  when?(ctx: PlaceContext & { structure: Ref; models: M }): boolean | ReadonlyState<boolean>;
  label: string;
  icon?: IconName;
  /** A reactive description line. */
  line?(ctx: PlaceContext & { structure: Ref }): ReadonlyState<string>;
  /** The eye: its state and the command a press runs. */
  eye?: {
    shown(ctx: PlaceContext & { structure: Ref }): ReadonlyState<boolean>;
    command: string;
    args?(ctx: PlaceContext & { structure: Ref }, visible: boolean): object;
  };
  /** Its open command, the Open button's and the inspector's primary action's title ("Open the PAE plot"). */
  opens?: { command: string; title: string; args?(ctx: PlaceContext & { structure: Ref }): object };
  /** The folded body; \`edit\` a debounced command run, cancelled when the body unmounts (EC-224). */
  view?: ViewRenderer<PlaceContext & { structure: Ref; edit(command: string, args: object, ms?: number): void }>;
}

export interface InspectorSectionPlace {
  place: 'inspector-section';
  id: string;
  title: string;
  when(node: Ref): boolean;
  view: ViewRenderer<PlaceContext & { node: Ref }>;
}

/** In the rightmost panel's place, or floating over the canvas; never a third column. */
export interface StagePanePlace {
  place: 'stage-pane';
  id: string;
  title: string;
  icon: IconName;
  when?(plugin: StructPlugin): boolean;
  /** The structure it is about: its picker's choice. */
  view: ViewRenderer<PlaceContext & { view: StructView | undefined; structure: Ref | undefined }>;
}

export interface CardPlace {
  place: 'card';
  id: string;
  title: string;
  command: string;
  view: ViewRenderer<PlaceContext>;
}

export interface CanvasOverlayPlace {
  place: 'canvas-overlay';
  id: string;
  corner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  when?(plugin: StructPlugin): boolean;
  view: ViewRenderer<PlaceContext & { view: StructView }>;
}

/** Claims canvas clicks from \`tool.set\` to \`tool.clear\`; a tool's clicks never change the selection. */
export interface ToolModePlace {
  place: 'tool-mode';
  id: string;
  /** What \`tool.set\` names. */
  tool: string;
  cursor: string;
  hint: string;
  icon: IconName;
  onPick(target: Target, ctx: PlaceContext): void;
}

/** Rows of the atom menu, under its heading row (the target's label), after the built-in ones. */
export interface AtomMenuPlace {
  place: 'atom-menu';
  id: string;
  rows: readonly { label: string; when(target: Target): boolean; command: string; args?(target: Target): object }[];
}

/** A side of the export card's Image | Animation; the frame shared. */
export interface ExportOutputPlace {
  place: 'export-output';
  id: string;
  title: string;
  command: string;
  /** The encoder's constraints: the card refuses a request before Render. */
  constraints?: { evenSize?: boolean; alpha?: boolean; maxFrames?: number };
  view: ViewRenderer<PlaceContext & { frame: { width: number; height: number; crop?: object } }>;
}

export interface ExportSectionPlace {
  place: 'export-section';
  id: string;
  title: string;
  command: string;
  needsCanvas: boolean;
  view: ViewRenderer<PlaceContext>;
}

export interface HomeImportPlace {
  place: 'home-import';
  id: string;
  title: string;
  commands: readonly string[];
  view: ViewRenderer<PlaceContext>;
}

export interface LoadOptionPlace {
  place: 'load-option';
  id: string;
  formats: readonly string[];
  /** A load form's extra fields, by command id. */
  fields?: Readonly<Record<string, ViewRenderer<PlaceContext>>>;
}

/**
 * On the rail while \`when\` holds; always without one. Its own label is the tab's tooltip. Id \`<owner>.tab.<name>\`;
 * \`viewerSpec.tabs\` orders it.
 */
export interface RailTabPlace {
  place: 'rail-tab';
  id: string;
  icon: IconName;
  label: string;
  /** The rail's part: 'strip' (default) or the foot (History, Settings, Help); 'head' above the strip. */
  rail?: 'head' | 'strip' | 'foot';
  when?(plugin: StructPlugin): boolean;
  openOnAppearance?: boolean;
  view: ViewRenderer<PlaceContext>;
}

export interface PalettePrefixPlace {
  place: 'palette-prefix';
  id: string;
  prefix: string;
  rows(text: string, ctx: PlaceContext): readonly { title: string; command: string; args?: object }[];
}

export interface SequenceTrackPlace {
  place: 'sequence-track';
  id: string;
  /** A Seq* track provider, by id. */
  provider: string;
  legend?: ViewRenderer<PlaceContext>;
  coloring?: string;
}

/** Keyed by its provider's \`id\` (\`core.residue\`, \`ext:pdbe.validation\`): an override names that. */
export interface LabelLinePlace {
  place: 'label-line';
  provider: LabelProvider;
}

export interface SettingsSectionPlace {
  place: 'settings-section';
  id: string;
  title: string;
  when?(plugin: StructPlugin): boolean;
  view: ViewRenderer<PlaceContext>;
}

/** A folded section of the Selection tab or the Canvas card. */
export interface SectionPlace {
  place: 'selection-section' | 'canvas-section';
  id: string;
  title?: string;
  view: ViewRenderer<PlaceContext>;
}

/** A part of the scene-tree rows \`when\` holds for: an eye, a badge, a value. */
export interface SceneRowPartPlace {
  place: 'scene-row-part';
  id: string;
  when(node: Ref): boolean;
  view: ViewRenderer<PlaceContext & { node: Ref }>;
}

/** Rows of the selection summary's menu ("12 residues ▾"), before More in Selection. */
export interface SummaryMenuPlace {
  place: 'summary-menu';
  id: string;
  rows: readonly { label: string; when(target: Target): boolean; command: string; args?(target: Target): object }[];
}

/** Rows of a node's menu, after the built-in ones. */
export interface NodeMenuPlace {
  place: 'node-menu';
  id: string;
  rows: readonly { label: string; when(node: Ref): boolean; command: string; args?(node: Ref): object }[];
}

/**
 * An item of the canvas toolbar, in the pill or under More: a command with a face, a menu of commands, or its own
 * view. \`viewerSpec.toolbar\` orders it.
 */
export interface CanvasToolbarPlace {
  place: 'canvas-toolbar';
  id: string;
  title?: string;
  command?: string;
  menu?: readonly string[];
  /** Groups are told apart by hairlines in the pill. */
  group?: string;
  /** 'pill' (default), or under More. */
  where?: 'pill' | 'more';
  view?: ViewRenderer<PlaceContext>;
}

/**
 * The one list of places, the default UI's parts and an extension's alike (registry entries and editors are their own
 * entries).
 */
export type PlaceContribution =
  | SceneOtherRowPlace
  | InspectorSectionPlace
  | StagePanePlace
  | CardPlace
  | CanvasOverlayPlace
  | ToolModePlace
  | AtomMenuPlace
  | ExportOutputPlace
  | ExportSectionPlace
  | HomeImportPlace
  | LoadOptionPlace
  | RailTabPlace
  | PalettePrefixPlace
  | SequenceTrackPlace
  | LabelLinePlace
  | SettingsSectionPlace
  | SectionPlace
  | SceneRowPartPlace
  | SummaryMenuPlace
  | NodeMenuPlace
  | CanvasToolbarPlace;

/** A scene "Other" row with its extension's models typed. */
export declare function sceneOtherRow<M = Readonly<Record<string, unknown>>>(
  row: Omit<SceneOtherRowPlace<M>, 'place' | 'label'> & { label?: string },
): SceneOtherRowPlace;

/**
 * The one editor registry, looked up in order: by command (its own form), by provider (a quick view and/or an editor:
 * \`representation:<name>\`, \`color-theme:<name>\`, \`volume-representation:<name>\`, \`custom-property:<name>\`,
 * \`preset:<id>\`, \`animation:<name>\`), by field format (\`color\`, \`target\`, \`node\`, \`file\`), by param type.
 */
export type EditorContribution =
  | { by: 'command'; command: string; form: CommandFormView }
  | {
      by: 'provider';
      provider: string;
      quick?: ViewRenderer<PlaceContext & { values: object }>;
      editor?: ViewRenderer<PlaceContext & { values: object; set(path: string, value: unknown): void }>;
    }
  | { by: 'format'; format: string; view: CommandFieldView }
  | { by: 'type'; type: string; view: ViewRenderer<PlaceContext & { value: unknown; set(value: unknown): void }> };

/** An inline renderer for a description's image form (\`![](!color-swatch=#e66)\`). */
export interface MarkdownRendererContribution {
  key: string;
  render(args: Readonly<Record<string, string>>, ctx: PlaceContext): Node;
}

/** \`@molstar/<ext>/struct-viewer\`: the extension's viewer part. */
export interface StructViewerExtension {
  /** The same id as its \`StructExtension\`; a viewer part whose plugin part is missing fails creation. */
  id: string;
  places?: readonly PlaceContribution[];
  editors?: readonly EditorContribution[];
  /** Own forms by command id. */
  forms?: Readonly<Record<string, CommandFormView>>;
  markdown?: readonly MarkdownRendererContribution[];
}

/** A viewer part loaded when its UI first shows. */
export interface LazyStructViewerExtension {
  id: string;
  /** Its Scene other rows declared before its code loads: drawn as their label, a placeholder and Retry. */
  stub: { places: Pick<SceneOtherRowPlace, 'place' | 'id' | 'label' | 'icon' | 'when'>[] };
  load(): Promise<StructViewerExtension>;
}
`})))()}var L;function R(){return(R=e((()=>{L=`/**
 * Copyright (c) 2026 mol* contributors, licensed under MIT, See LICENSE file for more info.
 *
 * @author David Sehnal <david.sehnal@gmail.com>
 */

// \`@molstar/struct-viewer\`: the viewer spec (every \`viewerSpec.<area>.<item>\`, its default in the doc comment), the
// DOM ports, the parts a custom UI mounts alone, the Markdown host. Follows the composition design (The viewer
// spec), the views design (Configuration, Parts a custom UI can mount alone), the ux-principles design and the visual-language design
// (their \`viewerSpec.*\` rows), the commands design, the selection design, the presets design, the canvas design, the markdown design, the security design,
// the extensions design, the interaction design and the formats design (theirs).

import type { MarkdownHost } from '@molstar/ui/components/markdown/markdown';
import type {
  EditorContribution,
  LazyStructViewerExtension,
  PlaceContribution,
  StructViewerExtension,
} from './extensions.js';
import type {
  CanvasHost,
  ImageSizePreset,
  Ref,
  StructOrigin,
  StructPlugin,
  StructPluginOptions,
  StructStorage,
  TargetInput,
} from '@molstar/struct-plugin';

/**
 * Which entries of one place show and in what order, by id: \`'...'\` (at most one) stands for every entry not named, in
 * the places' order (the built-ins, then extensions'); without it only the named ones show. An id no entry has fails
 * creation, except one an override removes (\`null\` wins over a listing) and a page-only part when headless, both
 * skipped; a lazy extension's is checked against its stub.
 */
export type PlaceOrder = readonly string[];

export interface StructViewerSpec {
  layout?: {
    /** 'auto': desktop, or compact under the widths below; \`embedded\` is the host's choice only. */
    mode?: 'auto' | 'desktop' | 'compact' | 'embedded';
    /** The tab open at start. */
    start?: string;
    /** A tab's dock (a shell group) by id; the order is \`tabs\`'s. */
    tabs?: Readonly<Record<string, { dock?: string }>>;
    /** 720 (of the viewer's own width). */
    compactBelowPx?: number;
    /** 480 (of the viewer's height): a landscape phone is compact too. */
    compactBelowHeightPx?: number;
    /** 560 (stage width): under it the corner takes its own row. */
    cornerRowBelowPx?: number;
    /** min(45 %, 420 px). */
    sheet?: { height?: string };
  };
  /** 'auto' (system). */
  theme?: 'light' | 'dark' | 'auto';
  /** On: the glass empty mark (the only splash); the URL's \`splash=off\` its only value. */
  splash?: boolean;
  /**
   * The rail's \`rail-tab\` entries: Home, Scene, Selection, Snapshots, \`'...'\`; History, Settings, Help in the foot.
   * Omitted: \`['...']\`.
   */
  tabs?: PlaceOrder;
  /** The \`card\` entries: Export, Canvas, Story, Animation, \`'...'\`. Omitted: \`['...']\`. */
  cards?: PlaceOrder;
  /**
   * The \`canvas-toolbar\` entries, one pill: spin, mode · camera, expand · illumination, canvas settings · more (export,
   * Measure, XR, \`'...'\`). Omitted: \`['...']\`.
   */
  toolbar?: PlaceOrder;
  /**
   * The one list of contributions, the built-ins' parts and an extension's alike; \`tabs\`, \`cards\` and \`toolbar\` say
   * which of theirs show and in what order, every other place takes the built-ins, then extensions' by order.
   */
  places: PlaceContribution[];
  /** The one editor registry. */
  editors: EditorContribution[];
  extensions?: (StructViewerExtension | LazyStructViewerExtension)[];
  /** By part id (\`core.tab.selection\`, \`anvil.row.membrane\`): null removes, an object patches. */
  overrides?: Readonly<Record<string, null | object>>;

  menu?: {
    /** 80 ms (\`@molstar/ui\`). */
    browseDelayMs?: number;
    /** Folded. */
    optionsOpen?: boolean;
    /** 'centred' (a modal). */
    placement?: 'centred' | 'anchored';
    /** 3 commands. */
    groupMin?: number;
  };
  interaction?: {
    /** 4 px (10 px on touch). */
    clickSlopPx?: number | { mouse: number; touch: number };
    /** 'hover-and-select'. */
    levelSets?: 'hover-and-select' | 'select';
  };
  /** 8,000 ms: one restore time for every Restore. */
  restoreMs?: number;
  home?: {
    /** When nothing is loaded and the host loads nothing. */
    atStart?: 'when-empty' | 'never' | 'always';
  };
  scene?: {
    /** 8 children. */
    showAllAfter?: number;
  };
  inspector?: {
    /** cartoon, ball & stick, spacefill, molecular surface, putty. */
    commonTypes?: readonly string[];
    /** chain ID, element symbol, secondary structure, hydrophobicity, uniform. */
    commonThemes?: readonly string[];
  };
  selection?: {
    summary?: {
      /** 3. */
      namedStructures?: number;
    };
    /** Summary menu, target completions, Select group. */
    namedIn?: readonly ('summary-menu' | 'target-completions' | 'select-group')[];
    /** On: one action section open at a time. */
    oneOpen?: boolean;
    /** The first of the selection's structures. */
    superposeReference?: 'first' | 'most-atoms';
    superpose?: {
      /** 5, then "Show all (N)". */
      listedStructures?: number;
    };
  };
  snapshots?: {
    /** Compact (the person's choice kept in the \`layout\` store). */
    view?: 'compact' | 'expanded';
  };
  export?: {
    /** 640 (at most half the viewer, at least the panel's width). */
    cardWidthPx?: number;
    frame?: {
      /** 250 ms. */
      restMs?: number;
      /** 2,000 ms. */
      maxWaitMs?: number;
    };
    /** Image (the last choice kept). */
    output?: 'image' | 'animation';
    image?: {
      /** Viewport, PNG, auto-crop. */
      default?: { size: ImageSizePreset; format: 'png' | 'jpeg' | 'webp'; crop: 'auto' | 'none' };
    };
    preview?: {
      /** 512 px. */
      sidePx?: number;
    };
  };
  stagePane?: {
    /** In the panel's place. */
    open?: 'panel' | 'floating';
    /** 420 × 480 px, the stage's top right, 12 px in. */
    floating?: { width: number; height: number; inset: number };
  };
  sequence?: {
    /** Tracks, when the followed structure has polymers. */
    style?: 'tracks' | 'text' | 'none';
  };
  presets?: {
    /** On ("Save look as preset", the Saved group). */
    save?: boolean;
    /** On (a row applies at once; the form in the inspector). */
    applyAtDefaults?: boolean;
  };
  overlay?: {
    /** 2. */
    maxPerCorner?: number;
  };
  markdown?: {
    /** 320 px. */
    maxImageHeight?: number;
  };
  text?: {
    /** 256. */
    labelMaxChars?: number;
  };
  files?: {
    /** On with the default UI. */
    dropTarget?: boolean;
  };
  rail?: {
    /** Off: a stable rail. */
    hideEmpty?: boolean;
  };
  hoverLabel?: {
    /** 'auto': the corner on a roomy stage, beside the pointer when narrow. */
    position?: 'auto' | 'corner' | 'pointer';
  };
  density?: {
    /** 28 desktop, 44 compact. */
    rowPx?: { desktop: number; compact: number };
  };
  targets?: {
    /** 24 desktop, 44 compact. */
    minPx?: { desktop: number; compact: number };
  };
  units?: {
    /** 'percent' ("100 %"; the model keeps 0 to 1). */
    opacity?: 'percent' | 'fraction';
  };
  settings?: {
    /** 150 ms. */
    debounceMs?: number;
  };
}

export interface StructViewer {
  readonly plugin: StructPlugin;
  readonly spec: StructViewerSpec;
  dispose(): void;
}

/** The default UI over the plugin: reads only \`plugin.models\`, runs only \`plugin.commands\`. */
export declare function createStructViewer(
  plugin: StructPlugin,
  element: HTMLElement,
  viewerSpec?: StructViewerSpec,
): Promise<StructViewer>;

export declare function DefaultStructViewerSpec(): StructViewerSpec;
/** The viewer parts of the app's extensions, lazy. */
export declare function DefaultStructViewerExtensions(): (StructViewerExtension | LazyStructViewerExtension)[];

/** The DOM ports: the DOM host's frames, an anchor download, the DOM canvas, key scoping to the viewer's subtree. */
export declare function domPorts(): StructPluginOptions;
export declare function domCanvasHost(canvas: HTMLElement): CanvasHost;
/** The app's store: IndexedDB with a \`localStorage\` mirror for the first paint. */
export declare function browserStorage(): StructStorage;

/** The host given to \`@molstar/ui\`'s \`Markdown\`: links run commands with the origin; \`inert\` runs nothing. */
export declare function createMarkdownHost(
  plugin: StructPlugin,
  options: { origin: StructOrigin; snapshot?: string; inert?: boolean },
): MarkdownHost;

// Parts a custom UI can mount alone; each returns its disposal.
export declare function mountSceneTree(
  plugin: StructPlugin,
  element: HTMLElement,
  options?: { filter?(kind: string): boolean },
): () => void;
export declare function mountInspector(plugin: StructPlugin, element: HTMLElement, options: { node: Ref }): () => void;
export declare function mountThemePicker(
  plugin: StructPlugin,
  element: HTMLElement,
  options: { target: TargetInput; onPick?(theme: string): void },
): () => void;
export declare function mountTypeStrip(
  plugin: StructPlugin,
  element: HTMLElement,
  options: { target: TargetInput },
): () => void;
export declare function mountSequenceBand(plugin: StructPlugin, element: HTMLElement): () => void;
export declare function mountCommandMenu(plugin: StructPlugin, element: HTMLElement): () => void;
export declare function mountImageExport(
  plugin: StructPlugin,
  element: HTMLElement,
  options?: { view?: string },
): () => void;
`})))()}function z(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,strong:`strong`,...a(),...e.components};return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(r,{title:`Viewer/Design/Code`}),`
`,(0,V.jsx)(`style`,{children:c}),`
`,(0,V.jsx)(n.h1,{id:`code`,children:`Code`}),`
`,(0,V.jsxs)(n.blockquote,{children:[`
`,(0,V.jsxs)(n.p,{children:[(0,V.jsx)(n.strong,{children:`Provisional, for review.`}),` Every code example of the designs, compiled against `,(0,V.jsx)(n.code,{children:`@molstar/struct-plugin`}),`'s entries
and, for the viewer it does not have yet, a few declarations. Nothing here runs; it is type-checked with the storybook
package, so an example the package contradicts fails the check.`]}),`
`]}),`
`,(0,V.jsxs)(n.p,{children:[`The examples are in `,(0,V.jsx)(n.code,{children:`code/examples/`}),`, one per design; they import `,(0,V.jsx)(n.code,{children:`@molstar/struct-plugin`}),` and its entries (`,(0,V.jsx)(n.code,{children:`/default`}),`,
`,(0,V.jsx)(n.code,{children:`/loci`}),`, `,(0,V.jsx)(n.code,{children:`/session-io`}),`, `,(0,V.jsx)(n.code,{children:`/testing`}),`), never a deeper subpath. The declarations in `,(0,V.jsx)(n.code,{children:`src/_stories/design/code/api/`}),` are
only the viewer; what a host brings itself (its elements, its own views) is declared at the top of each example.`]}),`
`,(0,V.jsx)(n.h2,{id:`examples`,children:`Examples`}),`
`,(0,V.jsx)(n.h3,{id:`a-plugin-in-node-then-with-a-canvas`,children:`A plugin in Node, then with a canvas`}),`
`,(0,V.jsxs)(n.p,{children:[`The headless plugin: commands, the typed API, a state read and subscribed, a canvas attached before the first load, an
image; an extension that reaches the engine only through `,(0,V.jsx)(n.code,{children:`engine`}),` and `,(0,V.jsx)(n.code,{children:`engineHook`}),`.`]}),`
`,(0,V.jsx)(t,{code:l,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`compositions`,children:`Compositions`}),`
`,(0,V.jsx)(n.p,{children:`Two specs, ports shared by two plugins, a test's fixtures, the minimal spec, a custom UI over the headless plugin, the
default viewer with one part replaced, and the app as the composition root.`}),`
`,(0,V.jsx)(t,{code:d,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`events`,children:`Events`}),`
`,(0,V.jsx)(n.p,{children:`A host's tooltip and panel, bindings replaced then listened to, every command and load logged, another view synced
through states, not events.`}),`
`,(0,V.jsx)(t,{code:p,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`targets-and-the-selection`,children:`Targets and the selection`}),`
`,(0,V.jsxs)(n.p,{children:[`Text and data as one `,(0,V.jsx)(n.code,{children:`Target`}),`, a named selection, an event's target passed straight back, `,(0,V.jsx)(n.code,{children:`Loci`}),` from the `,(0,V.jsx)(n.code,{children:`loci`}),` entry.`]}),`
`,(0,V.jsx)(t,{code:h,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`the-scene-model`,children:`The scene model`}),`
`,(0,V.jsx)(n.p,{children:`A host's structure list over the derived scene, a component from a query, an assembly switch, an extension's scene kind,
a custom property on demand.`}),`
`,(0,V.jsx)(t,{code:_,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`interaction`,children:`Interaction`}),`
`,(0,V.jsx)(n.p,{children:`An extension's label line, hover from a host's own list through the same pipeline as a pointer, the picking level for a
measuring tool.`}),`
`,(0,V.jsx)(t,{code:y,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`themes-and-layers`,children:`Themes and layers`}),`
`,(0,V.jsx)(n.p,{children:`Color by a theme, the session's palette, a color and a transparency over targets as style layers, painted previews
computed headless.`}),`
`,(0,V.jsx)(t,{code:x,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`presets`,children:`Presets`}),`
`,(0,V.jsx)(n.p,{children:`A pure preset (facts and params to nodes), applying it, a dry run of what it would change, a load naming its presets.`}),`
`,(0,V.jsx)(t,{code:C,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`sessions-and-snapshots`,children:`Sessions and snapshots`}),`
`,(0,V.jsx)(n.p,{children:`Save and open, a headless v5 translation, an extension's translator with its kinds, a snapshot added and applied.`}),`
`,(0,V.jsx)(t,{code:T,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`canvas-camera-and-images`,children:`Canvas, camera and images`}),`
`,(0,V.jsx)(n.p,{children:`The look (committed) and the device (a preference), the camera, one image path, the export card's dry run, an animation
stepped by the clock port.`}),`
`,(0,V.jsx)(t,{code:D,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`reporting`,children:`Reporting`}),`
`,(0,V.jsx)(n.p,{children:`A host cancels a long load through its signal, and routes the log's errors to its own reporting.`}),`
`,(0,V.jsx)(t,{code:k,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`an-extensions-two-entries`,children:`An extension's two entries`}),`
`,(0,V.jsx)(n.p,{children:`The plugin part (commands, models, engine entries, session kinds) and the viewer part (a scene row with its typed
models).`}),`
`,(0,V.jsx)(t,{code:j,language:`ts`}),`
`,(0,V.jsx)(n.h3,{id:`a-custom-panel-in-50-lines`,children:`A custom panel in 50 lines`}),`
`,(0,V.jsx)(n.p,{children:`A host's panel against the public surface only, with one default part, the theme picker, mounted alone.`}),`
`,(0,V.jsx)(t,{code:N,language:`ts`}),`
`,(0,V.jsx)(n.h2,{id:`what-the-package-does-not-have-yet`,children:`What the package does not have yet`}),`
`,(0,V.jsxs)(n.p,{children:[`The plugin's own API is `,(0,V.jsx)(n.code,{children:`@molstar/struct-plugin`}),`'s. These declarations are the rest: the viewer
(`,(0,V.jsx)(n.code,{children:`@molstar/struct-viewer`}),`, slice-2), so the examples compile against both.`]}),`
`,(0,V.jsxs)(`details`,{children:[(0,V.jsxs)(`summary`,{children:[(0,V.jsx)(n.code,{children:`extensions.ts`}),`: the viewer part, the places, the editor registry`]}),(0,V.jsx)(t,{code:F,language:`ts`})]}),`
`,(0,V.jsxs)(`details`,{children:[(0,V.jsxs)(`summary`,{children:[(0,V.jsx)(n.code,{children:`viewer.ts`}),`: the viewer spec, the DOM ports, parts mounted alone`]}),(0,V.jsx)(t,{code:L,language:`ts`})]})]})}function B(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,V.jsx)(t,{...e,children:(0,V.jsx)(z,{...e})}):z(e)}var V;function H(){return(H=e((()=>{V=i(),o(),n(),u(),f(),m(),g(),v(),b(),S(),w(),E(),O(),s(),A(),M(),P(),I(),R()})))()}H();export{B as default};