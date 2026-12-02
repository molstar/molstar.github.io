import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,p as n,s as r}from"./model-BxDlfbum.js";import{t as i}from"./reactive-CC9dIcdU.js";import{H as a,N as o,P as s,W as c,dt as l,et as u,n as d,r as f,s as p,ut as m}from"./registry-CwTs2_wf.js";import{a as h,n as g}from"./writes-DYas6y14.js";import{n as _,r as v,t as y}from"./jsx-runtime-DeFC4CPr.js";import{n as b,t as x}from"./scroll-area-KdMmLTEB.js";import{n as S,r as C,t as w}from"./toolbar-CgoaiTpV.js";import{n as T}from"./stage-model-DyM_wfF4.js";var E;function D(){return(D=e((()=>{f(),E={bar:`msui-stage-toolbar-bar`,folded:`msui-stage-toolbar-folded`,row:`msui-stage-toolbar-row`,scroll:`msui-stage-toolbar-scroll`,stageToolbar:`msui-stage-toolbar-stageToolbar`},d(`stage/toolbar.module.css`,`@layer msui.components {
.msui-stage-toolbar-stageToolbar {
  justify-content: flex-end;
  align-items: end;
  min-width: 0;
  max-width: 100%;
  display: flex;

  & [role="menu"] {
    max-height: var(--msui-stage-menu-room, calc(100vh - var(--msui-space-4)));
  }
}

.msui-stage-toolbar-bar {
  align-items: end;
  gap: var(--msui-space-2);
  min-width: 0;
  display: flex;

  &[hidden] {
    display: none;
  }
}

.msui-stage-toolbar-scroll {
  min-width: 0;
  margin: calc(-1 * var(--msui-space-3));
}

.msui-stage-toolbar-row {
  align-items: end;
  gap: var(--msui-space-2);
  width: max-content;
  padding: var(--msui-space-3);
  display: flex;
}

.msui-stage-toolbar-folded {
  display: flex;
}
}
`)})))()}function O(e){return n(e)?e.value:e}function k(e,t,n){if(e.visible!==void 0&&!O(e.visible))return;let r=e.face?.value,i=r?.title??e.title,a=r?.icon??e.icon,o=e.disabled===void 0?void 0:O(e.disabled),s=()=>e.run?.(n()),c={id:e.id,label:i,icon:a,group:t,...o?{disabled:o}:{}},l=e.menu===void 0?void 0:O(e.menu);return l?.length?{...c,items:C(e,l,n)}:{...c,...e.pressed?{pressed:e.pressed}:{},run:s}}function A(e,t,n){let r=t.map(e=>e.group===void 0?{...e,group:`\0lead`}:e);for(let t of e)for(let e of t.items){let i=k(e,t.id,n);i&&r.push(i)}return r}function j(e){let i={...P,...e.labels},d=n(e.groups)?e.groups:new r(e.groups),f=e.leadRows===void 0?void 0:e.leadRows,p=e.collapsed??`auto`,y=p===`auto`&&!e.stage?new r(!1):void 0,b=p===`auto`?e.stage?.compact??y:typeof p==`boolean`?new r(p):p,S=new r([],Object.is),C,T=()=>C??I,D=()=>S.set(A(d.value,f===void 0?[]:O(f),T)),k={id:F,icon:e.foldedIcon??`wrench`,title:i.folded,menu:S},j=c(t(b,e=>!e),()=>v(`div`,{class:E.bar,children:[v(x,{axis:`x`,class:E.scroll,contentClass:E.row,children:[e.lead,_(w,{groups:d,menuSide:`above`,elevated:!0,"aria-label":i.tools})]}),e.aside]})),I=v(`div`,{class:E.stageToolbar,"data-msui-stage-toolbar":``,children:[j,_(a,{when:b,children:()=>_(`div`,{class:E.folded,ref:e=>{queueMicrotask(()=>{C=e.querySelector(`[data-toolbar-button]`)??void 0})},children:_(w,{groups:[{id:`folded`,items:[k]}],menuSide:`above`,elevated:!0,"aria-label":i.foldedToolbar})})})]}),L=()=>!!I.querySelector(`[aria-haspopup="menu"][aria-expanded="true"]:not([data-menu-row])`);u(b,e=>g(j,`hidden`,e)),u(d,()=>{b.value&&!L()&&D()});let R=-1,z=e=>{let t=e.target;if(!t?.closest||t.closest(`[role="menu"]`))return;let n=t.closest(`[aria-haspopup="menu"]`);if(!n||n.getAttribute(`aria-expanded`)===`true`||!I.contains(n)||L())return;let r=I.closest(`[data-msui-stage]`),i=r?r.getBoundingClientRect().top:0,a=Math.max(0,Math.round(n.getBoundingClientRect().top-i-N-M));a!==R&&(R=a,h(I,`--msui-stage-menu-room`,`${a}px`)),n.closest(`.${E.folded}`)&&D()};for(let e of[`pointerover`,`pointerdown`,`focusin`,`keydown`])s(I,e,z,{capture:!0});if(y){let e=m(`StageToolbar`);queueMicrotask(()=>{if(e.disposed)return;let t=I.closest(`[data-msui-stage]`)??I.parentElement;t&&l(e,()=>{o(t,e=>{let t=e[e.length-1]?.contentRect;t&&t.width>0&&y.set(t.width<480)})})})}return I}var M,N,P,F;function I(){return(I=e((()=>{i(),b(),p(),S(),D(),T(),y(),M=8,N=8,P={tools:`Stage tools`,folded:`Toolbar`,foldedToolbar:`Toolbar`},F=`msui-stage-toolbar`})))()}export{I as n,j as t};