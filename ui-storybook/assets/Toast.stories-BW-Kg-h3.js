import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./param-definition-BKZBiBLv.js";import{l as r,s as i}from"./model-BxDlfbum.js";import{t as a}from"./reactive-CC9dIcdU.js";import{t as o}from"./color-D0cyPC7Z.js";import{t as s}from"./color-CrphnAjI.js";import{n as c,t as l}from"./params-form-Okq4NrQz.js";import{B as u,H as d,J as f,lt as p,s as m}from"./registry-CwTs2_wf.js";import{n as h,t as g}from"./icon-BU2fdh5s.js";import{i as ee,n as _}from"./button-DQVqugRL.js";import{n as v,r as y,t as b}from"./jsx-runtime-DeFC4CPr.js";import{i as x,r as S}from"./params-form-Cq6WLdXL.js";import{d as C,f as w,m as T}from"./view-frame-i1yurYjp.js";import{a as E,i as D}from"./status-line-Cm-fKvu6.js";import{i as O}from"./support-CirYzH7h.js";import{c as k,d as A,f as j,i as M,o as N,s as P,u as F}from"./support-DFf7-7Vb.js";function I(e){let t=e.spec,n=t.ms??0,r=0,i,a=!!t.held,o=()=>{i&&clearTimeout(i),i=void 0,!a&&t.ms&&(r=performance.now(),i=setTimeout(()=>e.onDismiss(),n))},s=e=>{t.held||e===a||(a=e,e?(i&&(n-=performance.now()-r),i&&clearTimeout(i),i=void 0):o())};return o(),p(()=>i&&clearTimeout(i)),v(`div`,{class:`mk-pill`,"data-mk-held":t.held?``:void 0,"data-mk-still":t.still?``:void 0,children:v(D,{icon:v(g,{name:t.icon}),text:t.text,...t.kind?{kind:t.kind}:{},actions:t.action?[{label:t.action.label,icon:t.action.icon,run:()=>e.onDismiss()}]:[],onDismiss:()=>e.onDismiss(),countdown:t.ms,onHold:s})})}function L(e){let t=new i([]),n=0,r=()=>t.set(e.toasts.map(t=>({id:n++,spec:t.ms?{...t,ms:e.seconds.value*1e3}:t}))),a=e.seconds.subscribe(r);return p(()=>a.unsubscribe()),y(`div`,{style:`display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--msui-space-2); justify-items: start; min-width: 0; max-width: 100%;`,children:[y(F,{width:e.width??420,height:240,children:[v(`div`,{style:`flex: 1; display: grid; place-items: center;`,children:v(P,{size:160})}),v(`div`,{style:`position: absolute; inset-inline: var(--msui-space-3); bottom: var(--msui-space-3); display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--msui-space-2); justify-items: center;`,children:v(u,{each:t,children:e=>v(I,{spec:e.spec,onDismiss:()=>t.set(t.value.filter(t=>t.id!==e.id))})})})]}),v(_,{size:`sm`,icon:`rotate-ccw`,onClick:r,children:`Show again`})]})}function te(e){let t=new l({toastSeconds:n.Numeric(e.seconds.value,{min:2,max:15,step:1},{label:`Messages`})}),r=t.values.subscribe(t=>e.seconds.set(t.toastSeconds));return p(()=>r.unsubscribe()),v(M,{width:280,height:120,children:v(O,{title:`Settings`,view:()=>v(S,{form:t,units:{toastSeconds:`s`}})})})}function R(e){let t=n.getDefaultValues(e.params);return r(e.values,r=>Object.keys(e.params).filter(i=>!n.isParamEqual(e.params[i],r[i],t[i])).length)}function z(e){let{form:t}=e,n=R(t);return y(w,{children:[v(`div`,{class:`msui-list`,children:v(C,{icon:e.icon,label:e.name,description:e.kind,trailing:y(f,{children:[v(d,{when:r(n,e=>e||void 0),children:e=>v(_,{variant:`ghost`,size:`xs`,icon:`rotate-ccw`,title:`Reset to defaults · ${e} changed`,rowState:!0,onClick:()=>t.reset()})}),v(_,{variant:`ghost`,size:`xs`,icon:`eye`,title:`Hide`,rowState:!0})]})})}),v(S,{form:t,units:Y})]})}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{a(),s(),t(),ee(),h(),x(),m(),c(),T(),E(),A(),b(),B={title:`Viewer/Design/Mocks/Toast and reset`,parameters:{layout:`fullscreen`}},V=[`every toast that closes by itself shows a thin band at its foot draining to its close (start to end, mirrored right to left); an error that stays has none.`,`hovering or focusing the toast holds the band and the timer together; leaving starts both from where they were.`,`under reduced motion the band stays still (full) and the toast still closes on time: the timer is not motion.`,`its action is a Button (an icon and the verb: Restore, Undo), never text after a dot; the ✕ last.`,"the band replaces the ring around the ✕: one sign, under the whole toast, read at a glance (built: StatusPill’s `band`, the status model’s `fadeMs` and `hold`).",`a toast closes after 5 s by default (the author, 2026-11-30: 8 s too long), a setting (built: Settings › Appearance › Messages, 2–15 s; the story’s Seconds control); an error ignores it and stays until closed.`],H=[`the band’s ink: text-subtle (the mock) or the kind’s color (success, info)?`],U={icon:`mouse-pointer-click`,text:`Selection cleared`,action:{label:`Restore`,icon:`undo-2`},ms:1},W={args:{seconds:5},argTypes:{seconds:{name:`Seconds`,control:{type:`range`,min:2,max:15,step:1}}},render:e=>j(()=>{let t=new Map,n=n=>{let r=t.get(n);return r||t.set(n,r=new i(e.seconds??5)),r};return v(N,{decides:V,questions:H,children:e=>y(f,{children:[v(k,{label:`Built: the setting (5 s by default)`,children:v(te,{seconds:n(e.theme)})}),v(k,{label:`Built: running (hover to hold it)`,children:v(L,{seconds:n(e.theme),toasts:[U]})}),v(k,{label:`Built: held while hovered or focused`,children:v(L,{seconds:n(e.theme),toasts:[{...U,held:!0}]})}),v(k,{label:`Built: reduced motion (the band still)`,children:v(L,{seconds:n(e.theme),toasts:[{...U,still:!0}]})}),v(k,{label:`Built: two at once, long text`,children:v(L,{seconds:n(e.theme),toasts:[{icon:`move-3d`,text:`Placed ‘1TQN’`,action:{label:`Undo`,icon:`undo-2`},ms:1},{icon:`eye-off`,text:`Hidden: 1 residue (ASP 301 · A · 1TQN), transparency 100 %`,action:{label:`Undo`,icon:`undo-2`},ms:1}]})}),v(k,{label:`Built: an error stays (no band)`,children:v(L,{seconds:n(e.theme),toasts:[{icon:`circle-alert`,text:`No entry 9XYZ in PDB`,action:{label:`Retry`,icon:`refresh-cw`},kind:`error`}]})}),v(k,{label:`Today (for compare: the ring around ✕)`,children:v(F,{width:420,height:120,children:v(`div`,{style:`position: absolute; inset-inline: var(--msui-space-3); bottom: var(--msui-space-3); display: grid; justify-items: center;`,children:v(D,{icon:v(g,{name:`undo-2`}),text:`Selection cleared · Restore`,onClick:()=>{},onDismiss:()=>{},autoDismiss:6e5})})})})]})})})},G=[`every inspector’s header is one row: the node’s icon, its name, its kind muted, then on the trailing column the reset and the eye.`,`the reset (rotate-ccw, “Reset to defaults · 2 changed” in its tooltip) shows only while a param differs from its default; it sits before the eye, so the eye never moves when it comes and goes.`,`one press resets every param of the inspector (one History step, Undo takes it back); a param’s own Use default stays in the form.`,`the same header in every inspector: a representation, a volume’s level, Canvas settings’ groups.`],K=[`the reset’s icon: rotate-ccw (the mock) or list-restart?`],q={type:n.Select(`cartoon`,[[`cartoon`,`Cartoon`],[`ball-and-stick`,`Ball & stick`],[`spacefill`,`Spacefill`],[`gaussian-surface`,`Gaussian surface`],[`molecular-surface`,`Molecular surface`]],{label:`Type`}),color:n.Select(`chain-id`,[[`chain-id`,`Chain ID`],[`element-symbol`,`Element symbol`],[`secondary-structure`,`Secondary structure`]],{label:`Color theme`}),opacity:n.Numeric(100,{min:0,max:100,step:1}),size:n.Numeric(1,{min:.1,max:3,step:.05})},J={level:n.Numeric(1.5,{min:-5,max:5,step:.1}),color:n.Color(o(3367602)),opacity:n.Numeric(30,{min:0,max:100,step:1}),wireframe:n.Boolean(!1)},Y={opacity:`%`,size:`×`,level:`σ`},X=(e,t)=>v(M,{width:e,height:260,children:v(O,{title:`Scene`,view:t})}),Z={name:`Inspector reset`,render:()=>j(()=>v(N,{decides:G,questions:K,children:()=>y(f,{children:[v(k,{label:`Built: a representation, 2 changed (reset shown)`,children:X(280,()=>v(z,{icon:`cartoon`,name:`Polymer`,kind:`Representation`,form:new l(q,{type:`spacefill`,opacity:60})}))}),v(k,{label:`Built: at its defaults (no reset; change one)`,children:X(280,()=>v(z,{icon:`volume`,name:`2Fo-Fc`,kind:`Volume level`,form:new l(J)}))}),v(k,{label:`Built: long name, narrowest (180)`,children:X(180,()=>v(z,{icon:`cartoon`,name:`Cytochrome P450 3A4 polymer`,kind:`Representation`,form:new l(q,{size:1.5})}))})]})}))},Q=[`Toasts`,`InspectorReset`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    seconds: 5
  },
  argTypes: {
    seconds: {
      name: 'Seconds',
      control: {
        type: 'range',
        min: 2,
        max: 15,
        step: 1
      }
    }
  },
  render: args => mocks(() => {
    // the setting, shared by every place on the page (each theme its own)
    const settings = new Map<string, State<number>>();
    const seconds = (theme: string) => {
      let s = settings.get(theme);
      if (!s) settings.set(theme, s = new State(args.seconds ?? 5));
      return s;
    };
    return <MockPage decides={toastDecides} questions={toastQuestions}>
          {column => <>
              <Place label="Built: the setting (5 s by default)">
                <ToastSetting seconds={seconds(column.theme)} />
              </Place>
              <Place label="Built: running (hover to hold it)">
                <ToastStage seconds={seconds(column.theme)} toasts={[restore]} />
              </Place>
              <Place label="Built: held while hovered or focused">
                <ToastStage seconds={seconds(column.theme)} toasts={[{
            ...restore,
            held: true
          }]} />
              </Place>
              <Place label="Built: reduced motion (the band still)">
                <ToastStage seconds={seconds(column.theme)} toasts={[{
            ...restore,
            still: true
          }]} />
              </Place>
              <Place label="Built: two at once, long text">
                <ToastStage seconds={seconds(column.theme)} toasts={[{
            icon: 'move-3d',
            text: 'Placed ‘1TQN’',
            action: {
              label: 'Undo',
              icon: 'undo-2'
            },
            ms: 1
          }, {
            icon: 'eye-off',
            text: 'Hidden: 1 residue (ASP 301 · A · 1TQN), transparency 100 %',
            action: {
              label: 'Undo',
              icon: 'undo-2'
            },
            ms: 1
          }]} />
              </Place>
              <Place label="Built: an error stays (no band)">
                <ToastStage seconds={seconds(column.theme)} toasts={[{
            icon: 'circle-alert',
            text: 'No entry 9XYZ in PDB',
            action: {
              label: 'Retry',
              icon: 'refresh-cw'
            },
            kind: 'error'
          }]} />
              </Place>
              <Place label="Today (for compare: the ring around ✕)">
                <Stage width={420} height={120}>
                  <div style="position: absolute; inset-inline: var(--msui-space-3); bottom: var(--msui-space-3); display: grid; justify-items: center;">
                    <StatusPill icon={<Icon name="undo-2" />} text="Selection cleared · Restore" onClick={() => {}} onDismiss={() => {}} autoDismiss={600000} />
                  </div>
                </Stage>
              </Place>
            </>}
        </MockPage>;
  })
}`,...W.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Inspector reset',
  render: () => mocks(() => <MockPage decides={resetDecides} questions={resetQuestions}>
        {() => <>
            <Place label="Built: a representation, 2 changed (reset shown)">
              {inspector(280, () => <Inspector icon="cartoon" name="Polymer" kind="Representation" form={new ParamsFormModel(reprParams as PD.Params, {
          type: 'spacefill',
          opacity: 60
        })} />)}
            </Place>
            <Place label="Built: at its defaults (no reset; change one)">
              {inspector(280, () => <Inspector icon="volume" name="2Fo-Fc" kind="Volume level" form={new ParamsFormModel(levelParams as PD.Params)} />)}
            </Place>
            <Place label="Built: long name, narrowest (180)">
              {inspector(180, () => <Inspector icon="cartoon" name="Cytochrome P450 3A4 polymer" kind="Representation" form={new ParamsFormModel(reprParams as PD.Params, {
          size: 1.5
        })} />)}
            </Place>
          </>}
      </MockPage>)
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as InspectorReset,W as Toasts,Q as __namedExportsOrder,B as default};