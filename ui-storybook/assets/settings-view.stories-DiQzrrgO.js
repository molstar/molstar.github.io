import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./param-definition-BKZBiBLv.js";import{l as r,p as i,s as a}from"./model-BxDlfbum.js";import{t as o}from"./reactive-CC9dIcdU.js";import{n as s,t as c}from"./params-form-Okq4NrQz.js";import{B as l,H as u,et as d,lt as f,n as p,r as m,s as h}from"./registry-CwTs2_wf.js";import{n as g,t as _}from"./icon-BU2fdh5s.js";import{n as v,r as y,t as b}from"./jsx-runtime-DeFC4CPr.js";import{i as x,l as S,r as C,u as w}from"./params-form-Cq6WLdXL.js";import{n as T,t as E}from"./text-input-Bi_7FU7a.js";import{a as D,f as O,m as k,p as A}from"./view-frame-i1yurYjp.js";import{n as j,t as M}from"./tooltip-BbqNqSrv.js";import{n as N,r as P,t as F}from"./expandable-Bgh7zUFO.js";import{l as I,s as L}from"./support-CYVrEnc0.js";var R;function z(){return(z=e((()=>{m(),R={search:`msui-forms-settings-view-search`,settings:`msui-forms-settings-view-settings`,title:`msui-forms-settings-view-title`},p(`forms/settings-view.module.css`,`@layer msui.components {
.msui-forms-settings-view-settings {
  min-width: 0;
}

.msui-forms-settings-view-search {
  flex: auto;
  min-width: 0;
}

.msui-forms-settings-view-title {
  --msui-icon-size: var(--msui-icon);
  align-items: center;
  gap: var(--msui-space-2);
  color: var(--msui-text);
  display: inline-flex;

  & svg {
    color: var(--msui-text-muted);
    flex: none;
  }
}
}
`)})))()}function B(e){let t={...H,...e.labels},n=e.query??new a(``),o=i(e.groups)?e.groups:new a(e.groups),s=r(n,e=>e.trim().length>0),c=new a(new Map),d=(e,t)=>{if(c.value.get(e)===t)return;let n=new Map(c.value);t===void 0?n.delete(e):n.set(e,t),c.set(n)},f=r([s,c,o],(e,t,n)=>e&&n.every(e=>t.get(e.id)===!1));return y(O,{class:R.settings,children:[v(A,{label:t.toolbar,children:v(E,{search:!0,class:R.search,"aria-label":t.search,placeholder:t.searchPlaceholder,value:n,onInput:e=>n.set(e)})}),v(N,{children:v(l,{each:o,by:e=>e.id,children:(t,r)=>v(V,{group:t,query:n,searching:s,open:r.value===0,report:d,labels:e.formLabels})})}),v(u,{when:f,children:()=>v(D,{children:r(n,e=>t.noMatch(e.trim()))})}),e.more?.()]})}function V(e){let{group:t,query:n}=e,i=new a(e.open),o=r([i,e.searching],(e,t)=>e||t),s=r([n,t.form.values],(e,n)=>S(t.form.params,e,{values:n,scope:t.title})),c=r(s,e=>!!e&&!e.any);return d(c,n=>e.report(t.id,!n)),f(()=>e.report(t.id,void 0)),w(t.form.params,t.form.values.value)<=1?v(`div`,{hidden:c,"data-settings-group":t.id,children:v(C,{form:t.form,search:s,labels:e.labels})}):v(`div`,{hidden:c,"data-settings-group":t.id,children:v(F,{title:t.icon?y(`span`,{class:R.title,children:[v(_,{name:t.icon}),t.title]}):t.title,open:o,onToggle:e=>i.set(e),children:()=>v(C,{form:t.form,search:s,labels:e.labels})})})}var H;function U(){return(U=e((()=>{o(),P(),g(),x(),T(),h(),k(),z(),b(),H={toolbar:`Settings`,search:`Search settings`,searchPlaceholder:`Search settings`,noMatch:e=>`No setting matches “${e}”.`}})))()}var W,G,K,q;function J(){return(J=e((()=>{t(),L(),M(),h(),s(),U(),b(),W={title:`Views/Settings`},G=()=>[{id:`appearance`,title:`Appearance`,icon:`palette`,form:new c({background:n.Color(16579577,{label:`Background`}),transparent:n.Boolean(!1,{label:`Transparent background`}),outline:n.Boolean(!0,{label:`Outline`,description:`A line around every object`}),occlusion:n.Numeric(.6,{min:0,max:1,step:.01},{label:`Ambient occlusion`})})},{id:`camera`,title:`Camera`,icon:`camera`,form:new c({mode:n.Select(`perspective`,[[`perspective`,`Perspective`],[`orthographic`,`Orthographic`]]),fov:n.Numeric(45,{min:10,max:90,step:1},{label:`Field of view`}),clip:n.Interval([1,100],{min:1,max:100,step:1},{label:`Clipping`})})},{id:`interaction`,title:`Interaction`,icon:`mouse-pointer-2`,form:new c({highlight:n.Boolean(!0,{label:`Highlight on hover`}),granularity:n.Select(`residue`,[[`atom`,`Atom`],[`residue`,`Residue`],[`chain`,`Chain`]]),zoomSpeed:n.Numeric(1,{min:.1,max:4,step:.1},{label:`Zoom speed`})})},{id:`performance`,title:`Performance`,icon:`gauge`,form:new c({quality:n.Select(`auto`,[[`auto`,`Auto`],[`low`,`Low`],[`high`,`High`]]),pixelScale:n.Numeric(1,{min:.5,max:2,step:.25},{label:`Pixel scale`})})}],K={render:()=>I(()=>v(`div`,{ref:e=>f(j(e)),class:`msui-surface`,style:`width: 320px; margin: var(--msui-space-4); padding: 6px;`,children:v(B,{groups:G()})}))},q=[`Settings`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div ref={(el: HTMLElement) => onCleanup(installTooltips(el))} class="msui-surface" style="width: 320px; margin: var(--msui-space-4); padding: 6px;">
        <SettingsView groups={groups()} />
      </div>)
}`,...K.parameters?.docs?.source},description:{story:`Groups of settings, the first open; type in the search: matching groups open, the rest hide.`,...K.parameters?.docs?.description}}}})))()}J();export{K as Settings,q as __namedExportsOrder,W as default};