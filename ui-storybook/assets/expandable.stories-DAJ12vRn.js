import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./param-definition-BKZBiBLv.js";import{n as r,t as i}from"./params-form-Okq4NrQz.js";import{lt as a,s as o}from"./registry-CwTs2_wf.js";import{n as s,r as c}from"./state-C4ROSwJx.js";import{i as l,n as u}from"./button-DQVqugRL.js";import{n as d,r as f,t as p}from"./jsx-runtime-DeFC4CPr.js";import{i as m,r as h}from"./params-form-Cq6WLdXL.js";import{n as g,t as _}from"./action-footer-ZQh6Mths.js";import{n as v,t as y}from"./tooltip-BbqNqSrv.js";import{n as b,r as x,t as S}from"./expandable-Bgh7zUFO.js";import{i as C,l as w,s as T,t as E}from"./support-CYVrEnc0.js";function D(e){return d(`div`,{ref:e=>a(v(e)),class:`msui-surface`,style:`width: ${e.width??340}px; margin: ${e.margin===!1?`0`:`var(--msui-space-4)`}; padding: var(--msui-space-1) var(--msui-surface-pad);`,children:e.children})}var O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{t(),T(),o(),r(),s(),g(),l(),m(),y(),x(),p(),O={title:`Components/Expandable`},k={color:n.Color(16579577,{label:`Color`}),transparent:n.Boolean(!1,{label:`Transparent`}),environment:n.Select(`off`,[[`off`,`Off`],[`studio`,`Studio`],[`sky`,`Sky`]])},A={ambient:n.Numeric(.4,{min:0,max:1,step:.01}),key:n.Numeric(.6,{min:0,max:1,step:.01}),shadows:n.Boolean(!0)},j={mode:n.Select(`perspective`,[[`perspective`,`Perspective`],[`orthographic`,`Orthographic`]]),fov:n.Numeric(45,{min:10,max:90,step:1},{label:`Field of view`})},M=e=>d(h,{form:new i(e,n.getDefaultValues(e))}),N={render:()=>w(()=>d(D,{children:f(b,{children:[d(S,{title:`Background`,open:!0,children:()=>M(k)}),d(S,{title:`Lighting`,children:()=>M(A)}),d(S,{title:`Camera`,children:()=>M(j)})]})}))},P={render:()=>w(()=>{let e=c(!1);return f(D,{children:[d(E,{children:`Held by the host`}),d(`div`,{children:d(u,{size:`sm`,onClick:()=>e.set(!e.value),children:`Toggle from outside`})}),d(b,{children:d(S,{title:`Measurements`,open:e,trailing:`3`,children:()=>M(A)})}),d(E,{children:`Flat`}),f(b,{children:[d(S,{title:`Background`,variant:`flat`,open:!0,children:()=>M(k)}),d(S,{title:`Camera`,variant:`flat`,children:()=>M(j)})]}),d(E,{children:`A long title`}),d(S,{title:`Electron density around the selected ligand and its neighbours`,children:()=>M(j)})]})})},F={render:()=>w(()=>d(C,{children:()=>d(D,{margin:!1,children:f(b,{children:[d(S,{title:`Download structure`,fixedTitle:!0,children:()=>M(j)}),d(S,{title:`Open files`,fixedTitle:!0,children:()=>M(I)}),d(S,{title:`Zenodo Import`,children:()=>M(j)}),d(S,{title:`Tunnels`,children:()=>M(A)})]})})}))},I={format:n.Select(`glb`,[[`glb`,`GLB (glTF binary)`],[`obj`,`OBJ`],[`stl`,`STL`]])},L={render:()=>w(()=>d(C,{children:()=>d(D,{margin:!1,children:f(b,{children:[d(S,{title:`Scene`,children:()=>M(j)}),d(S,{title:`Geometry`,open:!0,footer:()=>d(_,{label:`Download`,onApply:()=>{},onReset:()=>{}}),children:()=>M(I)}),d(S,{title:`Image`,footer:()=>d(_,{label:`Download`,info:`867 × 1,290 px · PNG`,secondary:{label:`Copy`,onClick:()=>{}},onApply:()=>{},onReset:()=>{}}),children:()=>M(k)})]})})}))},R=[`Stacked`,`Variants`,`SectionRow`,`Footer`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <Panel>
        <ExpandableList>
          <Expandable title="Background" open>
            {() => form(background)}
          </Expandable>
          <Expandable title="Lighting">{() => form(lighting)}</Expandable>
          <Expandable title="Camera">{() => form(camera)}</Expandable>
        </ExpandableList>
      </Panel>)
}`,...N.parameters?.docs?.source},description:{story:`Panels stacked: each opens to a well holding its header and its form, the form's labels on the header's column.
Closed, a header hovers as a row. Opening grows the body in; closing plays it back, the chevron turning at once.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const open = state(false);
    return <Panel>
          <Heading>Held by the host</Heading>
          <div>
            <Button size="sm" onClick={() => open.set(!open.value)}>
              Toggle from outside
            </Button>
          </div>
          <ExpandableList>
            <Expandable title="Measurements" open={open} trailing="3">
              {() => form(lighting)}
            </Expandable>
          </ExpandableList>
          <Heading>Flat</Heading>
          <ExpandableList>
            <Expandable title="Background" variant="flat" open>
              {() => form(background)}
            </Expandable>
            <Expandable title="Camera" variant="flat">
              {() => form(camera)}
            </Expandable>
          </ExpandableList>
          <Heading>A long title</Heading>
          <Expandable title="Electron density around the selected ligand and its neighbours">
            {() => form(camera)}
          </Expandable>
        </Panel>;
  })
}`,...P.parameters?.docs?.source},description:{story:"Held by the host: the open state is a `State` the host keeps (to remember it, to open one from elsewhere); a trailing\ncount in the header; the flat variant inside a surface that already is one (an inspector).",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <ThemePair>
        {() => <Panel margin={false}>
            <ExpandableList>
              <Expandable title="Download structure" fixedTitle>
                {() => form(camera)}
              </Expandable>
              <Expandable title="Open files" fixedTitle>
                {() => form(geometry)}
              </Expandable>
              <Expandable title="Zenodo Import">{() => form(camera)}</Expandable>
              <Expandable title="Tunnels">{() => form(lighting)}</Expandable>
            </ExpandableList>
          </Panel>}
      </ThemePair>)
}`,...F.parameters?.docs?.source},description:{story:"One section row (styles §5): a host's own wells (`fixedTitle`, Home's load actions) and a slot's sections (an\nextension's, `SectionList`) end in the chevron at the row's end, so a list of both reads as one. Light and dark.",...F.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <ThemePair>
        {() => <Panel margin={false}>
            <ExpandableList>
              <Expandable title="Scene">{() => form(camera)}</Expandable>
              <Expandable title="Geometry" open footer={() => <ActionFooter label="Download" onApply={() => {}} onReset={() => {}} />}>
                {() => form(geometry)}
              </Expandable>
              <Expandable title="Image" footer={() => <ActionFooter label="Download" info="867 × 1,290 px · PNG" secondary={{
          label: 'Copy',
          onClick: () => {}
        }} onApply={() => {}} onReset={() => {}} />}>
                {() => form(background)}
              </Expandable>
            </ExpandableList>
          </Panel>}
      </ThemePair>)
}`,...L.parameters?.docs?.source},description:{story:"A section with its action (`footer`): the well's last row is an `ActionFooter` inside it, set defaults at the start\nand the section's one action, in the accent, at the end; a closed section above and below. Light and dark.",...L.parameters?.docs?.description}}}})))()}z();export{L as Footer,F as SectionRow,N as Stacked,P as Variants,R as __namedExportsOrder,O as default};