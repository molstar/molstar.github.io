import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n,t as r}from"./jsx-runtime-DeFC4CPr.js";import{m as i,u as a}from"./layout-nWfw6grk.js";import{c as o,l as s,n as c,s as l}from"./support-CYVrEnc0.js";import{n as u,t as d}from"./demo-CVsie5f-.js";function f(e,t){let n=a(e.layout.value,t);return n?.window?n.group.id:void 0}function p(e,t,n){let r=f(e,t);r&&e.setWindowRect(r,n)}var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{l(),i(),u(),r(),m={title:`Shell/Window`,parameters:{layout:`fullscreen`,docs:{description:{component:`Windows (shell §2): views floating over the main area, never over a docked group. The header drags one, the right
and bottom edges and the corner resize it, a press or focus raises it; ✕ or Escape closes it, a press outside does
not. Each is kept inside the main area. Its ⋯ menu docks it, moves it into another window, moves and resizes it from
the keyboard, and resets its position.`}}}},h=(e={})=>({render:()=>s(()=>t(d,{options:e}))}),g=h({setup:e=>{e.float(`inspect`),p(e,`inspect`,{x:80,y:60,width:340,height:360})}}),_=h({setup:e=>{e.float(`inspect`),e.float(`layers`),e.float(`help`),p(e,`inspect`,{x:40,y:40,width:320,height:300}),p(e,`layers`,{x:120,y:100,width:300,height:300}),p(e,`help`,{x:200,y:160,width:300,height:220})}}),v=h({setup:e=>{e.float(`inspect`);let t=f(e,`inspect`);t&&e.move(`help`,{kind:`group`,id:t}),e.select(`inspect`),p(e,`inspect`,{x:80,y:60,width:360,height:340})}}),y=h({mode:`desktop`,width:`520px`,height:`360px`,setup:e=>{e.float(`inspect`),p(e,`inspect`,{x:360,y:240,width:300,height:220})}}),b=h({setup:e=>{e.show(`details`,{key:`a`,subject:`Item A`}),e.show(`details`,{key:`b`,subject:`Item B`}),p(e,`details#a`,{x:24,y:24,width:340,height:260}),p(e,`details#b`,{x:380,y:24,width:340,height:260})}}),x={name:`Keyboard move and resize`,render:()=>s(()=>n(`div`,{style:`display: grid; grid-template-rows: auto 1fr; height: 100vh;`,children:[t(`div`,{style:o,children:t(c,{children:`Open the window's ⋯ menu and pick Move with the keyboard: arrows move it (Shift: by 16px), Enter or Escape ends. Resize with the keyboard does the same to its size. F6 cycles the main area, the docked group and each window.`})}),t(d,{options:{height:`100%`,setup:e=>{e.float(`inspect`),p(e,`inspect`,{x:120,y:60,width:340,height:300})}}})]}))},S=[`One`,`Stacked`,`Tabs`,`Clamped`,`Instances`,`KeyboardMoveResize`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => {
    s.float('inspect');
    place(s, 'inspect', {
      x: 80,
      y: 60,
      width: 340,
      height: 360
    });
  }
})`,...g.parameters?.docs?.source},description:{story:`One view popped out (Inspect, from its ⋯ menu's Float): a window of one view shows only its title.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => {
    s.float('inspect');
    s.float('layers');
    s.float('help');
    place(s, 'inspect', {
      x: 40,
      y: 40,
      width: 320,
      height: 300
    });
    place(s, 'layers', {
      x: 120,
      y: 100,
      width: 300,
      height: 300
    });
    place(s, 'help', {
      x: 200,
      y: 160,
      width: 300,
      height: 220
    });
  }
})`,..._.parameters?.docs?.source},description:{story:`Several windows stacked: the one pressed last on top (press another to raise it).`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => {
    s.float('inspect');
    const id = windowOf(s, 'inspect');
    if (id) s.move('help', {
      kind: 'group',
      id
    });
    s.select('inspect');
    place(s, 'inspect', {
      x: 80,
      y: 60,
      width: 360,
      height: 340
    });
  }
})`,...v.parameters?.docs?.source},description:{story:`A window of two views: their tabs in its header (a view's ⋯ menu: Move to the … window).`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`shellStory({
  mode: 'desktop',
  width: '520px',
  height: '360px',
  setup: s => {
    s.float('inspect');
    place(s, 'inspect', {
      x: 360,
      y: 240,
      width: 300,
      height: 220
    });
  }
})`,...y.parameters?.docs?.source},description:{story:`A small main area (480 × 360): a window put past its bottom-right corner is clamped back into it, its header
reachable; a main area smaller than a window shrinks it to fit. Resize the story's frame to see it follow.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`shellStory({
  setup: s => {
    s.show('details', {
      key: 'a',
      subject: 'Item A'
    });
    s.show('details', {
      key: 'b',
      subject: 'Item B'
    });
    place(s, 'details#a', {
      x: 24,
      y: 24,
      width: 340,
      height: 260
    });
    place(s, 'details#b', {
      x: 380,
      y: 24,
      width: 340,
      height: 260
    });
  }
})`,...b.parameters?.docs?.source},description:{story:"Two instances of one view (`instances: 'many'`, opened by a key with a subject): two details views side by side.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Keyboard move and resize',
  render: () => story(() => <div style="display: grid; grid-template-rows: auto 1fr; height: 100vh;">
        <div style={page}>
          <Note>
            Open the window's ⋯ menu and pick Move with the keyboard: arrows move it (Shift: by 16px), Enter or Escape
            ends. Resize with the keyboard does the same to its size. F6 cycles the main area, the docked group and each
            window.
          </Note>
        </div>
        <DemoShell options={{
      height: '100%',
      setup: s => {
        s.float('inspect');
        place(s, 'inspect', {
          x: 120,
          y: 60,
          width: 340,
          height: 300
        });
      }
    }} />
      </div>)
}`,...x.parameters?.docs?.source},description:{story:`Move and resize from the keyboard: the window's ⋯ menu → Move with the keyboard (or Resize with the keyboard). The
window is outlined while it adjusts; arrows move or resize it by 4px, Shift+arrows by 16, Enter or Escape ends. The
mode is the window's own (not in the model), so this story opens the window and leaves the menu to you; Reset
position centers it again.`,...x.parameters?.docs?.description}}}})))()}C();export{y as Clamped,b as Instances,x as KeyboardMoveResize,g as One,_ as Stacked,v as Tabs,S as __namedExportsOrder,m as default};