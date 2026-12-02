import{B as x,C as z,H as A,ba as c,ga as S,m as y}from"./chunk-FDD2WAGF.js";var r={bottom:"msui-shell-view-split-bottom",divider:"msui-shell-view-split-divider",split:"msui-shell-view-split-split",top:"msui-shell-view-split-top"};S("shell/view-split.module.css",`@layer msui.components {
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
`);var R=16,M=64;function C(n){let k=n.min??64,b=n.ratio??.5,s=document.createElement("div");s.className=n.class?`${r.split} ${n.class}`:r.split;let l=document.createElement("div");l.className=r.top,l.setAttribute("data-view-part","fill"),l.append(n.top);let i=document.createElement("div");i.className=r.divider,i.setAttribute("role","separator"),i.setAttribute("aria-orientation","horizontal"),i.setAttribute("aria-label",n.label),i.tabIndex=0;let a=document.createElement("div");a.className=r.bottom,a.setAttribute("data-view-part","fill"),a.append(n.bottom),s.append(l,i,a);let p=()=>{let e=s.getBoundingClientRect().height-i.getBoundingClientRect().height;return e>0?e:void 0},m=()=>{let e=p();if(e===void 0)return[0,1];let t=Math.min(k,e/2)/e;return[t,1-t]},u=e=>{let[t,v]=m();return Math.round(Math.min(v,Math.max(t,e))*1e3)/1e3},f=e=>String(Math.round(e*100)),d=e=>{let t=u(e??b);l.style.flexGrow=String(1-t),a.style.flexGrow=String(t);let[v,E]=m();c(i,"aria-valuemin",f(v)),c(i,"aria-valuemax",f(E)),c(i,"aria-valuenow",f(t))},o;y(n.size,e=>{o=void 0,d(e)}),z(s,()=>d(o??n.size.value));let h=()=>u(o??n.size.value??b),g=e=>{let t=u(e);o=t,d(t),n.onResize(t)},w=e=>{let t=p();return t===void 0?0:e/t};return x(i,"keydown",e=>{let t;e.key==="ArrowUp"||e.key==="ArrowDown"?t=h()+(e.key==="ArrowUp"?1:-1)*w(e.shiftKey?M:R):e.key==="Home"?t=m()[0]:e.key==="End"&&(t=m()[1]),t!==void 0&&(e.preventDefault(),g(t))}),A(i,{start:e=>{if(e.button!==0)return;e.preventDefault(),i.setAttribute("data-dragging","");let t=h();return{from:e.clientY,px:t*(p()??0),size:t,last:t}},move:(e,t)=>{t.last=u(w(t.px-(e.clientY-t.from))),o=t.last,d(t.last)},end:e=>{i.removeAttribute("data-dragging"),e.last!==e.size?g(e.last):(o=void 0,d(n.size.value))}}),s}export{C as a};
