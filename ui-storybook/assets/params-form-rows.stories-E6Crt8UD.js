import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./param-definition-BKZBiBLv.js";import{l as r}from"./model-BxDlfbum.js";import{t as i}from"./reactive-CC9dIcdU.js";import{n as a,t as o}from"./params-form-Okq4NrQz.js";import{n as s,r as c}from"./state-C4ROSwJx.js";import{i as l,n as u}from"./button-DQVqugRL.js";import{n as d,r as f,t as p}from"./jsx-runtime-DeFC4CPr.js";import{a as m,i as h,o as g,r as _}from"./params-form-Cq6WLdXL.js";import{t as v}from"./params-editors-D4oVYniZ.js";import{n as y,t as b}from"./tooltip-BbqNqSrv.js";import{i as x,l as S,s as C}from"./support-CYVrEnc0.js";function w(e){return f(`div`,{style:`width: ${e.width??320}px`,ref:e=>y(e),children:[d(`div`,{class:`msui-surface`,children:d(_,{form:e.form,...e.form_})}),d(`pre`,{style:E,children:r(e.form.values,e=>JSON.stringify(e,void 0,1))})]})}var T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{i(),t(),C(),a(),l(),b(),g(),h(),s(),p(),T={title:`Components/Params form/Rows`,parameters:{docs:{description:{component:`The params form's rows of slice-2 (FORMS): the editor registry, a param no editor claims, "N changed", the changed
mark and Use default, disabled, paging past two levels, a select's choices with their own \`when\`, the number field.
Each beside its values; light and dark.`}}}},E=`margin: var(--msui-space-3) 0 0; padding: var(--msui-space-2); border-radius: var(--msui-radius-md); background: var(--msui-surface); color: var(--msui-text-muted); font: var(--msui-text-xs) / var(--msui-leading-xs) var(--msui-font-mono); white-space: pre-wrap; word-break: break-all;`,D=e=>({render:()=>S(()=>d(`div`,{style:`padding: var(--msui-space-5);`,children:d(x,{children:e})}))}),O=D(()=>{let e=new v,t=(e,t)=>({binding:n,labelId:r})=>d(`div`,{role:`group`,"aria-labelledby":r,style:`display: flex; gap: var(--msui-space-1);`,children:t.map(t=>d(u,{size:`sm`,onClick:()=>n.set(t===`min`?0:t===`max`?1:t),children:`${e}${t}`}))});e.register({type:`number`},t(``,[`min`,`max`])),e.register({format:`color`},t(`color `,[`red`,`blue`])),e.register({provider:`color-theme:pae`},t(`PAE `,[`low`,`high`]));let r=new o({opacity:n.Numeric(1,{min:0,max:1,step:.1}),palette:n.Text(`red`,{label:`Palette`}),theme:n.Text(`low`,{label:`Theme`}),name:n.Text(`Chain A`,{label:`Name`})});return d(w,{form:r,form_:{editors:e,describe:e=>e===`palette`?{format:`color`}:e===`theme`?{format:`color`,provider:`color-theme:pae`}:void 0}})}),k=(e,t)=>({type:`node-ref`,defaultValue:e,label:t}),A=D(()=>{let e=new o({name:n.Text(`Chain A`,{label:`Name`}),source:k({ref:`volume-1`},`Source`),reference:k(`1cbs`,`Reference`)});return d(w,{form:e,form_:{elsewhere:e=>e===`source`?()=>console.log(`open ${e}`):void 0}})}),j={opacity:n.Numeric(1,{min:0,max:1,step:.1}),name:n.Text(`Chain A`,{label:`Name`}),quality:n.Group({samples:n.Numeric(32,{min:1,max:256,step:1}),bias:n.Numeric(.5,{min:0,max:1,step:.05}),detail:n.Group({level:n.Numeric(2,{min:0,max:4,step:1})},{isExpanded:!0})},{isExpanded:!0})},M=D(()=>d(w,{form:new o(j,{...n.getDefaultValues(j),opacity:.4,quality:{samples:64,bias:.5,detail:{level:3}}}),form_:{changes:!0}})),N=D(()=>{let e={name:n.Text(`Chain A`,{label:`Name`}),quality:n.Select(`auto`,n.arrayToOptions([`auto`,`high`]),{label:`Quality`}),detail:n.Group({level:n.Numeric(2,{min:0,max:4,step:1})},{isExpanded:!0})},t=new o(e);t.disable(`name`,`The name is taken from the file.`);let r=new o(e);r.disable(`detail`,`Detail follows the quality.`);let i=new o(e);return i.disable(``,`Loading…`),f(`div`,{style:`display: grid; gap: var(--msui-space-4);`,children:[d(w,{form:t}),d(w,{form:r}),d(w,{form:i})]})}),P=D(()=>{let e=new o({top:n.Numeric(1,{min:0,max:2,step:.1},{label:`Top`}),one:n.Group({a:n.Numeric(2,{min:0,max:4,step:1}),two:n.Group({b:n.Boolean(!0),three:n.Group({c:n.Numeric(4,{min:0,max:8,step:1}),d:n.Text(`deep`)},{label:`Three`})},{label:`Two`,isExpanded:!0})},{label:`One`,isExpanded:!0})});return d(w,{form:e})}),F=D(()=>{let e=new o({theme:n.Select(`chain-id`,[[`chain-id`,`Chain ID`],[`element`,`Element`],[`pae`,`PAE (AlphaFold)`],[`plddt`,`pLDDT (AlphaFold)`]],{label:`Color theme`}),style:n.Select(`cartoon`,n.arrayToOptions([`cartoon`,`surface`,`spacefill`]),{label:`Style`})});return d(w,{form:e,form_:{choiceWhen:(e,[t])=>e!==`theme`||![`pae`,`plddt`].includes(t)}})}),I=D(()=>{let e=c(1.5),t=c(!0);return f(`div`,{style:`display: grid; gap: var(--msui-space-3); width: 200px;`,children:[f(`div`,{style:`display: flex; align-items: center; gap: var(--msui-space-2);`,children:[d(`span`,{style:`flex: none; color: var(--msui-text-muted);`,children:`Level`}),d(m,{value:e,min:0,max:6,step:.05,unit:r(t,e=>e?`σ`:``),"aria-label":`Iso level`,onChange:t=>e.set(t)})]}),d(u,{size:`sm`,onClick:()=>t.set(!t.value),children:r(t,e=>e?`Show map units`:`Show σ`)}),d(`pre`,{style:E,children:r(e,e=>String(e))})]})}),L=[`Editors`,`OpenWhereItLives`,`Changed`,`Disabled`,`Paging`,`ChoicesWhen`,`NumberFieldWithUnit`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`render(() => {
  const editors = new ParamsEditors();
  const buttons = (label: string, picks: string[]) => ({
    binding,
    labelId
  }: {
    binding: {
      set(v: any): void;
    };
    labelId: string;
  }) => <div role="group" aria-labelledby={labelId} style="display: flex; gap: var(--msui-space-1);">
        {picks.map(p => <Button size="sm" onClick={() => binding.set(p === 'min' ? 0 : p === 'max' ? 1 : p)}>{\`\${label}\${p}\`}</Button>)}
      </div>;
  editors.register({
    type: 'number'
  }, buttons('', ['min', 'max']));
  editors.register({
    format: 'color'
  }, buttons('color ', ['red', 'blue']));
  editors.register({
    provider: 'color-theme:pae'
  }, buttons('PAE ', ['low', 'high']));
  const form = new ParamsFormModel({
    opacity: PD.Numeric(1, {
      min: 0,
      max: 1,
      step: 0.1
    }),
    palette: PD.Text('red', {
      label: 'Palette'
    }),
    theme: PD.Text('low', {
      label: 'Theme'
    }),
    name: PD.Text('Chain A', {
      label: 'Name'
    })
  });
  const describe = (path: string) => path === 'palette' ? {
    format: 'color'
  } : path === 'theme' ? {
    format: 'color',
    provider: 'color-theme:pae'
  } : undefined;
  return <Demo form={form} form_={{
    editors,
    describe
  }} />;
})`,...O.parameters?.docs?.source},description:{story:`The editor registry (by type, by format, by provider): "Opacity" is drawn by the editor registered for numbers (a row
of preset buttons), "Palette" by the one for the \`color\` format, "Theme" by its provider's, which wins over its format.
The rest keep their own controls.`,...O.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`render(() => {
  const form = new ParamsFormModel({
    name: PD.Text('Chain A', {
      label: 'Name'
    }),
    source: alien({
      ref: 'volume-1'
    }, 'Source'),
    reference: alien('1cbs', 'Reference')
  });
  return <Demo form={form} form_={{
    elsewhere: path => path === 'source' ? () => console.log(\`open \${path}\`) : undefined
  }} />;
})`,...A.parameters?.docs?.source},description:{story:`A param no editor claims (EC-248): "Source" shows its value read-only with "Open where it lives" (the host says where:
here a log line); "Reference" has nowhere, so only its value. Never "unsupported"; the other rows work.`,...A.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`render(() => <Demo form={new ParamsFormModel(changedParams, {
  ...PD.getDefaultValues(changedParams),
  opacity: 0.4,
  quality: {
    samples: 64,
    bias: 0.5,
    detail: {
      level: 3
    }
  }
})} form_={{
  changes: true
}} />)`,...M.parameters?.docs?.source},description:{story:`"N changed" and the changed mark (B3, F-LOOK-2; \`changes\`): Quality's head says how many of its params differ from
their defaults; each changed row has a dot after its label, "Use default" putting it back. Edit a value and watch both.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`render(() => {
  const params = {
    name: PD.Text('Chain A', {
      label: 'Name'
    }),
    quality: PD.Select('auto', PD.arrayToOptions(['auto', 'high']), {
      label: 'Quality'
    }),
    detail: PD.Group({
      level: PD.Numeric(2, {
        min: 0,
        max: 4,
        step: 1
      })
    }, {
      isExpanded: true
    })
  };
  const field = new ParamsFormModel(params);
  field.disable('name', 'The name is taken from the file.');
  const group = new ParamsFormModel(params);
  group.disable('detail', 'Detail follows the quality.');
  const whole = new ParamsFormModel(params);
  whole.disable('', 'Loading…');
  return <div style="display: grid; gap: var(--msui-space-4);">
      <Demo form={field} />
      <Demo form={group} />
      <Demo form={whole} />
    </div>;
})`,...N.parameters?.docs?.source},description:{story:`Disabled, with its reason (\`ParamsFormModel.disable\`): the first form has one field disabled (a line under it says
why; its controls are described by it), the second a group (its rows go with it), the third the whole form (one line
at its top, "Loading…").`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`render(() => {
  const form = new ParamsFormModel({
    top: PD.Numeric(1, {
      min: 0,
      max: 2,
      step: 0.1
    }, {
      label: 'Top'
    }),
    one: PD.Group({
      a: PD.Numeric(2, {
        min: 0,
        max: 4,
        step: 1
      }),
      two: PD.Group({
        b: PD.Boolean(true),
        three: PD.Group({
          c: PD.Numeric(4, {
            min: 0,
            max: 8,
            step: 1
          }),
          d: PD.Text('deep')
        }, {
          label: 'Three'
        })
      }, {
        label: 'Two',
        isExpanded: true
      })
    }, {
      label: 'One',
      isExpanded: true
    })
  });
  return <Demo form={form} />;
})`,...P.parameters?.docs?.source},description:{story:`Paging past two levels (EC-251): One and Two fold in place (a step of indent each), Three is a row with a chevron that
opens it as a page of the form: a way back, its title, its rows from the first level. Press Three, then Back.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`render(() => {
  const themes: PD.SelectOption<string>[] = [['chain-id', 'Chain ID'], ['element', 'Element'], ['pae', 'PAE (AlphaFold)'], ['plddt', 'pLDDT (AlphaFold)']];
  const form = new ParamsFormModel({
    theme: PD.Select('chain-id', themes, {
      label: 'Color theme'
    }),
    style: PD.Select('cartoon', PD.arrayToOptions(['cartoon', 'surface', 'spacefill']), {
      label: 'Style'
    })
  });
  return <Demo form={form} form_={{
    choiceWhen: (path, [value]) => path !== 'theme' || !['pae', 'plddt'].includes(value)
  }} />;
})`,...F.parameters?.docs?.source},description:{story:'A select\'s choices with their own `when` (`choiceWhen`): open "Color theme" and the list holds the choices that apply\nhere (no PAE or pLDDT without an AlphaFold model); "Style" has no `when`, so it lists every choice.',...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`render(() => {
  const level = state<number | undefined>(1.5);
  const sigma = state(true);
  return <div style="display: grid; gap: var(--msui-space-3); width: 200px;">
      <div style="display: flex; align-items: center; gap: var(--msui-space-2);">
        <span style="flex: none; color: var(--msui-text-muted);">Level</span>
        <NumberField value={level} min={0} max={6} step={0.05} unit={derive(sigma, s => s ? 'σ' : '')} aria-label="Iso level" onChange={v => level.set(v)} />
      </div>
      <Button size="sm" onClick={() => sigma.set(!sigma.value)}>
        {derive(sigma, s => s ? 'Show map units' : 'Show σ')}
      </Button>
      <pre style={values}>{derive(level, v => String(v))}</pre>
    </div>;
})`,...I.parameters?.docs?.source},description:{story:"`NumberField`: the form's number field for what is not a params form: here the volume's level in σ, then the same in\nmap units, where the unit is empty and keeps its place so the field never moves (B9). Type a number, press Enter.",...I.parameters?.docs?.description}}}})))()}R();export{M as Changed,F as ChoicesWhen,N as Disabled,O as Editors,I as NumberFieldWithUnit,A as OpenWhereItLives,P as Paging,L as __namedExportsOrder,T as default};