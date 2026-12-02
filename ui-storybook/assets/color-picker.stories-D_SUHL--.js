import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{lt as r,s as i}from"./registry-CwTs2_wf.js";import{n as a,r as o}from"./state-C4ROSwJx.js";import{n as s,r as c,t as l}from"./jsx-runtime-DeFC4CPr.js";import{i as u,n as d,r as f,t as p}from"./color-picker-CU52cS14.js";import{n as m,t as h}from"./tooltip-BbqNqSrv.js";import{l as g,s as _}from"./support-CYVrEnc0.js";var v,y,b;function x(){return(x=e((()=>{n(),i(),_(),a(),h(),u(),l(),v={title:`Components/Color picker`},y={render:()=>g(()=>{let e=o(37119);return s(`div`,{ref:e=>r(m(e)),class:`msui-surface`,style:`width: 320px; margin: var(--msui-space-4);`,children:c(`div`,{class:`msui-form`,children:[s(`span`,{class:`msui-label`,children:`Color`}),c(`span`,{class:`msui-value`,style:`display: flex; align-items: center; gap: var(--msui-icon-gap);`,children:[s(`span`,{style:{width:`var(--msui-icon)`,height:`var(--msui-icon)`,borderRadius:`var(--msui-radius-sm)`,background:t(e,d)}}),t(e,f)]}),s(`div`,{style:`grid-column: 1 / -1;`,children:s(p,{value:e,onChange:t=>e.set(t)})})]})})})},b=[`InAForm`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const color = state(0x0090ff);
    return <div ref={(el: HTMLElement) => onCleanup(installTooltips(el))} class="msui-surface" style="width: 320px; margin: var(--msui-space-4);">
          <div class="msui-form">
            <span class="msui-label">Color</span>
            <span class="msui-value" style="display: flex; align-items: center; gap: var(--msui-icon-gap);">
              <span style={{
            width: 'var(--msui-icon)',
            height: 'var(--msui-icon)',
            borderRadius: 'var(--msui-radius-sm)',
            background: derive(color, colorToHex)
          }} />
              {derive(color, colorToRgb)}
            </span>
            <div style="grid-column: 1 / -1;">
              <ColorPicker value={color} onChange={c => color.set(c)} />
            </div>
          </div>
        </div>;
  })
}`,...y.parameters?.docs?.source},description:{story:`In a form, under its row (as a select's options open): the smooth palette to click or drag, the palette's hues, the
weights of the color picked, and a field that takes a color as people write one.`,...y.parameters?.docs?.description}}}})))()}x();export{y as InAForm,b as __namedExportsOrder,v as default};