import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{lt as t,s as n}from"./registry-CwTs2_wf.js";import{n as r,t as i}from"./icon-BU2fdh5s.js";import{n as a,r as o,t as s}from"./jsx-runtime-DeFC4CPr.js";import{n as c,t as l}from"./tooltip-BbqNqSrv.js";import{l as u,s as d}from"./support-CYVrEnc0.js";var f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),d(),r(),l(),s(),f={title:`Components/Tooltip`},p=`display: grid; gap: var(--msui-space-3); width: 300px; padding: var(--msui-space-3) var(--msui-space-3) 48px; background: var(--msui-surface); color: var(--msui-text); font-size: var(--msui-text-sm);`,m=`display: flex; gap: var(--msui-space-2); align-items: center; justify-content: center; padding: var(--msui-space-5) 0;`,h=`color: var(--msui-text-muted);`,g=e=>t(c(e)),_=`display: grid; place-items: center; width: 28px; height: 28px; border-radius: var(--msui-radius-md); background: var(--msui-control); color: var(--msui-text);`,v={render:()=>u(()=>o(`div`,{style:p,ref:g,children:[o(`div`,{role:`toolbar`,"aria-label":`Sides`,style:m,children:[a(`button`,{type:`button`,style:_,"aria-label":`Refresh`,"data-tip":`Bottom (default)`,children:a(i,{name:`refresh-cw`})}),a(`button`,{type:`button`,style:_,"aria-label":`Add`,"data-tip":`Left`,"data-tip-side":`left`,children:a(i,{name:`plus`})}),a(`button`,{type:`button`,style:_,"aria-label":`Remove`,"data-tip":`Top`,"data-tip-side":`top`,children:a(i,{name:`trash-2`})})]}),a(`span`,{style:h,children:`Shown after a short rest; moving to a neighbour in the toolbar switches at once.`})]}))},y={render:()=>u(()=>o(`div`,{style:p,ref:g,children:[a(`span`,{"data-tip-overflow":!0,style:`display: block; width: 120px; overflow: hidden; white-space: nowrap; mask-image: linear-gradient(to right, #000 calc(100% - 20px), transparent)`,children:`A long label that does not fit`}),a(`span`,{"data-tip-overflow":!0,style:`display: block; width: 120px; overflow: hidden; white-space: nowrap; mask-image: linear-gradient(to right, #000 calc(100% - 20px), transparent)`,children:`Fits`}),a(`span`,{style:h,children:`Only the first one is cut off, so only it has a tooltip.`})]}))},b=`display: block; padding: var(--msui-space-1) var(--msui-space-2); border-radius: var(--msui-radius-md); background: var(--msui-control);`,x={render:()=>u(()=>o(`div`,{style:p,ref:g,children:[o(`div`,{role:`toolbar`,"aria-label":`Tools`,style:m,children:[a(`button`,{type:`button`,style:_,"aria-label":`Refresh`,"data-tip":`Refresh`,children:a(i,{name:`refresh-cw`})}),a(`button`,{type:`button`,style:_,"aria-label":`Add`,"data-tip":`Add`,children:a(i,{name:`plus`})}),a(`button`,{type:`button`,style:_,"aria-label":`Remove`,"data-tip":`Remove`,children:a(i,{name:`trash-2`})})]}),a(`span`,{style:h,children:`Rest on one, then sweep along: the others show at once.`})]}))},S={render:()=>u(()=>o(`div`,{style:p,ref:g,children:[o(`div`,{role:`tree`,"aria-label":`Entries`,style:`display: grid; gap: var(--msui-space-1)`,children:[a(`div`,{role:`treeitem`,tabIndex:0,style:b,"data-tip":`Structure 1cbs`,children:`1cbs`}),a(`div`,{role:`treeitem`,tabIndex:-1,style:b,"data-tip":`Polymer chain A`,children:`Chain A`}),a(`div`,{role:`treeitem`,tabIndex:-1,style:b,"data-tip":`Ligand REA`,children:`Ligand`})]}),a(`span`,{style:h,children:`Rest on a row, then move to the next: it shows at once.`})]}))},C={render:()=>u(()=>o(`div`,{style:`${p}; grid-template-columns: auto 1fr; align-items: start`,ref:g,children:[o(`div`,{role:`toolbar`,"aria-label":`Tools`,style:`display: grid; gap: var(--msui-space-2)`,children:[a(`button`,{type:`button`,style:_,"aria-label":`Refresh`,"data-tip":`Refresh`,"data-tip-side":`right`,children:a(i,{name:`refresh-cw`})}),a(`button`,{type:`button`,style:_,"aria-label":`Add`,"data-tip":`Add`,"data-tip-side":`right`,children:a(i,{name:`plus`})})]}),o(`ul`,{style:`display: grid; gap: var(--msui-space-1); margin: 0; padding: 0; list-style: none`,children:[a(`li`,{style:b,"data-tip":`First row`,children:`First`}),a(`li`,{style:b,"data-tip":`Second row`,children:`Second`}),a(`li`,{style:b,"data-tip":`Third row`,children:`Third`})]})]}))},w=[`Sides`,`Overflow`,`Toolbar`,`Tree`,`ToolbarBesideList`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={panel} ref={tips}>
        <div role="toolbar" aria-label="Sides" style={row}>
          <button type="button" style={iconButton} aria-label="Refresh" data-tip="Bottom (default)">
            <Icon name="refresh-cw" />
          </button>
          <button type="button" style={iconButton} aria-label="Add" data-tip="Left" data-tip-side="left">
            <Icon name="plus" />
          </button>
          <button type="button" style={iconButton} aria-label="Remove" data-tip="Top" data-tip-side="top">
            <Icon name="trash-2" />
          </button>
        </div>
        <span style={muted}>Shown after a short rest; moving to a neighbour in the toolbar switches at once.</span>
      </div>)
}`,...v.parameters?.docs?.source},description:{story:"Icon buttons with `data-tip`, placed by `data-tip-side`: bottom (the default), left and top. Hover or focus one.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={panel} ref={tips}>
        <span data-tip-overflow style="display: block; width: 120px; overflow: hidden; white-space: nowrap; mask-image: linear-gradient(to right, #000 calc(100% - 20px), transparent)">
          A long label that does not fit
        </span>
        <span data-tip-overflow style="display: block; width: 120px; overflow: hidden; white-space: nowrap; mask-image: linear-gradient(to right, #000 calc(100% - 20px), transparent)">
          Fits
        </span>
        <span style={muted}>Only the first one is cut off, so only it has a tooltip.</span>
      </div>)
}`,...y.parameters?.docs?.source},description:{story:"`data-tip-overflow`: a label shows its own text as a tooltip, only while it is cut off.",...y.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={panel} ref={tips}>
        <div role="toolbar" aria-label="Tools" style={row}>
          <button type="button" style={iconButton} aria-label="Refresh" data-tip="Refresh">
            <Icon name="refresh-cw" />
          </button>
          <button type="button" style={iconButton} aria-label="Add" data-tip="Add">
            <Icon name="plus" />
          </button>
          <button type="button" style={iconButton} aria-label="Remove" data-tip="Remove">
            <Icon name="trash-2" />
          </button>
        </div>
        <span style={muted}>Rest on one, then sweep along: the others show at once.</span>
      </div>)
}`,...x.parameters?.docs?.source},description:{story:`A toolbar is a tooltip group: after the first tip, the next button's shows at once; the first one waits.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={panel} ref={tips}>
        <div role="tree" aria-label="Entries" style="display: grid; gap: var(--msui-space-1)">
          <div role="treeitem" tabIndex={0} style={item} data-tip="Structure 1cbs">
            1cbs
          </div>
          <div role="treeitem" tabIndex={-1} style={item} data-tip="Polymer chain A">
            Chain A
          </div>
          <div role="treeitem" tabIndex={-1} style={item} data-tip="Ligand REA">
            Ligand
          </div>
        </div>
        <span style={muted}>Rest on a row, then move to the next: it shows at once.</span>
      </div>)
}`,...S.parameters?.docs?.source},description:{story:`A tree's rows are a group: moving between rows shows each tip at once.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={\`\${panel}; grid-template-columns: auto 1fr; align-items: start\`} ref={tips}>
        <div role="toolbar" aria-label="Tools" style="display: grid; gap: var(--msui-space-2)">
          <button type="button" style={iconButton} aria-label="Refresh" data-tip="Refresh" data-tip-side="right">
            <Icon name="refresh-cw" />
          </button>
          <button type="button" style={iconButton} aria-label="Add" data-tip="Add" data-tip-side="right">
            <Icon name="plus" />
          </button>
        </div>
        <ul style="display: grid; gap: var(--msui-space-1); margin: 0; padding: 0; list-style: none">
          <li style={item} data-tip="First row">
            First
          </li>
          <li style={item} data-tip="Second row">
            Second
          </li>
          <li style={item} data-tip="Third row">
            Third
          </li>
        </ul>
      </div>)
}`,...C.parameters?.docs?.source},description:{story:`A toolbar beside a list: two groups. Moving from a toolbar button to a list row (or back) waits again; within each
group the tips follow the pointer.`,...C.parameters?.docs?.description}}}})))()}T();export{y as Overflow,v as Sides,x as Toolbar,C as ToolbarBesideList,S as Tree,w as __namedExportsOrder,f as default};