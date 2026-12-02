import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{N as t,O as n,P as r,et as i,n as a,r as o,s}from"./registry-CwTs2_wf.js";import{n as c}from"./writes-DYas6y14.js";var l;function u(){return(u=e((()=>{o(),l={bottom:`msui-shell-view-split-bottom`,divider:`msui-shell-view-split-divider`,split:`msui-shell-view-split-split`,top:`msui-shell-view-split-top`},a(`shell/view-split.module.css`,`@layer msui.components {
.msui-shell-view-split-split {
  flex-direction: column;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
  display: flex;
}

.msui-shell-view-split-top, .msui-shell-view-split-bottom {
  min-width: 0;
  min-height: 0;
  flex-direction: column;
  flex: 1 1 0;
  margin-inline-end: calc(-1 * var(--msui-scroll-edge, var(--msui-space-1)));
  padding-inline-end: var(--msui-scroll-edge, var(--msui-space-1));
  display: flex;
  overflow: hidden;
  container-type: size;
}

.msui-shell-view-split-divider {
  height: 0;
  margin-inline: calc(-1 * var(--msui-view-pad, 0px));
  border-top: 1px solid var(--msui-shell-line, var(--msui-line));
  cursor: row-resize;
  touch-action: none;
  flex: none;
  position: relative;

  &:before {
    content: "";
    inset-inline: 0;
    top: calc(-1 * var(--msui-space-1) - 1px);
    height: calc(2 * var(--msui-space-1));
    position: absolute;
  }

  &:hover:before, &:focus-visible:before, &[data-dragging]:before {
    background: color-mix(in oklab, var(--msui-accent) 40%, transparent);
  }

  &:focus-visible {
    outline: none;
  }

  & + * {
    padding-top: var(--msui-space-2);
  }
}
}
`)})))()}function d(e){let a=e.min??64,o=e.ratio??.5,s=document.createElement(`div`);s.className=e.class?`${l.split} ${e.class}`:l.split;let u=document.createElement(`div`);u.className=l.top,u.setAttribute(`data-view-part`,`fill`),u.append(e.top);let d=document.createElement(`div`);d.className=l.divider,d.setAttribute(`role`,`separator`),d.setAttribute(`aria-orientation`,`horizontal`),d.setAttribute(`aria-label`,e.label),d.tabIndex=0;let m=document.createElement(`div`);m.className=l.bottom,m.setAttribute(`data-view-part`,`fill`),m.append(e.bottom),s.append(u,d,m);let h=()=>{let e=s.getBoundingClientRect().height-d.getBoundingClientRect().height;return e>0?e:void 0},g=()=>{let e=h();if(e===void 0)return[0,1];let t=Math.min(a,e/2)/e;return[t,1-t]},_=e=>{let[t,n]=g();return Math.round(Math.min(n,Math.max(t,e))*1e3)/1e3},v=e=>String(Math.round(e*100)),y=e=>{let t=_(e??o);u.style.flexGrow=String(1-t),m.style.flexGrow=String(t);let[n,r]=g();c(d,`aria-valuemin`,v(n)),c(d,`aria-valuemax`,v(r)),c(d,`aria-valuenow`,v(t))},b;i(e.size,e=>{b=void 0,y(e)}),t(s,()=>y(b??e.size.value));let x=()=>_(b??e.size.value??o),S=t=>{let n=_(t);b=n,y(n),e.onResize(n)},C=e=>{let t=h();return t===void 0?0:e/t};return r(d,`keydown`,e=>{let t;e.key===`ArrowUp`||e.key===`ArrowDown`?t=x()+(e.key===`ArrowUp`?1:-1)*C(e.shiftKey?p:f):e.key===`Home`?t=g()[0]:e.key===`End`&&(t=g()[1]),t!==void 0&&(e.preventDefault(),S(t))}),n(d,{start:e=>{if(e.button!==0)return;e.preventDefault(),d.setAttribute(`data-dragging`,``);let t=x();return{from:e.clientY,px:t*(h()??0),size:t,last:t}},move:(e,t)=>{t.last=_(C(t.px-(e.clientY-t.from))),b=t.last,y(t.last)},end:t=>{d.removeAttribute(`data-dragging`),t.last===t.size?(b=void 0,y(e.size.value)):S(t.last)}}),s}var f,p;function m(){return(m=e((()=>{s(),u(),f=16,p=64})))()}export{m as n,d as t};