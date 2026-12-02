import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,n as r,o as i,r as a,t as o}from"./icon-BU2fdh5s.js";import{n as s,r as c,t as l}from"./jsx-runtime-DeFC4CPr.js";import{i as u,l as d,n as f,s as p,t as m}from"./support-CYVrEnc0.js";function h(e){return s(`div`,{style:v,children:e.names.map(e=>c(`div`,{style:y,title:e,children:[c(`div`,{style:b,children:[s(o,{name:e,size:16}),s(o,{name:e,size:24})]}),s(`span`,{style:x,children:e})]}))})}function g(e){return c(`div`,{style:`display: grid; width: max-content; max-width: 100%; overflow-x: auto;`,children:[T.map(t=>c(`div`,{style:O,children:[s(`span`,{style:k,class:`msui-num`,children:t}),e.names.map(e=>s(`span`,{style:D,title:`${e} ${t}px`,children:s(o,{name:e,size:t})}))]})),c(`div`,{style:O,children:[s(`span`,{style:k,class:`msui-num`,children:`36`}),e.names.map(e=>s(`span`,{style:`display: grid; place-items: center; width: 40px; height: 44px;`,title:e,children:s(`span`,{style:`display: block; width: 36px; height: 36px; outline: 1px dashed var(--msui-line); outline-offset: -3px; background: linear-gradient(var(--msui-line), var(--msui-line)) center / 100% 1px no-repeat, linear-gradient(var(--msui-line), var(--msui-line)) center / 1px 100% no-repeat;`,children:s(o,{name:e,size:36})})}))]}),c(`div`,{style:`display: flex; padding-top: var(--msui-space-1);`,children:[s(`span`,{style:k}),e.names.map(e=>s(`span`,{style:`width: 40px; height: 64px; position: relative;`,children:s(`span`,{style:`position: absolute; left: 50%; top: 0; transform: rotate(45deg); transform-origin: left top; white-space: nowrap; font-size: var(--msui-text-xs); color: var(--msui-text-muted);`,children:e})}))]})]})}var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{p(),i(),r(),n(),l(),_={title:`Components/Icon`},v=`display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: var(--msui-space-1); padding: var(--msui-space-3);`,y=`display: flex; flex-direction: column; align-items: center; gap: var(--msui-space-1); padding: var(--msui-space-2); border: 1px solid var(--msui-line); border-radius: var(--msui-radius-md); color: var(--msui-text); background: var(--msui-surface);`,b=`display: flex; align-items: center; gap: var(--msui-space-2);`,x=`font-size: var(--msui-text-xs); color: var(--msui-text-muted); text-align: center; word-break: break-all;`,S=`margin: 0; padding: var(--msui-space-3) var(--msui-space-3) 0; color: var(--msui-text); font-size: var(--msui-text-sm);`,C={render:()=>d(()=>c(`div`,{children:[c(`h3`,{style:S,children:[`Molecular (`,Object.keys(a).length,`)`]}),s(h,{names:Object.keys(a)}),c(`h3`,{style:S,children:[`Lucide (`,Object.keys(t).length,`)`]}),s(h,{names:Object.keys(t)})]}))},w={render:()=>d(()=>c(`div`,{style:`${b} padding: var(--msui-space-3); color: var(--msui-accent);`,children:[s(o,{name:`eye`,label:`Visible`}),s(o,{name:`cartoon`,size:32,label:`Cartoon representation`}),s(`span`,{style:`color: var(--msui-danger)`,children:s(o,{name:`triangle-alert`,size:20})})]}))},T=[12,16,20],E=[[`Representation types, as the type strip shows them`,[`cartoon`,`ball-and-stick`,`spacefill`,`surface`,`worm`]],[`Volume types, as the Show as strip shows them`,[`surface`,`cloud`,`volume-slice`,`volume`]],[`Scene tree kinds`,[`structure`,`ligand`,`cartoon`,`measure-distance`]],[`Lucide neighbours`,[`layers`,`eye`,`ruler`,`box`,`square`,`circle`]],[`Molecular`,Object.keys(a)]],D=`display: grid; place-items: center; width: 40px; height: 24px;`,O=`display: flex; align-items: center; border-bottom: 1px solid var(--msui-line); min-height: var(--msui-row);`,k=`width: 32px; font-size: var(--msui-text-xs); color: var(--msui-text-muted);`,A={render:()=>d(()=>s(u,{children:()=>c(`div`,{style:`display: grid; gap: var(--msui-space-2); align-content: start;`,children:[s(f,{children:`Each glyph drawn to Lucide's optical size: about 18 of 24 units for a compact shape, more for a round one.`}),E.map(([e,t])=>c(`div`,{style:`display: grid; gap: var(--msui-space-1);`,children:[s(m,{children:e}),s(g,{names:t})]}))]})}))},j=`<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/><rect x="6" y="6" width="3" height="3"/><rect x="15" y="15" width="3" height="3"/>`,M={render:()=>d(()=>s(u,{children:()=>c(`div`,{style:`display: grid; gap: var(--msui-space-2); align-content: start;`,children:[s(f,{children:`An icon is a name of the set or a glyph: markup that starts with <.`}),[12,16,20,36].map(e=>c(`div`,{style:`${b} color: var(--msui-text);`,children:[s(`span`,{style:k,class:`msui-num`,children:e}),s(o,{name:j,size:e}),s(o,{name:`layout-grid`,size:e}),s(o,{name:`panel-right`,size:e})]}))]})}))},N=[`All`,`Labelled`,`ContactSheet`,`CallersGlyph`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div>
        <h3 style={heading}>Molecular ({Object.keys(MolecularIcons).length})</h3>
        <Gallery names={Object.keys(MolecularIcons) as IconName[]} />
        <h3 style={heading}>Lucide ({Object.keys(LucideIcons).length})</h3>
        <Gallery names={Object.keys(LucideIcons) as IconName[]} />
      </div>)
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={\`\${sizes} padding: var(--msui-space-3); color: var(--msui-accent);\`}>
        <Icon name="eye" label="Visible" />
        <Icon name="cartoon" size={32} label="Cartoon representation" />
        <span style="color: var(--msui-danger)">
          <Icon name="triangle-alert" size={20} />
        </span>
      </div>)
}`,...w.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <ThemePair>
        {() => <div style="display: grid; gap: var(--msui-space-2); align-content: start;">
            <Note>
              Each glyph drawn to Lucide's optical size: about 18 of 24 units for a compact shape, more for a round one.
            </Note>
            {SheetGroups.map(([title, names]) => <div style="display: grid; gap: var(--msui-space-1);">
                <Heading>{title}</Heading>
                <Sheet names={names} />
              </div>)}
          </div>}
      </ThemePair>)
}`,...A.parameters?.docs?.source},description:{story:`A contact sheet for the glyphs' optical size: the molecular glyphs beside Lucide neighbours at the three role sizes
(styles §4.1), on rows, in both themes; the 36px row draws Lucide's live area (the grid less its 2-unit padding)
dashed, with the centre lines.`,...A.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <ThemePair>
        {() => <div style="display: grid; gap: var(--msui-space-2); align-content: start;">
            <Note>An icon is a name of the set or a glyph: markup that starts with &lt;.</Note>
            {[12, 16, 20, 36].map(size => <div style={\`\${sizes} color: var(--msui-text);\`}>
                <span style={sheetSize} class="msui-num">
                  {size}
                </span>
                <Icon name={Sample} size={size} />
                <Icon name="layout-grid" size={size} />
                <Icon name="panel-right" size={size} />
              </div>)}
          </div>}
      </ThemePair>)
}`,...M.parameters?.docs?.source}}}})))()}P();export{C as All,M as CallersGlyph,A as ContactSheet,w as Labelled,N as __namedExportsOrder,_ as default};