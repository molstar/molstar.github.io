import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{H as r,J as i,s as a}from"./registry-CwTs2_wf.js";import{i as o,n as s}from"./button-DQVqugRL.js";import{n as c,r as l,t as u}from"./jsx-runtime-DeFC4CPr.js";import{i as d,r as f}from"./glass-mark-DPPErCzD.js";import{n as p,t as m}from"./glass-wordmark-Bszc9wHp.js";import{l as h,s as g}from"./support-CYVrEnc0.js";function _(e){return l(`div`,{style:S,children:[e.children,c(`span`,{style:C,children:e.label})]})}function v(e){return l(`div`,{"data-msui-theme":e.theme,class:`msui-surface`,style:`gap: var(--msui-space-3); padding: var(--msui-space-5);`,children:[c(`span`,{style:C,children:`The wordmark at 1×, 2× and 3× (live): hover it for the logo's colors`}),l(`div`,{style:`display: flex; gap: var(--msui-space-6); align-items: end; flex-wrap: wrap`,children:[c(f,{}),c(f,{scale:2}),c(f,{scale:3,live:!0})]})]})}function y(e){let n=new t(1);return l(`div`,{"data-msui-theme":e.theme,class:`msui-surface`,style:`gap: var(--msui-space-4); padding: var(--msui-space-6);`,children:[c(`span`,{style:C,children:`The wordmark as glass at 1×, 2× and 3×: it assembles as it shows; the pieces lean under the pointer; a press shatters it and it snaps back. At rest it draws nothing.`}),c(`div`,{style:`display: flex; gap: var(--msui-space-6); align-items: center; flex-wrap: wrap; min-height: 96px;`,children:c(r,{when:n,children:()=>l(i,{children:[c(m,{}),c(m,{scale:2}),c(m,{scale:3})]})})}),c(`div`,{children:c(s,{size:`sm`,onClick:()=>n.set(n.value+1),children:`Show again`})})]})}var b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{g(),n(),a(),o(),p(),d(),u(),b={title:`Brand`},x=`display: flex; gap: var(--msui-space-6); align-items: center; flex-wrap: wrap; padding: var(--msui-space-6); background: var(--msui-bg); color: var(--msui-text);`,S=`display: grid; gap: var(--msui-space-3); justify-items: start;`,C=`color: var(--msui-text-muted);`,w={render:()=>h(()=>l(`div`,{style:`display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: var(--msui-space-5); padding: var(--msui-space-5)`,children:[c(v,{theme:`light`}),c(v,{theme:`dark`})]}))},T={render:()=>h(()=>l(`div`,{style:x,children:[c(_,{label:`rare`,children:c(f,{flash:`rare`})}),c(_,{label:`often`,children:c(f,{flash:`often`})}),c(_,{label:`reveal`,children:c(f,{flash:`reveal`})})]}))},E={render:()=>h(()=>l(`div`,{children:[c(`div`,{style:x,children:c(_,{label:`on the background`,children:c(f,{scale:3,flash:`reveal`,live:!0})})}),c(`div`,{style:x,"data-msui-theme":`dark`,children:c(_,{label:`on a dark theme`,children:c(f,{scale:3,flash:`reveal`,live:!0})})})]}))},D={render:()=>h(()=>l(`div`,{style:`display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: var(--msui-space-5); padding: var(--msui-space-5)`,children:[c(y,{theme:`light`}),c(y,{theme:`dark`})]}))},O=[`Logo`,`Flash`,`Live`,`Glass`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: var(--msui-space-5); padding: var(--msui-space-5)">
        <LogoPanel theme="light" />
        <LogoPanel theme="dark" />
      </div>)
}`,...w.parameters?.docs?.source},description:{story:`The Mol* wordmark, outlined in the text color, on a light and a dark theme.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={surface}>
        <Labelled label="rare">
          <MolstarWordmark flash="rare" />
        </Labelled>
        <Labelled label="often">
          <MolstarWordmark flash="often" />
        </Labelled>
        <Labelled label="reveal">
          <MolstarWordmark flash="reveal" />
        </Labelled>
      </div>)
}`,...T.parameters?.docs?.source},description:{story:`The flash of the logo's colors: now and then (rare, a heading), often, or wiped in once and kept (reveal).`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div>
        <div style={surface}>
          <Labelled label="on the background">
            <MolstarWordmark scale={3} flash="reveal" live />
          </Labelled>
        </div>
        <div style={surface} data-msui-theme="dark">
          <Labelled label="on a dark theme">
            <MolstarWordmark scale={3} flash="reveal" live />
          </Labelled>
        </div>
      </div>)
}`,...E.parameters?.docs?.source},description:{story:`Alive under the pointer (an empty canvas): move across it, on the background and on a dark theme.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: var(--msui-space-5); padding: var(--msui-space-5)">
        <GlassPanel theme="light" />
        <GlassPanel theme="dark" />
      </div>)
}`,...D.parameters?.docs?.source},description:{story:`The glass wordmark (a view's heading, the shell's Home): on a light and a dark theme.`,...D.parameters?.docs?.description}}}})))()}k();export{T as Flash,D as Glass,E as Live,w as Logo,O as __namedExportsOrder,b as default};