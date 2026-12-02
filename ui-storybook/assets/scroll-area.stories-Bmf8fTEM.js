import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n,t as r}from"./jsx-runtime-DeFC4CPr.js";import{n as i,t as a}from"./scroll-area-KdMmLTEB.js";import{l as o,s}from"./support-CYVrEnc0.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{s(),i(),r(),c={title:`Components/Scroll area`},l=`display: grid; grid-template-columns: repeat(auto-fill, 260px); gap: var(--msui-space-3); padding: var(--msui-space-3); background: var(--msui-surface); color: var(--msui-text); font-size: var(--msui-text-sm);`,u=`color: var(--msui-text-muted); font-size: var(--msui-text-xs); margin: 0 0 var(--msui-space-1);`,d=`display: flex; justify-content: space-between; height: 26px; align-items: center; padding: 0 var(--msui-space-2);`,f=e=>Array.from({length:e},(e,t)=>n(`div`,{style:d,children:[n(`span`,{children:[`Snapshot `,t+1]}),n(`span`,{style:`color: var(--msui-text-subtle)`,children:[`#`,t+1]})]})),p={render:()=>o(()=>n(`div`,{style:l,children:[n(`section`,{children:[t(`p`,{style:u,children:`A long list, at a fixed height`}),t(`div`,{style:`display: grid; height: 240px`,children:t(a,{"aria-label":`Long list`,children:f(40)})})]}),n(`section`,{children:[t(`p`,{style:u,children:`Short: nothing overflows, no bar, no fade`}),t(a,{"aria-label":`Short list`,children:f(4)})]}),n(`section`,{children:[t(`p`,{style:u,children:`On its own surface (the surface does not fade, its content does)`}),t(`div`,{style:`display: flex; flex-direction: column; max-height: 200px; border-radius: var(--msui-radius-md); background: var(--msui-surface-sunken); box-shadow: inset 0 0 0 1px var(--msui-line);`,children:t(a,{"aria-label":`On a surface`,children:f(20)})})]}),n(`section`,{children:[t(`p`,{style:u,children:`Across (wide content)`}),t(a,{axis:`x`,"aria-label":`Wide`,children:t(`div`,{style:`display: flex; gap: var(--msui-space-1); padding: var(--msui-space-1)`,children:Array.from({length:30},(e,n)=>t(`span`,{style:`flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: var(--msui-radius-md); background: var(--msui-control)`,children:n+1}))})})]})]}))},m=[`Areas`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={panel}>
        <section>
          <p style={caption}>A long list, at a fixed height</p>
          <div style="display: grid; height: 240px">
            <ScrollArea aria-label="Long list">{rows(40)}</ScrollArea>
          </div>
        </section>
        <section>
          <p style={caption}>Short: nothing overflows, no bar, no fade</p>
          <ScrollArea aria-label="Short list">{rows(4)}</ScrollArea>
        </section>
        <section>
          <p style={caption}>On its own surface (the surface does not fade, its content does)</p>
          <div style="display: flex; flex-direction: column; max-height: 200px; border-radius: var(--msui-radius-md); background: var(--msui-surface-sunken); box-shadow: inset 0 0 0 1px var(--msui-line);">
            <ScrollArea aria-label="On a surface">{rows(20)}</ScrollArea>
          </div>
        </section>
        <section>
          <p style={caption}>Across (wide content)</p>
          <ScrollArea axis="x" aria-label="Wide">
            <div style="display: flex; gap: var(--msui-space-1); padding: var(--msui-space-1)">
              {Array.from({
            length: 30
          }, (_, i) => <span style="flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: var(--msui-radius-md); background: var(--msui-control)">
                  {i + 1}
                </span>)}
            </div>
          </ScrollArea>
        </section>
      </div>)
}`,...p.parameters?.docs?.source},description:{story:`Scrolling areas: overlay bars (shown on hover and while scrolling, hidden when nothing overflows; drag the thumb or
press the track), and edges that fade where there is more to scroll.`,...p.parameters?.docs?.description}}}})))()}h();export{p as Areas,m as __namedExportsOrder,c as default};