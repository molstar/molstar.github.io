import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{B as r,s as i}from"./registry-CwTs2_wf.js";import{n as a,r as o}from"./state-C4ROSwJx.js";import{n as s,t as c}from"./icon-BU2fdh5s.js";import{n as l,r as u,t as d}from"./jsx-runtime-DeFC4CPr.js";import{n as f,r as p,t as m}from"./drag-to-reorder-BP1jCdId.js";import{c as h,l as g,n as _,s as v}from"./support-CYVrEnc0.js";function y(e,t,n){let r=e.filter(e=>e!==t);return r.splice(n,0,t),r}function b(e){let{rows:t}=e,n;return l(`div`,{class:`msui-surface story-reorder-list`,ref:r=>{n=r,e.gesture===`attached`&&p(r,`[data-grip]`,(e,n)=>t.set(y(t.value,e,n)))},children:l(r,{each:t.asReadonly,by:e=>e,children:r=>u(`div`,{class:`msui-row`,"data-id":r,children:[l(`span`,{class:`msui-slot story-reorder-grip`,"data-grip":``,"aria-hidden":`true`,onPointerDown:e.gesture===`press`?e=>m(e,n,r,e=>t.set(y(t.value,r,e))):void 0,children:l(c,{name:`grip-vertical`})}),l(`span`,{children:r})]})})})}var x,S,C,w,T,E;function D(){return(D=e((()=>{n(),v(),i(),a(),s(),f(),d(),x={title:`Components/Drag to reorder`},S=`
.story-reorder-list { width: 280px; }
.story-reorder-list > [data-id] { position: relative; }
.story-reorder-list > [data-id]:hover { background: var(--msui-control-hover); }
.story-reorder-grip { cursor: grab; touch-action: none; color: var(--msui-text-subtle); }
`,C=[`Overview`,`Binding site`,`Ligand`,`Surface`,`Final`],w={render:()=>g(()=>{let e=o(C);return u(`div`,{style:h,children:[l(`style`,{children:S}),l(b,{rows:e,gesture:`attached`}),u(_,{children:[`order: `,t(e.asReadonly,e=>e.join(`, `))]})]})})},T={render:()=>g(()=>{let e=o(C);return u(`div`,{style:h,children:[l(`style`,{children:S}),l(b,{rows:e,gesture:`press`}),u(_,{children:[`order: `,t(e.asReadonly,e=>e.join(`, `))]})]})})},E=[`List`,`OnPress`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const rows = state<readonly string[]>(initial);
    return <div style={page}>
          <style>{css}</style>
          <Rows rows={rows} gesture="attached" />
          <Note>order: {derive(rows.asReadonly, r => r.join(', '))}</Note>
        </div>;
  })
}`,...w.parameters?.docs?.source},description:{story:"Rows moved by their grip (`reorderRows`, attached once with the list): the row fades, a line shows where it lands; a\ngrip shows on its row's hover.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const rows = state<readonly string[]>(initial);
    return <div style={page}>
          <style>{css}</style>
          <Rows rows={rows} gesture="press" />
          <Note>order: {derive(rows.asReadonly, r => r.join(', '))}</Note>
        </div>;
  })
}`,...T.parameters?.docs?.source},description:{story:"The same with `dragToReorder` called on each grip's press (outside a component).",...T.parameters?.docs?.description}}}})))()}D();export{w as List,T as OnPress,E as __namedExportsOrder,x as default};