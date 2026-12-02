import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,n,s as r,t as i}from"./mat4-CKNr-JXi.js";import{i as a,n as ee,r as te,t as o}from"./param-definition-BKZBiBLv.js";import{l as s}from"./model-BxDlfbum.js";import{t as ne}from"./reactive-CC9dIcdU.js";import{n as re,t as c}from"./material-Bnr061ZZ.js";import{n as ie,t as l}from"./params-form-Okq4NrQz.js";import{N as u,s as d}from"./registry-CwTs2_wf.js";import{n as f,r as p}from"./state-C4ROSwJx.js";import{n as m,r as h,t as ae}from"./jsx-runtime-DeFC4CPr.js";import{i as oe,l as se,r as g}from"./params-form-Cq6WLdXL.js";import{n as ce,t as le}from"./text-input-Bi_7FU7a.js";import{n as _,t as v}from"./tooltip-BbqNqSrv.js";import{i as y,l as b,s as ue,t as x}from"./support-CYVrEnc0.js";function de(e){return JSON.stringify(e,(e,t)=>t&&typeof t==`object`&&`kind`in t&&t.kind===`file`?`<file ${t.name}>`:t,1)}function fe(e){let t=e.width??320,n=(n,r)=>{let i=new l(e.params),a=p(``);return h(`div`,{style:`width: ${t}px`,children:[m(`p`,{style:T,children:n}),h(`div`,{class:`msui-surface`,style:`background: ${r}`,"data-story-form":``,children:[e.filter?m(`div`,{style:`display: grid; grid-template-columns: minmax(0, 1fr);`,children:m(le,{search:!0,placeholder:`Search`,value:a,onInput:e=>a.set(e)})}):null,m(g,{form:i,search:e.filter?s([a,i.values],(e,t)=>se(i.params,e,{values:t})):void 0})]}),m(`pre`,{style:E,children:s(i.values,de)})]})};return h(`div`,{style:w,ref:e=>_(e),children:[n(`On a surface`,`var(--msui-surface)`),n(`In a well`,`var(--msui-surface-sunken)`)]})}function S(){let e=new l({id:o.Text(`9xyz!`,{label:`Entry`}),source:o.Select(`pdb`,[[`pdb`,`PDB`],[`afdb`,`AlphaFold DB`]]),view:o.Group({radius:o.Numeric(25,{min:0,max:40})},{isFlat:!0})},void 0,{onChange:e=>t(e)});function t(t){e.setError(`id`,/^\d\w{3}$/.test(t.id)?void 0:`An entry id is 4 characters, a digit first: 1cbs.`),e.setError(`view/radius`,t.view.radius<=20?void 0:`At most 20 Å around the selection.`)}return t(e.values.value),m(`div`,{class:`msui-surface`,style:`width: 320px;`,children:m(g,{form:e,units:{radius:`Å`}})})}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),a(),t(),re(),ee(),ne(),d(),ue(),ie(),f(),ce(),v(),oe(),ae(),C={title:`Components/Params form`,parameters:{docs:{description:{component:`Every PD control, alone, in each state: on a surface and in a well, at a panel's width, with the values it produces
below. For checking spacing and alignment in isolation (styles §5): labels at the inset, fields from the label column,
their text at the control inset, every row 24px.`}}}},w=`display: grid; grid-template-columns: repeat(auto-fill, 320px); gap: var(--msui-space-6); padding: var(--msui-space-5);`,T=`margin: 0 0 var(--msui-space-2); color: var(--msui-text-subtle); font-size: var(--msui-text-xs);`,E=`margin: var(--msui-space-3) 0 0; padding: var(--msui-space-2); border-radius: var(--msui-radius-md); background: var(--msui-surface); color: var(--msui-text-muted); font: var(--msui-text-xs) / var(--msui-leading-xs) var(--msui-font-mono); white-space: pre-wrap; word-break: break-all;`,D=(e,t={})=>({render:()=>b(()=>m(fe,{params:e,width:t.width,filter:t.filter}))}),O=e=>e.map(([e,t])=>te.create(e,t)),k=(e,t={},n={})=>o.MappedStatic(e?`on`:`off`,{on:o.Group(t),off:o.Group({})},n),A=D({boolean:o.Boolean(!0),number:o.Numeric(5,{min:0,max:20,step:.5}),integer:o.Numeric(3),text:o.Text(`1tqn`,{placeholder:`PDB ID`}),select:o.Select(`cartoon`,[[`cartoon`,`Cartoon`],[`ball-and-stick`,`Ball & Stick`],[`spacefill`,`Spacefill`]]),color:o.Color(3367602),file:o.File({accept:`.cif,.pdb`}),files:o.FileList({multiple:!0}),outline:k(!0,{scale:o.Numeric(1,{min:1,max:5,step:1})},{label:`Outline`}),mode:o.MappedStatic(`auto`,{auto:o.Group({},{isFlat:!0}),custom:o.Group({width:o.Numeric(1920),height:o.Numeric(1080)},{isFlat:!0})},{options:[[`auto`,`Auto`],[`custom`,`Custom`]]}),group:o.Group({samples:o.Numeric(32,{min:1,max:256,step:1}),bias:o.Numeric(.8)},{label:`Group`})}),j=D({visuals:o.Boolean(!0),transparent:o.Boolean(!1,{description:`Render the background transparent.`}),occlusion:k(!0,{samples:o.Numeric(32,{min:1,max:256,step:1}),radius:o.Numeric(5,{min:0,max:20,step:.1})},{label:`Ambient occlusion`}),shadows:k(!1,{steps:o.Numeric(1,{min:1,max:64,step:1})},{label:`Shadows`}),handle:k(!1,{},{label:`Handle (no settings)`})}),M=D({samples:o.Numeric(32,{min:1,max:256,step:1}),opacity:o.Numeric(.35,{min:0,max:1,step:.01}),isoValue:o.Numeric(-3,{min:-5,max:5,step:.1},{label:`Iso value (σ)`}),durationMs:o.Numeric(1500,{min:100,max:15e3,step:100},{label:`Duration (ms)`}),modelIndex:o.Numeric(0,void 0,{label:`Model index (no range)`}),width:o.Numeric(1920,void 0,{label:`Width (px)`})}),N=D({id:o.Text(`1tqn`,{label:`PDB ID`}),url:o.Text(``,{label:`URL`,placeholder:`https://…`}),label:o.Text(`Cytochrome P450 3A4 with the heme cofactor and a long name`,{label:`Label`}),description:o.Text(`A note
on two lines`,{multiline:!0,label:`Description (multiline)`})}),P=D({representation:o.Select(`cartoon`,[[`cartoon`,`Cartoon`],[`ball-and-stick`,`Ball & Stick`],[`spacefill`,`Spacefill`],[`molecular-surface`,`Molecular Surface`]]),colorTheme:o.Select(`chain-id`,[`atom-id`,`carbohydrate-symbol`,`chain-id`,`element-index`,`element-symbol`,`entity-id`,`entity-source`,`hydrophobicity`,`illumination`,`model-index`,`molecule-type`,`occupancy`,`operator-name`,`partial-charge`,`polymer-id`,`residue-name`,`secondary-structure`,`sequence-id`,`shape-group`,`uncertainty`,`uniform`].map(e=>[e,e.replace(/-/g,` `).replace(/^./,e=>e.toUpperCase())]),{label:`Color theme (many)`}),server:o.Select(`pdbe`,[[`pdbe`,`PDBe · Protein Data Bank in Europe (EMBL-EBI)`],[`rcsb`,`RCSB PDB · Research Collaboratory for Structural Bioinformatics`]],{label:`Server (long labels)`})}),F=D({color:o.Color(3367602),background:o.Color(16777215,{label:`Background (white)`}),edge:o.Color(0,{label:`Edge (black)`})}),I=D({file:o.File({label:`Map file`,accept:`.ccp4,.mrc,.map`}),files:o.FileList({label:`Files`,multiple:!0})}),L=D({flat:o.Group({id:o.Text(`1tqn`,{label:`PDB ID`}),assembly:o.Text(`1`)},{isFlat:!0}),folded:o.Group({samples:o.Numeric(32,{min:1,max:256,step:1}),bias:o.Numeric(.8)},{label:`Folded`}),expanded:o.Group({exposure:o.Numeric(1,{min:0,max:3,step:.01})},{label:`Open`,isExpanded:!0}),nested:o.Group({inner:o.Group({depth:o.Numeric(2,{min:1,max:5,step:1})},{label:`Inner`,isExpanded:!0}),after:o.Boolean(!0)},{label:`Group in a group`,isExpanded:!0})}),R=D({material:c.getParam(),materialOpen:{...c.getParam({isExpanded:!0}),label:`Material (open)`},size:o.Group({width:o.Numeric(1920,{min:1,max:8192,step:1}),height:o.Numeric(1080,{min:1,max:8192,step:1})},{isFlat:!0,presets:[[{width:1920,height:1080},`Full HD`],[{width:3840,height:2160},`4K`],[{width:1080,height:1080},`Square`]]}),channels:o.ObjectList({name:o.Text(`channel`),level:o.Numeric(1.5,{min:0,max:5,step:.1})},e=>`${e.name} at ${e.level}σ`,{defaultValue:[{name:`2fo-fc`,level:1.5}],presets:[[[{name:`2fo-fc`,level:1.5}],`Electron density`],[[{name:`fo-fc(+)`,level:3},{name:`fo-fc(-)`,level:3}],`Difference map`]]}),transfer:o.LineGraph(O([[0,0],[.5,.2],[1,1]]),{label:`Transfer curve`,getPresets:()=>[[O([[0,0],[1,1]]),`Linear`],[O([[0,0],[.5,.2],[1,1]]),`Soft`],[O([[0,0],[.4,0],[.6,1],[1,1]]),`Step`]]})}),z=D({source:o.MappedStatic(`pdb`,{pdb:o.Group({id:o.Text(`1tqn`,{label:`PDB ID`})},{isFlat:!0}),url:o.Group({url:o.Text(``,{label:`URL`}),binary:o.Boolean(!1)},{isFlat:!0})},{label:`Source (flat)`,options:[[`pdb`,`PDB`],[`url`,`URL`]]}),isoValue:o.MappedStatic(`relative`,{relative:o.Group({value:o.Numeric(1.5,{min:-5,max:5,step:.1},{label:`σ`})}),absolute:o.Group({value:o.Numeric(.035,{min:0,max:1,step:.001})})},{label:`Iso value (nested)`,options:[[`relative`,`Relative`],[`absolute`,`Absolute`]]}),quality:o.MappedStatic(`auto`,{auto:o.Group({}),custom:o.Numeric(3,{min:0,max:6,step:1},{label:`Detail`})},{label:`Quality (single value)`,options:[[`auto`,`Auto`],[`custom`,`Custom`]]})}),B=D({mode:o.Select(`perspective`,[[`perspective`,`Perspective`],[`orthographic`,`Orthographic`]],{isEssential:!0}),fov:o.Numeric(45,{min:10,max:130,step:1},{label:`Field of view (perspective only)`,isEssential:!0,hideIf:e=>e.mode!==`perspective`}),internal:o.Numeric(1,void 0,{isHidden:!0}),resetDuration:o.Numeric(250,{min:0,max:1e3,step:1},{label:`Reset duration (ms)`}),manualReset:o.Boolean(!1,{label:`Manual reset`})}),V=D({pickPadding:o.Numeric(3,{min:0,max:10,step:1}),trackball:o.Group({rotateSpeed:o.Numeric(5,{min:1,max:10,step:1}),zoomSpeed:o.Numeric(7,{min:1,max:15,step:1})},{label:`Trackball`}),tooltips:o.Boolean(!0)},{filter:!0}),H=D({checkeredTransparentBackground:o.Boolean(!0),userInteractionReleaseMs:o.Numeric(250,{min:0,max:1e3,step:1}),sceneRadiusFactor:o.Numeric(1,{min:1,max:10,step:.1}),highlightEdgeColor:o.Color(10066329),transparencyMode:o.Select(`blended`,[[`blended`,`Weighted, blended`],[`wboit`,`Weighted, order-independent`]]),backgroundOcclusionRadiusScale:o.Numeric(.5,{min:0,max:2,step:.05},{description:`How far around each point occlusion is sampled, relative to the scene radius.`})},{width:240}),U=e=>Math.round(e*.1*1e3)/1e3,W=e=>Math.round(e/.1*10)/10,G=D({chains:o.MultiSelect([`A`,`C`],[[`A`,`Chain A`],[`B`,`Chain B`],[`C`,`Chain C`],[`D`,`Chain D`]],{label:`Chains (multi-select)`}),axis:o.Vec3(r.create(0,0,1),void 0,{label:`Axis (vec3)`}),transform:o.Mat4(i.identity(),{label:`Transform (mat4)`}),range:o.Interval([2,7.5],{min:0,max:10,step:.5},{label:`Range (interval)`}),transfer:o.LineGraph([[0,0],[.3,.05],[.55,.7],[.8,.9],[1,1]],{label:`Transfer (line graph)`}),colors:o.ColorList(`viridis`,{label:`Colors (color list)`}),channels:o.ObjectList({name:o.Text(`Channel`),isoValue:o.Numeric(1.5,{min:-5,max:5,step:.1}),color:o.Color(3367602)},e=>`${e.name} · ${e.isoValue}σ`,{label:`Channels (object list)`,defaultValue:[{name:`2Fo-Fc`,isoValue:1.5,color:3367602},{name:`Fo-Fc`,isoValue:3,color:3390259}],ctor:()=>({name:`Channel`,isoValue:1,color:8421504})}),source:o.Url(`https://www.ebi.ac.uk/pdbe/entry-files/download/1tqn.bcif`,{label:`Source (url)`}),opacity:o.Converted(e=>e*100,e=>e/100,o.Numeric(35,{min:0,max:100,step:1},{label:`Opacity % (converted)`})),level:o.Conditioned({kind:`relative`,value:1.5},{relative:o.Converted(e=>e.value,e=>({kind:`relative`,value:e}),o.Numeric(1.5,{min:-5,max:5,step:.1},{label:`σ`})),absolute:o.Converted(e=>e.value,e=>({kind:`absolute`,value:e}),o.Numeric(.15,{min:-.5,max:.5,step:.001},{label:`Value`}))},e=>e.kind,(e,t)=>t===e.kind?e:t===`absolute`?{kind:`absolute`,value:U(e.value)}:{kind:`relative`,value:W(e.value)},{label:`Level (conditioned)`}),query:o.Script({language:`pymol`,expression:`resn HEM`},{label:`Query (script)`}),data:o.Value({a:1})}),K=[[`A`,1810039],[`B`,14245634],[`C`,7696563],[`D`,15149450]],q=D({quality:o.Select(`auto`,[[`auto`,`Auto`],[`high`,`High`],[`low`,`Low`]],{description:"How finely surfaces and cartoons are tessellated; `auto` follows the structure size."}),chainColors:o.Boolean(!0,{label:`Chain colors`,description:"Gives every chain a color based on its `asym_id` value.",legend:{kind:`table-legend`,table:K}}),bFactor:o.Boolean(!1,{label:`B-factor`,description:`Colors by the atoms’ B-factor, low to high.`,legend:{kind:`scale-legend`,minLabel:`12.4`,maxLabel:`86.1`,colors:[255,16777215,16711680]}}),colorTheme:o.MappedStatic(`chain-id`,{"chain-id":o.Group({}),"element-symbol":o.Group({carbonColor:o.Color(8421504,{label:`Carbon color`})}),uncertainty:o.Group({})},{label:`Color theme`,options:[[`chain-id`,`Chain ID`],[`element-symbol`,`Element`],[`uncertainty`,`Uncertainty`]],help:e=>e.name===`chain-id`?{description:"Gives every chain a color based on its `asym_id` value.",legend:{kind:`table-legend`,table:K}}:e.name===`element-symbol`?{description:`Colors atoms by their element; carbons in the chosen carbon color.`,legend:{kind:`table-legend`,table:[[`C`,8421504],[`N`,3166456],[`O`,16715021],[`S`,16777008],[`Fe`,14706227]]}}:{description:`Colors by the atoms’ uncertainty (B-factor or pLDDT).`,legend:{kind:`scale-legend`,minLabel:`certain`,maxLabel:`uncertain`,colors:[21462,6671347,16767763,16743749]}}})}),J=(e,t=`var(--msui-accent)`)=>`position: absolute; top: 0; bottom: 0; left: ${e}; width: 1px; background: ${t}; opacity: 0.5; pointer-events: none;`,Y={render:()=>b(()=>{let e=new l({name:o.Text(`1tqn`,{label:`Name`}),opacity:o.Numeric(.6,{min:0,max:1,step:.01}),visible:o.Boolean(!0),type:o.MappedStatic(`cartoon`,{cartoon:o.Group({quality:o.Select(`auto`,o.arrayToOptions([`auto`,`high`,`low`])),detail:o.Group({level:o.Numeric(2,{min:0,max:4,step:1})},{isExpanded:!0})}),spacefill:o.Group({})},{label:`Representation`}),color:o.Color(3367602),group:o.Group({samples:o.Numeric(32),inner:o.Group({depth:o.Boolean(!1)},{isExpanded:!0})},{isExpanded:!0,label:`A group`})});e.fold(`/type#params`).set(!0);let t=`var(--msui-inset)`,n=`var(--story-field, calc(var(--msui-inset) + var(--msui-label) + var(--msui-space-3)))`;return m(`div`,{style:`padding: var(--msui-space-5);`,ref:e=>_(e),children:h(`div`,{class:`msui-surface`,style:`position: relative; width: 320px;`,ref:e=>u(e,()=>{let t=e.querySelector(`[data-field] > :last-child`);if(!t)return;let n=t.getBoundingClientRect().left-e.getBoundingClientRect().left;e.style.setProperty(`--story-field`,`${n}px`)}),children:[m(g,{form:e}),m(`span`,{style:J(t)}),m(`span`,{style:J(`calc(${t} + var(--msui-form-indent))`,`var(--msui-text-subtle)`)}),m(`span`,{style:J(`calc(${t} + 2 * var(--msui-form-indent))`,`var(--msui-text-subtle)`)}),m(`span`,{style:J(n)}),m(`span`,{style:J(`calc(${n} + var(--msui-control-inset))`,`var(--msui-success)`)}),m(`span`,{style:J(`calc(100% - ${t})`)})]})})})},X={render:()=>b(()=>{let e={opacity:o.Numeric(100,{min:0,max:100,step:1}),size:o.Numeric(1,{min:0,max:3,step:.01}),probeRadius:o.Numeric(1.4,{min:0,max:10,step:.1},{label:`Probe radius`}),quality:o.Select(`auto`,o.arrayToOptions([`auto`,`high`,`low`])),doubleSided:o.Boolean(!1,{label:`Double sided`})},t={opacity:`%`,size:`×`,probeRadius:`Å`},n=n=>h(`div`,{style:`display: grid; gap: var(--msui-space-1);`,children:[m(x,{children:`${n} px`}),m(`div`,{class:`msui-surface`,style:`width: ${n}px; padding-block: var(--msui-space-1);`,children:m(g,{form:new l(e),units:t})})]});return m(`div`,{ref:e=>_(e),children:m(y,{children:()=>h(`div`,{style:`display: flex; flex-wrap: wrap; gap: var(--msui-space-3); align-items: start;`,children:[n(280),n(200),n(150)]})})})})},Z={render:()=>b(()=>m(`div`,{style:`padding: var(--msui-space-5);`,children:m(y,{children:()=>m(S,{})})}))},Q=[`AllTypes`,`Booleans`,`Numbers`,`Text`,`Selects`,`Colors`,`Files`,`Groups`,`Presets`,`Mapped`,`Visibility`,`Search`,`LongLabels`,`MoreTypes`,`HelpAndLegends`,`Columns`,`UnitsAndNarrow`,`FieldError`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`render({
  boolean: PD.Boolean(true),
  number: PD.Numeric(5, {
    min: 0,
    max: 20,
    step: 0.5
  }),
  integer: PD.Numeric(3),
  text: PD.Text('1tqn', {
    placeholder: 'PDB ID'
  }),
  select: PD.Select('cartoon', [['cartoon', 'Cartoon'], ['ball-and-stick', 'Ball & Stick'], ['spacefill', 'Spacefill']]),
  color: PD.Color(0x3362b2 as any),
  file: PD.File({
    accept: '.cif,.pdb'
  }),
  files: PD.FileList({
    multiple: true
  }),
  outline: onOff(true, {
    scale: PD.Numeric(1, {
      min: 1,
      max: 5,
      step: 1
    })
  }, {
    label: 'Outline'
  }),
  mode: PD.MappedStatic('auto', {
    auto: PD.Group({}, {
      isFlat: true
    }),
    custom: PD.Group({
      width: PD.Numeric(1920),
      height: PD.Numeric(1080)
    }, {
      isFlat: true
    })
  }, {
    options: [['auto', 'Auto'], ['custom', 'Custom']]
  }),
  group: PD.Group({
    samples: PD.Numeric(32, {
      min: 1,
      max: 256,
      step: 1
    }),
    bias: PD.Numeric(0.8)
  }, {
    label: 'Group'
  })
})`,...A.parameters?.docs?.source},description:{story:`One of each type the renderer draws, as a panel would show them.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`render({
  visuals: PD.Boolean(true),
  transparent: PD.Boolean(false, {
    description: 'Render the background transparent.'
  }),
  occlusion: onOff(true, {
    samples: PD.Numeric(32, {
      min: 1,
      max: 256,
      step: 1
    }),
    radius: PD.Numeric(5, {
      min: 0,
      max: 20,
      step: 0.1
    })
  }, {
    label: 'Ambient occlusion'
  }),
  shadows: onOff(false, {
    steps: PD.Numeric(1, {
      min: 1,
      max: 64,
      step: 1
    })
  }, {
    label: 'Shadows'
  }),
  handle: onOff(false, {}, {
    label: 'Handle (no settings)'
  })
})`,...j.parameters?.docs?.source},description:{story:`Switches: plain, described (hover the row), and on/off mapped params with and without their own settings.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`render({
  samples: PD.Numeric(32, {
    min: 1,
    max: 256,
    step: 1
  }),
  opacity: PD.Numeric(0.35, {
    min: 0,
    max: 1,
    step: 0.01
  }),
  isoValue: PD.Numeric(-3, {
    min: -5,
    max: 5,
    step: 0.1
  }, {
    label: 'Iso value (σ)'
  }),
  durationMs: PD.Numeric(1500, {
    min: 100,
    max: 15000,
    step: 100
  }, {
    label: 'Duration (ms)'
  }),
  modelIndex: PD.Numeric(0, undefined, {
    label: 'Model index (no range)'
  }),
  width: PD.Numeric(1920, undefined, {
    label: 'Width (px)'
  })
})`,...M.parameters?.docs?.source},description:{story:`Numbers: a slider with a range (integer, fractional, negative), and a plain field without one.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`render({
  id: PD.Text('1tqn', {
    label: 'PDB ID'
  }),
  url: PD.Text('', {
    label: 'URL',
    placeholder: 'https://…'
  }),
  label: PD.Text('Cytochrome P450 3A4 with the heme cofactor and a long name', {
    label: 'Label'
  }),
  description: PD.Text('A note\\non two lines', {
    multiline: true,
    label: 'Description (multiline)'
  })
})`,...N.parameters?.docs?.source},description:{story:`Text: a value, empty with a placeholder, a long value, multiline.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`render({
  representation: PD.Select('cartoon', [['cartoon', 'Cartoon'], ['ball-and-stick', 'Ball & Stick'], ['spacefill', 'Spacefill'], ['molecular-surface', 'Molecular Surface']]),
  colorTheme: PD.Select('chain-id', ['atom-id', 'carbohydrate-symbol', 'chain-id', 'element-index', 'element-symbol', 'entity-id', 'entity-source', 'hydrophobicity', 'illumination', 'model-index', 'molecule-type', 'occupancy', 'operator-name', 'partial-charge', 'polymer-id', 'residue-name', 'secondary-structure', 'sequence-id', 'shape-group', 'uncertainty', 'uniform'].map(v => [v, v.replace(/-/g, ' ').replace(/^./, c => c.toUpperCase())] as [string, string]), {
    label: 'Color theme (many)'
  }),
  server: PD.Select('pdbe', [['pdbe', 'PDBe · Protein Data Bank in Europe (EMBL-EBI)'], ['rcsb', 'RCSB PDB · Research Collaboratory for Structural Bioinformatics']], {
    label: 'Server (long labels)'
  })
})`,...P.parameters?.docs?.source},description:{story:`Selects: a few options, many (the list scrolls), long labels; opened, the options over the field.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`render({
  color: PD.Color(0x3362b2 as any),
  background: PD.Color(0xffffff as any, {
    label: 'Background (white)'
  }),
  edge: PD.Color(0x000000 as any, {
    label: 'Edge (black)'
  })
})`,...F.parameters?.docs?.source},description:{story:`Colors: the field; opened, the picker in a panel under it (the form does not move).`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`render({
  file: PD.File({
    label: 'Map file',
    accept: '.ccp4,.mrc,.map'
  }),
  files: PD.FileList({
    label: 'Files',
    multiple: true
  })
})`,...I.parameters?.docs?.source},description:{story:`Files: one, many (drop files on the field, or pick); cleared with ✕.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`render({
  flat: PD.Group({
    id: PD.Text('1tqn', {
      label: 'PDB ID'
    }),
    assembly: PD.Text('1')
  }, {
    isFlat: true
  }),
  folded: PD.Group({
    samples: PD.Numeric(32, {
      min: 1,
      max: 256,
      step: 1
    }),
    bias: PD.Numeric(0.8)
  }, {
    label: 'Folded'
  }),
  expanded: PD.Group({
    exposure: PD.Numeric(1, {
      min: 0,
      max: 3,
      step: 0.01
    })
  }, {
    label: 'Open',
    isExpanded: true
  }),
  nested: PD.Group({
    inner: PD.Group({
      depth: PD.Numeric(2, {
        min: 1,
        max: 5,
        step: 1
      })
    }, {
      label: 'Inner',
      isExpanded: true
    }),
    after: PD.Boolean(true)
  }, {
    label: 'Group in a group',
    isExpanded: true
  })
})`,...L.parameters?.docs?.source},description:{story:`Groups: flat (more rows at the same level), folded, open by default, and a group in a group.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`render({
  material: Material.getParam(),
  materialOpen: {
    ...Material.getParam({
      isExpanded: true
    }),
    label: 'Material (open)'
  },
  size: PD.Group({
    width: PD.Numeric(1920, {
      min: 1,
      max: 8192,
      step: 1
    }),
    height: PD.Numeric(1080, {
      min: 1,
      max: 8192,
      step: 1
    })
  }, {
    isFlat: true,
    presets: [[{
      width: 1920,
      height: 1080
    }, 'Full HD'], [{
      width: 3840,
      height: 2160
    }, '4K'], [{
      width: 1080,
      height: 1080
    }, 'Square']]
  }),
  channels: PD.ObjectList({
    name: PD.Text('channel'),
    level: PD.Numeric(1.5, {
      min: 0,
      max: 5,
      step: 0.1
    })
  }, e => \`\${e.name} at \${e.level}σ\`, {
    defaultValue: [{
      name: '2fo-fc',
      level: 1.5
    }],
    presets: [[[{
      name: '2fo-fc',
      level: 1.5
    }], 'Electron density'], [[{
      name: 'fo-fc(+)',
      level: 3
    }, {
      name: 'fo-fc(-)',
      level: 3
    }], 'Difference map']]
  }),
  transfer: PD.LineGraph(curve([[0, 0], [0.5, 0.2], [1, 1]]), {
    label: 'Transfer curve',
    getPresets: () => [[curve([[0, 0], [1, 1]]), 'Linear'], [curve([[0, 0], [0.5, 0.2], [1, 1]]), 'Soft'], [curve([[0, 0], [0.4, 0], [0.6, 1], [1, 1]]), 'Step']]
  })
})`,...R.parameters?.docs?.source},description:{story:`Presets (PD's): named values to start from. A group's in its header (Mol*'s Material Style: Matte, Plastic, Glossy,
Metallic), the matching one named on the value column and marked in the list (none: the values are custom); a flat
group's as a row before its fields; an object list's beside Add; a curve's, asked for when opened (from the data).`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`render({
  source: PD.MappedStatic('pdb', {
    pdb: PD.Group({
      id: PD.Text('1tqn', {
        label: 'PDB ID'
      })
    }, {
      isFlat: true
    }),
    url: PD.Group({
      url: PD.Text('', {
        label: 'URL'
      }),
      binary: PD.Boolean(false)
    }, {
      isFlat: true
    })
  }, {
    label: 'Source (flat)',
    options: [['pdb', 'PDB'], ['url', 'URL']]
  }),
  isoValue: PD.MappedStatic('relative', {
    relative: PD.Group({
      value: PD.Numeric(1.5, {
        min: -5,
        max: 5,
        step: 0.1
      }, {
        label: 'σ'
      })
    }),
    absolute: PD.Group({
      value: PD.Numeric(0.035, {
        min: 0,
        max: 1,
        step: 0.001
      })
    })
  }, {
    label: 'Iso value (nested)',
    options: [['relative', 'Relative'], ['absolute', 'Absolute']]
  }),
  quality: PD.MappedStatic('auto', {
    auto: PD.Group({}),
    custom: PD.Numeric(3, {
      min: 0,
      max: 6,
      step: 1
    }, {
      label: 'Detail'
    })
  }, {
    label: 'Quality (single value)',
    options: [['auto', 'Auto'], ['custom', 'Custom']]
  })
})`,...z.parameters?.docs?.source},description:{story:`Mapped: a choice with its own params under it, flat or nested, or a single value.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`render({
  mode: PD.Select('perspective', [['perspective', 'Perspective'], ['orthographic', 'Orthographic']], {
    isEssential: true
  }),
  fov: PD.Numeric(45, {
    min: 10,
    max: 130,
    step: 1
  }, {
    label: 'Field of view (perspective only)',
    isEssential: true,
    hideIf: (p: any) => p.mode !== 'perspective'
  }),
  internal: PD.Numeric(1, undefined, {
    isHidden: true
  }),
  resetDuration: PD.Numeric(250, {
    min: 0,
    max: 1000,
    step: 1
  }, {
    label: 'Reset duration (ms)'
  }),
  manualReset: PD.Boolean(false, {
    label: 'Manual reset'
  })
})`,...B.parameters?.docs?.source},description:{story:`Visibility: rows hidden by another's value (hideIf), hidden params, and essentials first with the rest under Advanced.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`render({
  pickPadding: PD.Numeric(3, {
    min: 0,
    max: 10,
    step: 1
  }),
  trackball: PD.Group({
    rotateSpeed: PD.Numeric(5, {
      min: 1,
      max: 10,
      step: 1
    }),
    zoomSpeed: PD.Numeric(7, {
      min: 1,
      max: 15,
      step: 1
    })
  }, {
    label: 'Trackball'
  }),
  tooltips: PD.Boolean(true)
}, {
  filter: true
})`,...V.parameters?.docs?.source},description:{story:`Search (Settings): only matching rows; groups open; a group whose name matches shows all its rows. Try "zoom", "trackball".`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`render({
  checkeredTransparentBackground: PD.Boolean(true),
  userInteractionReleaseMs: PD.Numeric(250, {
    min: 0,
    max: 1000,
    step: 1
  }),
  sceneRadiusFactor: PD.Numeric(1, {
    min: 1,
    max: 10,
    step: 0.1
  }),
  highlightEdgeColor: PD.Color(0x999999 as any),
  transparencyMode: PD.Select('blended', [['blended', 'Weighted, blended'], ['wboit', 'Weighted, order-independent']]),
  // With help: the ? after the last word.
  backgroundOcclusionRadiusScale: PD.Numeric(0.5, {
    min: 0,
    max: 2,
    step: 0.05
  }, {
    description: 'How far around each point occlusion is sampled, relative to the scene radius.'
  })
}, {
  width: 240
})`,...H.parameters?.docs?.source},description:{story:`Long labels at a narrow width: the label column fits the longest label up to half the form; past that a label stays on
one line and fades (its full text in its tooltip); rows stay 24px and values keep one column.`,...H.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`render({
  chains: PD.MultiSelect(['A', 'C'], [['A', 'Chain A'], ['B', 'Chain B'], ['C', 'Chain C'], ['D', 'Chain D']], {
    label: 'Chains (multi-select)'
  }),
  axis: PD.Vec3(Vec3.create(0, 0, 1), undefined, {
    label: 'Axis (vec3)'
  }),
  transform: PD.Mat4(Mat4.identity(), {
    label: 'Transform (mat4)'
  }),
  range: PD.Interval([2, 7.5], {
    min: 0,
    max: 10,
    step: 0.5
  }, {
    label: 'Range (interval)'
  }),
  transfer: PD.LineGraph([[0, 0], [0.3, 0.05], [0.55, 0.7], [0.8, 0.9], [1, 1]] as any, {
    label: 'Transfer (line graph)'
  }),
  colors: PD.ColorList('viridis' as any, {
    label: 'Colors (color list)'
  }),
  channels: PD.ObjectList({
    name: PD.Text('Channel'),
    isoValue: PD.Numeric(1.5, {
      min: -5,
      max: 5,
      step: 0.1
    }),
    color: PD.Color(0x3362b2 as any)
  }, (e: any) => \`\${e.name} · \${e.isoValue}σ\`, {
    label: 'Channels (object list)',
    defaultValue: [{
      name: '2Fo-Fc',
      isoValue: 1.5,
      color: 0x3362b2
    }, {
      name: 'Fo-Fc',
      isoValue: 3,
      color: 0x33bb33
    }] as any,
    ctor: () => ({
      name: 'Channel',
      isoValue: 1,
      color: 0x808080
    })
  }),
  source: PD.Url('https://www.ebi.ac.uk/pdbe/entry-files/download/1tqn.bcif', {
    label: 'Source (url)'
  }),
  opacity: PD.Converted((v: number) => v * 100, (v: number) => v / 100, PD.Numeric(35, {
    min: 0,
    max: 100,
    step: 1
  }, {
    label: 'Opacity % (converted)'
  })),
  // The value carries its kind, as Mol*'s volume iso values do: the branch never follows the number's size.
  level: PD.Conditioned({
    kind: 'relative',
    value: 1.5
  } as Level, {
    relative: PD.Converted((v: Level) => v.value, (value: number): Level => ({
      kind: 'relative',
      value
    }), PD.Numeric(1.5, {
      min: -5,
      max: 5,
      step: 0.1
    }, {
      label: 'σ'
    })),
    absolute: PD.Converted((v: Level) => v.value, (value: number): Level => ({
      kind: 'absolute',
      value
    }), PD.Numeric(0.15, {
      min: -0.5,
      max: 0.5,
      step: 0.001
    }, {
      label: 'Value'
    }))
  }, (v: Level) => v.kind, (v: Level, c: string): Level => c === v.kind ? v : c === 'absolute' ? {
    kind: 'absolute',
    value: toAbsolute(v.value)
  } : {
    kind: 'relative',
    value: toRelative(v.value)
  }, {
    label: 'Level (conditioned)'
  }) as any,
  query: PD.Script({
    language: 'pymol',
    expression: 'resn HEM'
  } as any, {
    label: 'Query (script)'
  }),
  data: PD.Value({
    a: 1
  })
})`,...G.parameters?.docs?.source},description:{story:`The less common types: multi-select, vec3, mat4 (opens a grid), interval, a line graph (opens an editor), a color
list (opens its presets), an object list (items with their own forms), url, converted, conditioned, script; a plain
value has no row (as in the classic UI).`,...G.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`render({
  quality: PD.Select('auto', [['auto', 'Auto'], ['high', 'High'], ['low', 'Low']], {
    description: 'How finely surfaces and cartoons are tessellated; \`auto\` follows the structure size.'
  }),
  chainColors: PD.Boolean(true, {
    label: 'Chain colors',
    description: 'Gives every chain a color based on its \`asym_id\` value.',
    legend: {
      kind: 'table-legend',
      table: ChainColors as any
    }
  }),
  bFactor: PD.Boolean(false, {
    label: 'B-factor',
    description: 'Colors by the atoms’ B-factor, low to high.',
    legend: {
      kind: 'scale-legend',
      minLabel: '12.4',
      maxLabel: '86.1',
      colors: [0x0000ff, 0xffffff, 0xff0000] as any
    }
  }),
  colorTheme: PD.MappedStatic('chain-id', {
    'chain-id': PD.Group({}),
    'element-symbol': PD.Group({
      carbonColor: PD.Color(0x808080 as any, {
        label: 'Carbon color'
      })
    }),
    uncertainty: PD.Group({})
  }, {
    label: 'Color theme',
    options: [['chain-id', 'Chain ID'], ['element-symbol', 'Element'], ['uncertainty', 'Uncertainty']],
    help: (v: {
      name: string;
    }) => v.name === 'chain-id' ? {
      description: 'Gives every chain a color based on its \`asym_id\` value.',
      legend: {
        kind: 'table-legend',
        table: ChainColors as any
      }
    } : v.name === 'element-symbol' ? {
      description: 'Colors atoms by their element; carbons in the chosen carbon color.',
      legend: {
        kind: 'table-legend',
        table: [['C', 0x808080], ['N', 0x3050f8], ['O', 0xff0d0d], ['S', 0xffff30], ['Fe', 0xe06633]] as any
      }
    } : {
      description: 'Colors by the atoms’ uncertainty (B-factor or pLDDT).',
      legend: {
        kind: 'scale-legend',
        minLabel: 'certain',
        maxLabel: 'uncertain',
        colors: [0x0053d6, 0x65cbf3, 0xffdb13, 0xff7d45] as any
      }
    }
  })
})`,...q.parameters?.docs?.source},description:{story:"Help: a ? by a label (on hover, or while open) opens the param's description and legend under its row: a table of\ncolors, a scale; a theme choice shows the chosen theme's (`help(value)`), as representation themes do.",...q.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const form = new ParamsFormModel({
      name: PD.Text('1tqn', {
        label: 'Name'
      }),
      opacity: PD.Numeric(0.6, {
        min: 0,
        max: 1,
        step: 0.01
      }),
      visible: PD.Boolean(true),
      type: PD.MappedStatic('cartoon', {
        cartoon: PD.Group({
          quality: PD.Select('auto', PD.arrayToOptions(['auto', 'high', 'low'])),
          detail: PD.Group({
            level: PD.Numeric(2, {
              min: 0,
              max: 4,
              step: 1
            })
          }, {
            isExpanded: true
          })
        }),
        spacefill: PD.Group({})
      }, {
        label: 'Representation'
      }),
      color: PD.Color(0x3362b2 as any),
      group: PD.Group({
        samples: PD.Numeric(32),
        inner: PD.Group({
          depth: PD.Boolean(false)
        }, {
          isExpanded: true
        })
      }, {
        isExpanded: true,
        label: 'A group'
      })
    });
    form.fold('/type#params').set(true);
    const inset = 'var(--msui-inset)';
    // The field column: where the form's label column (fitted to its labels) ends, plus the gap; read once shown.
    const field = 'var(--story-field, calc(var(--msui-inset) + var(--msui-label) + var(--msui-space-3)))';
    return <div style="padding: var(--msui-space-5);" ref={(el: HTMLElement) => installTooltips(el)}>
          <div class="msui-surface" style="position: relative; width: 320px;" ref={(el: HTMLElement) => observeResize(el, () => {
        const control = el.querySelector('[data-field] > :last-child');
        if (!control) return;
        const x = control.getBoundingClientRect().left - el.getBoundingClientRect().left;
        el.style.setProperty('--story-field', \`\${x}px\`);
      })}>
            <ParamsForm form={form} />
            <span style={line(inset)} />
            <span style={line(\`calc(\${inset} + var(--msui-form-indent))\`, 'var(--msui-text-subtle)')} />
            <span style={line(\`calc(\${inset} + 2 * var(--msui-form-indent))\`, 'var(--msui-text-subtle)')} />
            <span style={line(field)} />
            <span style={line(\`calc(\${field} + var(--msui-control-inset))\`, 'var(--msui-success)')} />
            <span style={line(\`calc(100% - \${inset})\`)} />
          </div>
        </div>;
  })
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => story(() => {
    const params = {
      opacity: PD.Numeric(100, {
        min: 0,
        max: 100,
        step: 1
      }),
      size: PD.Numeric(1, {
        min: 0,
        max: 3,
        step: 0.01
      }),
      probeRadius: PD.Numeric(1.4, {
        min: 0,
        max: 10,
        step: 0.1
      }, {
        label: 'Probe radius'
      }),
      quality: PD.Select('auto', PD.arrayToOptions(['auto', 'high', 'low'])),
      doubleSided: PD.Boolean(false, {
        label: 'Double sided'
      })
    };
    const units = {
      opacity: '%',
      size: '×',
      probeRadius: 'Å'
    };
    const at = (width: number) => <div style="display: grid; gap: var(--msui-space-1);">
          <Heading>{\`\${width} px\`}</Heading>
          <div class="msui-surface" style={\`width: \${width}px; padding-block: var(--msui-space-1);\`}>
            <ParamsForm form={new ParamsFormModel(params)} units={units} />
          </div>
        </div>;
    return <div ref={(el: HTMLElement) => installTooltips(el)}>
          <ThemePair>
            {() => <div style="display: flex; flex-wrap: wrap; gap: var(--msui-space-3); align-items: start;">
                {at(280)}
                {at(200)}
                {at(150)}
              </div>}
          </ThemePair>
        </div>;
  })
}`,...X.parameters?.docs?.source},description:{story:`Numbers with their units (\`units\`, by the param's name: "%", "×", "Å"), then the same form narrow: under about 120 px
of value column the labels go over their values (a switch stays beside its label), and a slider narrower than about
120 px drops its track and keeps the number. Widths 280, 200 and 150; light and dark.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style="padding: var(--msui-space-5);">
        <ThemePair>{() => <CheckedForm />}</ThemePair>
      </div>)
}`,...Z.parameters?.docs?.source},description:{story:"A field error (visual-language B9; `ParamsFormModel.setError`): a check on what is being typed, before anything runs.\nThe control is `aria-invalid` and ringed, one line under its row says why. Type an id that is not four characters\nstarting with a digit, or drag the radius past 20; fix it and both clear. Light and dark.",...Z.parameters?.docs?.description}}}})))()}$();export{A as AllTypes,j as Booleans,F as Colors,Y as Columns,Z as FieldError,I as Files,L as Groups,q as HelpAndLegends,H as LongLabels,z as Mapped,G as MoreTypes,M as Numbers,R as Presets,V as Search,P as Selects,N as Text,X as UnitsAndNarrow,B as Visibility,Q as __namedExportsOrder,C as default};