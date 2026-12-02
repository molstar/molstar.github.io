import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{$ as r,A as i,N as a,P as o,dt as s,n as c,r as l,s as u,ut as d}from"./registry-CwTs2_wf.js";import{n as f,t as p}from"./jsx-runtime-DeFC4CPr.js";var m;function h(){return(h=e((()=>{l(),m={body:`msui-stage-hover-label-body`,code:`msui-stage-hover-label-code`,corner:`msui-stage-hover-label-corner`,cursor:`msui-stage-hover-label-cursor`,item:`msui-stage-hover-label-item`,label:`msui-stage-hover-label-label`,link:`msui-stage-hover-label-link`,out:`msui-stage-hover-label-out`,primary:`msui-stage-hover-label-primary`,secondary:`msui-stage-hover-label-secondary`,top:`msui-stage-hover-label-top`},c(`stage/hover-label.module.css`,`@layer msui.components {
.msui-stage-hover-label-label {
  z-index: var(--msui-z-tooltip);
  max-width: calc(70 * var(--msui-unit));
  padding: var(--msui-space-2) var(--msui-space-3);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-raised);
  box-shadow: inset 0 0 0 1px var(--msui-line),
    var(--msui-shadow-float);
  color: var(--msui-text);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  pointer-events: none;
  transition: none;
  position: absolute;
}

.msui-stage-hover-label-cursor {
  transform: translate(var(--msui-hover-x, 0px), var(--msui-hover-y, 0px));
  will-change: transform;
  top: 0;
  left: 0;
}

.msui-stage-hover-label-corner {
  right: var(--msui-hover-label-right, var(--msui-space-3));
  bottom: var(--msui-hover-label-bottom, var(--msui-space-3));
  width: max-content;
}

.msui-stage-hover-label-top {
  width: max-content;
  max-width: 100%;
  position: relative;
}

.msui-stage-hover-label-top.msui-stage-hover-label-out {
  transition: opacity var(--msui-motion-fast) var(--msui-ease-in),
    visibility 0s var(--msui-motion-fast),
    display var(--msui-motion-fast) allow-discrete;
  display: none;
}

.msui-stage-hover-label-body {
  --cap: var(--msui-hover-label-height, calc(64 * var(--msui-unit)));
  max-height: var(--cap);
  overflow-wrap: anywhere;
  mask-image: linear-gradient(to bottom, #000 calc(var(--cap) - 2.5em), transparent var(--cap));
  display: grid;
  overflow: hidden;
}

.msui-stage-hover-label-out {
  opacity: 0;
  visibility: hidden;
  transition: opacity var(--msui-motion-fast) var(--msui-ease-in),
    visibility 0s var(--msui-motion-fast);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.msui-stage-hover-label-primary {
  font-weight: var(--msui-weight-strong);
}

.msui-stage-hover-label-secondary {
  color: var(--msui-text-muted);
}

.msui-stage-hover-label-item {
  text-indent: -1em;
  padding-inline-start: 1em;
}

.msui-stage-hover-label-link {
  color: var(--msui-accent-strong);
  text-decoration: underline;
}

.msui-stage-hover-label-code {
  font-family: var(--msui-font-mono);
  font-size: .95em;
}
}
`)})))()}function g(e,t,n,r,i,a,o){let s=t+x+r>a?t-x-r:t+x,c=n+x+i>o?n-x-i:n+x;e.left=Math.max(0,Math.round(Math.min(s,a-r))),e.top=Math.max(0,Math.round(Math.min(c,o-i)))}function _(e,t){let n=document.createElement(`span`),r=typeof e!=`string`;if(n.className=t===0?m.primary:r&&e.item?`${m.secondary} ${m.item}`:m.secondary,r)for(let t of e.runs)n.append(v(t));else n.textContent=e;return n}function v(e){let t=document.createTextNode(e.text),n=(e,n)=>{let r=document.createElement(e);n&&(r.className=n),r.append(t),t=r};return e.code&&n(`code`,m.code),e.sub&&n(`sub`),e.sup&&n(`sup`),e.small&&n(`small`),e.italic&&n(`em`),e.bold&&n(`strong`),e.link&&n(`span`,m.link),t}function y(e){if(e<0||e>=C)return`${e}px`;let t=S[e];return t===void 0&&(S[e]=t=`${e}px`),t}function b(e){let n=e.placement??`corner`,c=n!==`cursor`,l=n===`corner`?m.corner:n===`top-right`?m.top:m.cursor,u=f(`div`,{class:m.body}),p=f(`div`,{class:`${m.label} ${m.out} ${l}${e.class?` ${e.class}`:``}`,"aria-hidden":`true`,"data-placement":n,children:u}),h=new w(p,()=>p.offsetParent,c,m.out),g=new t([]),v=i(()=>g.set([]));r(e.model.lines,e=>{e.length?(v.cancel(),g.set(e)):g.value.length&&v.request()}),r(g,e=>{e.length&&u.replaceChildren(...e.map(_)),h.setContent(e.length>0)});let y=d(`HoverLabel`);return queueMicrotask(()=>{if(y.disposed)return;let t=e.area();if(!t)return;let n=e.over;s(y,()=>{if(o(t,`pointermove`,e=>h.move(e.clientX,e.clientY,e.buttons!==0,!n||n(e.target))),o(t,`pointerleave`,()=>h.leave()),c)return;let e=()=>h.invalidate();o(t,`pointerenter`,e),a(t,e),o(t.ownerDocument,`scroll`,e,{capture:!0,passive:!0})})}),p}var x,S,C,w;function T(){return(T=e((()=>{n(),u(),h(),p(),x=12,S=[],C=4096,w=class{#e=0;#t=0;#n=!1;#r=!1;#i=!1;#a=!1;#o=-1;#s=-1;#c=!1;#l=0;#u=0;#d=0;#f=0;#p;#m;#h;#g;#_={left:0,top:0};#v;#y;constructor(e,t,n,r){this.#p=e,this.#m=t,this.#h=n,this.#g=r,this.#v=i(()=>this.#w()),this.#y=i(()=>{this.#b()||this.#S(!1)})}get shown(){return this.#a}move(e,t,n,r){this.#e=e,this.#t=t,this.#r=n,this.#n=r,this.#x()}leave(){this.#n=!1,this.#x()}invalidate(){this.#c=!1}setContent(e){this.#i=e,this.#x()}#b(){return this.#n&&!this.#r&&this.#i}#x(){this.#b()?(this.#y.cancel(),this.#h?this.#S(!0):this.#v.request()):this.#r||!this.#i?(this.#y.cancel(),this.#S(!1)):this.#a&&this.#y.request()}#S(e){this.#a!==e&&(this.#a=e,this.#p.classList.toggle(this.#g,!e),e?this.#p.removeAttribute(`aria-hidden`):this.#p.setAttribute(`aria-hidden`,`true`))}#C(){if(this.#c)return!0;let e=this.#m();if(!e)return!1;let t=e.getBoundingClientRect();return this.#l=t.left,this.#u=t.top,this.#d=e.clientWidth,this.#f=e.clientHeight,this.#c=!0,!0}#w(){if(this.#b()){if(this.#C()){let e=this.#_;g(e,this.#e-this.#l,this.#t-this.#u,this.#p.offsetWidth,this.#p.offsetHeight,this.#d,this.#f);let{left:t,top:n}=e;t!==this.#o&&(this.#o=t,this.#p.style.setProperty(`--msui-hover-x`,y(t))),n!==this.#s&&(this.#s=n,this.#p.style.setProperty(`--msui-hover-y`,y(n)))}this.#S(!0)}}}})))()}export{T as n,b as t};