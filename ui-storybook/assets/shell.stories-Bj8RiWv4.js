import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{n as r,r as i,t as a}from"./jsx-runtime-DeFC4CPr.js";import{m as o,n as s,u as c}from"./layout-nWfw6grk.js";import{l,s as u}from"./support-CYVrEnc0.js";import{n as d,t as f}from"./demo-CVsie5f-.js";function p(e,t){let n=c(e.layout.value,t);return n?.window?n.group.id:void 0}function m(e,t,n){let r=p(e,t);r&&e.setWindowRect(r,n)}var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{n(),u(),o(),d(),a(),h={title:`Shell/Shell`,parameters:{layout:`fullscreen`}},g=(e={})=>({render:()=>l(()=>r(f,{options:e}))}),_=g({setup:e=>e.show(`home`)}),v=g({empty:!0}),y=g(),b=g({setup:e=>e.toggleRail(!1)}),x=g({setup:e=>{e.show(`layers`),e.splitBelow(`inspect`);let t=c(e.layout.value,`inspect`)?.group.id;t&&e.move(`settings`,{kind:`group`,id:t})}}),S=g({setup:e=>{e.show(`home`),e.show(`details`,{key:`a`,subject:`Item A`}),e.show(`details`,{key:`b`,subject:`Item B`}),e.float(`inspect`);let t=p(e,`inspect`);t&&e.move(`help`,{kind:`group`,id:t}),e.select(`inspect`),m(e,`details#a`,{x:24,y:24,width:320,height:240}),m(e,`details#b`,{x:360,y:24,width:320,height:240}),m(e,`inspect`,{x:24,y:288,width:340,height:300})}}),C=g({setup:e=>e.show(`export`,{section:`data`})}),w=g({setup:e=>e.show(`report`)}),T=g({setup:e=>e.show(`confirm`)}),E={render:()=>{let e=new t({label:`Loading 3 files…`,progress:.4,cancel:()=>e.set(void 0)});return l(()=>r(f,{options:{busy:e,setup:e=>e.show(`home`)}}))}},D=g({width:`390px`,height:`760px`,setup:e=>e.show(`layers`)}),O=g({width:`390px`,height:`760px`,setup:e=>e.show(`details`,{key:`a`})}),k=g({mode:`embedded`,width:`760px`,height:`520px`}),A=g({height:`240px`,setup:e=>e.show(`home`)}),j=g({setup:e=>{e.show(`layers`),e.resize(s,480)}}),M={...g({setup:e=>{e.show(`home`),e.close(`inspect`),e.close(`loading`)}}),play:async({canvasElement:e})=>{await new Promise(e=>setTimeout(e,50));let t=e.querySelector(`[data-rail-button][aria-label="Home"]`);if(!t)return;let n=t.getBoundingClientRect();t.dispatchEvent(new MouseEvent(`contextmenu`,{bubbles:!0,cancelable:!0,clientX:n.left,clientY:n.bottom}))}},N={render:()=>l(()=>r(`div`,{style:`display: grid; grid-template-columns: repeat(3, minmax(560px, 1fr)); overflow-x: auto;`,children:[`light`,`dark`,`contrast`].map(e=>r(`div`,{"data-msui-theme":e,style:`background: var(--msui-bg); color: var(--msui-text);`,children:r(f,{options:{mode:`desktop`,height:`100vh`,setup:e=>e.show(`layers`)}})}))}))},P=g({setup:e=>e.show(`home`)}),F={...g({labels:{dropFiles:`Drop structures, sessions or maps to open them`},dropFormats:`PDB, mmCIF, BinaryCIF, MOL2, SDF, CCP4, sessions (.molx)`}),play:async({canvasElement:e})=>{await new Promise(e=>setTimeout(e,50));let t=e.querySelector(`[role="application"]`);if(!t||typeof DataTransfer!=`function`)return;let n=new DataTransfer;n.items.add(new File([`data`],`example.cif`)),t.dispatchEvent(new DragEvent(`dragenter`,{bubbles:!0,cancelable:!0,dataTransfer:n}))}},I=g({setup:e=>{e.show(`home`),e.show(`details`,{key:`a`,subject:`Item A`}),e.toggleExpanded(!0)}}),L={render:()=>l(()=>{let e;return i(`div`,{style:`display: grid; gap: var(--msui-space-3); padding: var(--msui-space-5); max-width: 720px;`,children:[r(`p`,{style:`margin: 0; color: var(--msui-text-muted);`,children:`A page with a viewer in it. Expand fills the page with it; Escape, or the button again, brings it back.`}),r(`div`,{children:r(`button`,{type:`button`,onClick:()=>e?.toggleExpanded(),children:`Expand the viewer`})}),r(f,{options:{mode:`embedded`,fill:`page`,width:`640px`,height:`400px`,setup:t=>{e=t}}})]})})},R=[`Open`,`EmptyStage`,`Folded`,`RailHidden`,`SplitColumn`,`Windows`,`Card`,`Page`,`Modal`,`Busy`,`Compact`,`CompactWindow`,`Embedded`,`ShortRail`,`ResizedPanel`,`HiddenViews`,`Themes`,`FileDrop`,`FileDropOverlay`,`Expanded`,`ExpandedPage`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => s.show('home')
})`,..._.parameters?.docs?.source},description:{story:`The right group open on Home, the rail beside it: the shell as an app starts.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`shellStory({
  empty: true
})`,...v.parameters?.docs?.source},description:{story:`Nothing loaded yet: the stage shows the glass mark (after 700 ms); drop a file on the shell to "load" it.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`shellStory()`,...y.parameters?.docs?.source},description:{story:`Folded to the rail: the main area takes the room; a press on a rail button opens its view.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => s.toggleRail(false)
})`,...b.parameters?.docs?.source},description:{story:`The rail and the docked column hidden: the Mol* star in the main area's corner brings them back.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => {
    s.show('layers');
    s.splitBelow('inspect');
    const lower = findView(s.layout.value, 'inspect')?.group.id;
    if (lower) s.move('settings', {
      kind: 'group',
      id: lower
    });
  }
})`,...x.parameters?.docs?.source},description:{story:`The right column split: Inspect moved below Layers (its ⋯ menu: Split below), Settings into the lower group, its tabs.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => {
    s.show('home');
    s.show('details', {
      key: 'a',
      subject: 'Item A'
    });
    s.show('details', {
      key: 'b',
      subject: 'Item B'
    });
    s.float('inspect');
    const inspect = windowOf(s, 'inspect');
    if (inspect) s.move('help', {
      kind: 'group',
      id: inspect
    });
    s.select('inspect');
    place(s, 'details#a', {
      x: 24,
      y: 24,
      width: 320,
      height: 240
    });
    place(s, 'details#b', {
      x: 360,
      y: 24,
      width: 320,
      height: 240
    });
    place(s, 'inspect', {
      x: 24,
      y: 288,
      width: 340,
      height: 300
    });
  }
})`,...S.parameters?.docs?.source},description:{story:`Views popped out into windows: two instances of a details view side by side, a docked view floated, a window of two tabs.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => s.show('export', {
    section: 'data'
  })
})`,...C.parameters?.docs?.source},description:{story:`A card in the right column's place: Export, its sections from contributors, opened at one.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => s.show('report')
})`,...w.parameters?.docs?.source},description:{story:`A page over the main area.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => s.show('confirm')
})`,...T.parameters?.docs?.source},description:{story:`A modal over the whole shell: Tab stays in it, the rest is inert.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => {
    const busy = new State<ShellBusy | undefined>({
      label: 'Loading 3 files…',
      progress: 0.4,
      cancel: () => busy.set(undefined)
    });
    return story(() => <DemoShell options={{
      busy,
      setup: s => s.show('home')
    }} />);
  }
}`,...E.parameters?.docs?.source},description:{story:`A task holding the app: its progress and Cancel.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`shellStory({
  width: '390px',
  height: '760px',
  setup: s => s.show('layers')
})`,...D.parameters?.docs?.source},description:{story:"Compact (a narrow shell): the views in a bottom sheet, its bar of the `compactBar` views and More.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`shellStory({
  width: '390px',
  height: '760px',
  setup: s => s.show('details', {
    key: 'a'
  })
})`,...O.parameters?.docs?.source},description:{story:`Compact, a window shown: it opens as a card in the sheet.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`shellStory({
  mode: 'embedded',
  width: '760px',
  height: '520px'
})`,...k.parameters?.docs?.source},description:{story:`Embedded (a viewer inside a page): the rail starts hidden; windows open smaller.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`shellStory({
  height: '240px',
  setup: s => s.show('home')
})`,...A.parameters?.docs?.source},description:{story:`A short shell: the rail's buttons step down, and what does not fit goes under More.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => {
    s.show('layers');
    s.resize(RightGroup, 480);
  }
})`,...j.parameters?.docs?.source},description:{story:`The right group widened (its splitter dragged, or arrows on it): Layers at 480px.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...shellStory({
    setup: s => {
      s.show('home');
      s.close('inspect');
      s.close('loading');
    }
  }),
  play: async ({
    canvasElement
  }) => {
    await new Promise(r => setTimeout(r, 50));
    const button = canvasElement.querySelector<HTMLElement>('[data-rail-button][aria-label="Home"]');
    if (!button) return;
    const r = button.getBoundingClientRect();
    button.dispatchEvent(new MouseEvent('contextmenu', {
      bubbles: true,
      cancelable: true,
      clientX: r.left,
      clientY: r.bottom
    }));
  }
}`,...M.parameters?.docs?.source},description:{story:`Hidden views (a rail button's menu: Hide): Inspect and Loading are out of the rail, their places kept. Their menu
(right-click a rail button, or Shift+F10) lists Show Inspect and Show Loading, which bring them back where they were;
Reset layout brings back every one. The story opens Home's menu.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style="display: grid; grid-template-columns: repeat(3, minmax(560px, 1fr)); overflow-x: auto;">
        {['light', 'dark', 'contrast'].map(theme => <div data-msui-theme={theme} style="background: var(--msui-bg); color: var(--msui-text);">
            <DemoShell options={{
        mode: 'desktop',
        height: '100vh',
        setup: s => s.show('layers')
      }} />
          </div>)}
      </div>)
}`,...N.parameters?.docs?.source},description:{story:"The shell in the light, dark and high-contrast themes (`data-msui-theme` on a wrapper), side by side.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => s.show('home')
})`,...P.parameters?.docs?.source},description:{story:"Files dropped anywhere on the shell (`onDropFiles`): drag files from your desktop over it. While a drag carries files,\none overlay says what a drop does (`labels.dropFiles`); a drag of anything else (text, a link) shows nothing.\nDropped, the files go to the app (here, the stage fills and the status names them).",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...shellStory({
    labels: {
      dropFiles: 'Drop structures, sessions or maps to open them'
    },
    dropFormats: 'PDB, mmCIF, BinaryCIF, MOL2, SDF, CCP4, sessions (.molx)'
  }),
  play: async ({
    canvasElement
  }) => {
    await new Promise(r => setTimeout(r, 50));
    const shell = canvasElement.querySelector('[role="application"]');
    if (!shell || typeof DataTransfer !== 'function') return;
    const data = new DataTransfer();
    data.items.add(new File(['data'], 'example.cif'));
    shell.dispatchEvent(new DragEvent('dragenter', {
      bubbles: true,
      cancelable: true,
      dataTransfer: data
    }));
  }
}`,...F.parameters?.docs?.source},description:{story:`The drop overlay as it shows while files are dragged over the shell (a drag started by the story).`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => {
    s.show('home');
    s.show('details', {
      key: 'a',
      subject: 'Item A'
    });
    s.toggleExpanded(true);
  }
})`,...I.parameters?.docs?.source},description:{story:"Expanded (`view.expand`): the main area alone, the rail, the docked column and the windows away (paused); a card or\na page still opens over it. Escape, or showing a docked view, brings the rest back.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    let shell: ShellModel | undefined;
    return <div style="display: grid; gap: var(--msui-space-3); padding: var(--msui-space-5); max-width: 720px;">
          <p style="margin: 0; color: var(--msui-text-muted);">
            A page with a viewer in it. Expand fills the page with it; Escape, or the button again, brings it back.
          </p>
          <div>
            <button type="button" onClick={() => shell?.toggleExpanded()}>
              Expand the viewer
            </button>
          </div>
          <DemoShell options={{
        mode: 'embedded',
        fill: 'page',
        width: '640px',
        height: '400px',
        setup: s => {
          shell = s;
        }
      }} />
        </div>;
  })
}`,...L.parameters?.docs?.source},description:{story:"Expanded with `fill: 'page'`: a shell embedded in a page (here a box in a page of text) fills the page while expanded;\nthe page itself is not changed. The button toggles it.",...L.parameters?.docs?.description}}}})))()}z();export{E as Busy,C as Card,D as Compact,O as CompactWindow,k as Embedded,v as EmptyStage,I as Expanded,L as ExpandedPage,P as FileDrop,F as FileDropOverlay,y as Folded,M as HiddenViews,T as Modal,_ as Open,w as Page,b as RailHidden,j as ResizedPanel,A as ShortRail,x as SplitColumn,N as Themes,S as Windows,R as __namedExportsOrder,h as default};