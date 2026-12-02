import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{H as r,J as i,lt as a,s as o}from"./registry-CwTs2_wf.js";import{n as s,t as c}from"./icon-BU2fdh5s.js";import{i as l,n as u}from"./button-DQVqugRL.js";import{n as d,r as f,t as p}from"./jsx-runtime-DeFC4CPr.js";import{a as m,d as h,m as g,o as _,p as v,s as y}from"./view-frame-i1yurYjp.js";import{n as b,t as x}from"./action-footer-ZQh6Mths.js";import{n as S,t as C}from"./status-model-CiivCj5z.js";import{a as w,r as T}from"./status-line-Cm-fKvu6.js";import{a as E,i as D,n as O,r as k,s as A,t as j}from"./support-CirYzH7h.js";import{a as M,c as N}from"./data-DtWjEBOX.js";import{i as P,o as F,t as I}from"./skeleton-CpI9MvV9.js";function L(e){let n=new t(void 0),r,o=()=>{n.set(void 0),clearTimeout(r),r=setTimeout(()=>n.set(M.map(e=>e.title)),e.ms)};return o(),a(()=>clearTimeout(r)),f(i,{children:[d(v,{label:`Snapshots`,children:d(u,{variant:`ghost`,size:`sm`,icon:d(c,{name:`refresh-cw`}),onClick:o,children:`Reload`})}),d(I,{when:n,label:`Loading the snapshots`,placeholder:()=>d(P,{count:4}),children:e=>d(`div`,{children:e.map(e=>d(h,{icon:`image`,label:e,description:`1CBS`}))})})]})}function R(){let e=new t(`error`),n=()=>{e.set(`loading`),setTimeout(()=>e.set(`done`),900)};return f(i,{children:[d(v,{label:`Density`,children:d(u,{variant:`ghost`,size:`sm`,icon:d(c,{name:`cloud`}),children:`Server`})}),d(r,{when:e,children:e=>e===`error`?d(_,{action:d(u,{size:`xs`,variant:`ghost`,icon:d(c,{name:`refresh-cw`}),onClick:n,children:`Retry`}),children:`The server did not answer (503).`}):d(I,{when:e===`done`||void 0,label:`Loading the density`,placeholder:()=>d(P,{count:2}),children:()=>f(`div`,{children:[d(h,{icon:`volume`,label:`2Fo-Fc`,description:`1.5 σ`}),d(h,{icon:`volume`,label:`Fo-Fc`,description:`±3 σ`})]})})})]})}function z(){let e=new t(!1);return f(i,{children:[d(v,{label:`Snapshots`,children:d(u,{variant:`ghost`,size:`sm`,icon:d(c,{name:`camera`}),onClick:()=>e.set(!0),children:`Take`})}),d(r,{when:e,fallback:()=>d(m,{action:d(u,{variant:`primary`,icon:d(c,{name:`camera`}),onClick:()=>e.set(!0),children:`Take a snapshot`}),children:`No snapshots yet. Take one to tell a story.`}),children:()=>d(h,{icon:`image`,label:`1. Overview`,description:`1CBS`})})]})}function B(e){return f(i,{children:[d(h,{plain:!0,label:`Size`,description:`1,280 × 960 px · PNG`}),d(h,{plain:!0,label:`Background`,description:`Transparent`}),d(y,{children:d(x,{label:`Download`,secondary:{label:`Copy`,onClick:()=>e.status.post(`Copied the image`,`success`)},onApply:()=>e.status.post(`Downloaded 1cbs.png`,`success`,{detail:`1,280 × 960 px`})})})]})}function V(e){return d(`div`,{"data-pattern-stage":``,style:`position: relative; width: 320px; height: 240px; background: var(--msui-surface-sunken); box-shadow: inset 0 0 0 1px var(--msui-line);`,children:d(`div`,{style:`position: absolute; left: var(--msui-space-3); bottom: var(--msui-space-3);`,children:d(T,{status:e.status})})})}var H,U,W,G;function K(){return(K=e((()=>{n(),b(),l(),s(),F(),o(),g(),w(),S(),N(),E(),p(),H={title:`Viewer/Design/Patterns/States`,parameters:{layout:`fullscreen`}},U=[`styles §8.4, B9: empty says what goes here and how to get it: one muted line and its action, at the inset (ViewEmpty), not centred in a void.`,`styles §5 (placeholders), B9: loading is a skeleton in place on the rows’ columns, after 300 ms; the content crossfades in its cell (Loaded); nothing moves when it arrives.`,`styles §8.4, B9: an error is a line in the content in the danger color with a 12 px icon and what to do (ViewError, role alert) and its Retry; never a toast.`,`B9: a finished action (Copy, Download) is said in the stage’s status line (StatusModel.post: it fades, is logged and spoken), never a row in the panel.`,`B9: a state never moves the controls: the toolbar and the footer stay where they are while the content between them changes.`,`styles §8.4: a view’s own action is in its ViewFooter, under the scroll, at the view’s width.`],W={name:`States`,render:()=>A(()=>d(O,{rules:U,children:()=>{let e=new C;return a(()=>e.retire()),e.post(`Downloaded 1cbs.png`,`success`,{detail:`1,280 × 960 px`}),f(i,{children:[d(k,{label:`Empty`,children:d(j,{height:240,children:d(D,{title:`Snapshots`,view:()=>d(z,{})})})}),d(k,{label:`Loading (Reload plays it again)`,children:d(j,{height:240,children:d(D,{title:`Snapshots`,view:()=>d(L,{ms:2500})})})}),d(k,{label:`Error in place (Retry)`,children:d(j,{height:240,children:d(D,{title:`Density`,kind:`Streaming`,view:()=>d(R,{})})})}),d(k,{label:`Finished: a toast on the stage`,children:f(`div`,{style:`display: flex;`,children:[d(V,{status:e}),d(j,{height:240,children:d(D,{title:`Export`,view:()=>d(B,{status:e})})})]})})]})}}))},G=[`AllStates`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'States',
  render: () => pattern(() => <Page rules={rules}>
        {() => {
      const status = new StatusModel();
      onCleanup(() => status.retire());
      status.post('Downloaded 1cbs.png', 'success', {
        detail: '1,280 × 960 px'
      });
      return <>
              <Place label="Empty">
                <Docked height={240}>
                  <View title="Snapshots" view={() => <Empty />} />
                </Docked>
              </Place>
              <Place label="Loading (Reload plays it again)">
                <Docked height={240}>
                  <View title="Snapshots" view={() => <Loading ms={2500} />} />
                </Docked>
              </Place>
              <Place label="Error in place (Retry)">
                <Docked height={240}>
                  <View title="Density" kind="Streaming" view={() => <Failing />} />
                </Docked>
              </Place>
              <Place label="Finished: a toast on the stage">
                <div style="display: flex;">
                  <StageWithStatus status={status} />
                  <Docked height={240}>
                    <View title="Export" view={() => <Finished status={status} />} />
                  </Docked>
                </div>
              </Place>
            </>;
    }}
      </Page>)
}`,...W.parameters?.docs?.source}}}})))()}K();export{W as AllStates,G as __namedExportsOrder,H as default};