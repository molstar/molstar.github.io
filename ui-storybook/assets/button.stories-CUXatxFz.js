import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{n as r,r as i}from"./state-C4ROSwJx.js";import{n as a,t as o}from"./icon-BU2fdh5s.js";import{i as s,n as c}from"./button-DQVqugRL.js";import{n as l,r as u,t as d}from"./jsx-runtime-DeFC4CPr.js";import{l as f,s as p}from"./support-CYVrEnc0.js";var m,h,g,_;function v(){return(v=e((()=>{p(),r(),a(),s(),n(),d(),m={title:`Components/Button`},h=`display: flex; gap: var(--msui-space-2); align-items: center; flex-wrap: wrap;`,g={render:()=>f(()=>{let e=i(!1);return u(`div`,{style:`display: grid; gap: var(--msui-space-3); padding: var(--msui-space-4)`,children:[u(`div`,{style:h,children:[l(c,{children:`Default`}),l(c,{variant:`primary`,children:`Apply`}),l(c,{variant:`ghost`,children:`Ghost`}),l(c,{variant:`danger`,children:`Remove`}),l(c,{disabled:!0,children:`Disabled`})]}),u(`div`,{style:h,children:[l(c,{size:`sm`,children:`Small`}),l(c,{size:`sm`,variant:`primary`,children:`Small primary`}),l(c,{size:`xs`,children:`Extra small`}),l(c,{icon:l(o,{name:`refresh-cw`}),children:`With icon`}),l(c,{icon:l(o,{name:`plus`}),title:`Icon only`}),l(c,{icon:l(o,{name:`trash-2`}),size:`sm`,title:`Small icon only`,variant:`ghost`}),l(c,{icon:l(o,{name:`refresh-cw`}),size:`xs`,title:`Extra small icon only`,variant:`ghost`})]}),l(`div`,{style:`width: 300px`,children:l(c,{block:!0,variant:`primary`,children:`Block`})}),u(`div`,{style:h,children:[l(c,{pressed:e,onClick:()=>e.set(!e.value),children:`Toggle`}),u(`span`,{children:[`pressed: `,t(e.asReadonly,String)]})]})]})})},_=[`Variants`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const pressed = state(false);
    return <div style="display: grid; gap: var(--msui-space-3); padding: var(--msui-space-4)">
          <div style={row}>
            <Button>Default</Button>
            <Button variant="primary">Apply</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Remove</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div style={row}>
            <Button size="sm">Small</Button>
            <Button size="sm" variant="primary">
              Small primary
            </Button>
            <Button size="xs">Extra small</Button>
            <Button icon={<Icon name="refresh-cw" />}>With icon</Button>
            <Button icon={<Icon name="plus" />} title="Icon only" />
            <Button icon={<Icon name="trash-2" />} size="sm" title="Small icon only" variant="ghost" />
            <Button icon={<Icon name="refresh-cw" />} size="xs" title="Extra small icon only" variant="ghost" />
          </div>
          <div style="width: 300px">
            <Button block variant="primary">
              Block
            </Button>
          </div>
          <div style={row}>
            <Button pressed={pressed} onClick={() => pressed.set(!pressed.value)}>
              Toggle
            </Button>
            <span>pressed: {derive(pressed.asReadonly, String)}</span>
          </div>
        </div>;
  })
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Variants,_ as __namedExportsOrder,m as default};