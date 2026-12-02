import{C as T,H as k,g as M,ga as L,ja as m,ka as z}from"./chunk-FDD2WAGF.js";var l={content:"msui-scroll-area-content",root:"msui-scroll-area-root",scrollbar:"msui-scroll-area-scrollbar",thumb:"msui-scroll-area-thumb",viewport:"msui-scroll-area-viewport"};L("components/scroll-area/scroll-area.module.css",`@layer msui.components {
.msui-scroll-area-root {
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  display: flex;
  position: relative;
  overflow: hidden;
}

.msui-scroll-area-root[data-edge] {
  margin-inline-end: calc(-1 * var(--msui-scroll-edge, var(--msui-space-1)));
}

.msui-scroll-area-viewport {
  overscroll-behavior: contain;
  scrollbar-width: none;
  flex: auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;

  &::-webkit-scrollbar {
    display: none;
  }

  .msui-scroll-area-root[data-chain] > & {
    overscroll-behavior: auto;
  }

  .msui-scroll-area-root[data-axis="y"] > & {
    overflow-x: hidden;
  }

  .msui-scroll-area-root[data-axis="x"] > & {
    overflow-y: hidden;
  }

  .msui-scroll-area-root:not([data-axis="x"], [data-no-fade]) > & {
    mask-image: linear-gradient(to bottom,
      transparent,
      #000 var(--msui-fade-top),
      #000 calc(100% - var(--msui-fade-bottom)),
      transparent);
    animation-name: msui-fade-scroll-top, msui-fade-scroll-bottom;
    animation-timing-function: linear;
    animation-fill-mode: both;
    animation-timeline: scroll(self);
    animation-range: 0 24px, calc(100% - 24px) 100%;
  }
}

.msui-scroll-area-content {
  min-width: 0;

  .msui-scroll-area-root[data-edge] > .msui-scroll-area-viewport > & {
    padding-inline-end: var(--msui-scroll-edge, var(--msui-space-1));
  }

  .msui-scroll-area-root[data-axis="x"] > .msui-scroll-area-viewport > &, .msui-scroll-area-root[data-axis="both"] > .msui-scroll-area-viewport > & {
    width: max-content;
    min-width: 100%;
  }
}

.msui-scroll-area-scrollbar {
  z-index: 1;
  opacity: 0;
  transition: opacity var(--msui-motion-base) var(--msui-ease);
  touch-action: none;
  user-select: none;
  display: flex;
  position: absolute;

  &[data-orientation="vertical"] {
    justify-content: center;
    width: 10px;
    top: 2px;
    bottom: 2px;
    right: 1px;
  }

  &[data-orientation="horizontal"] {
    flex-direction: column;
    justify-content: center;
    height: 10px;
    bottom: 1px;
    left: 2px;
    right: 2px;
  }

  .msui-scroll-area-root[data-edge] > &, .msui-scroll-area-root:hover > &, .msui-scroll-area-root:focus-within > &, .msui-scroll-area-root[data-scrolling] > &, &[data-dragging] {
    opacity: 1;
  }

  .msui-scroll-area-root[data-edge] > &[data-orientation="vertical"] {
    width: 8px;
    right: 0;
  }

  .msui-scroll-area-root:not([data-overflow-y]) > &[data-orientation="vertical"], .msui-scroll-area-root:not([data-overflow-x]) > &[data-orientation="horizontal"] {
    display: none;
  }
}

.msui-scroll-area-thumb {
  background: color-mix(in oklab, var(--msui-text), transparent 64%);
  transition: scale var(--msui-motion-fast) var(--msui-ease);
  border-radius: 3px;
  flex: none;

  [data-orientation="vertical"] > & {
    transform-origin: 100%;
    width: 4px;
  }

  [data-orientation="horizontal"] > & {
    transform-origin: bottom;
    height: 4px;
  }

  .msui-scroll-area-scrollbar:hover > &, [data-dragging] > & {
    background: color-mix(in oklab, var(--msui-text), transparent 52%);
  }

  [data-orientation="vertical"]:hover > &, [data-orientation="vertical"][data-dragging] > & {
    scale: 1.5 1;
  }

  [data-orientation="horizontal"]:hover > &, [data-orientation="horizontal"][data-dragging] > & {
    scale: 1 1.5;
  }
}
}
`);var O=16,X=500;function J(D){let{class:E,contentClass:H,axis:f="y",viewportRef:B,edge:A,chain:S,fade:$=!0,children:P,...g}=D,s,o,h,c={},v=()=>{o&&(c.y&&x(c.y,o.clientHeight,o.scrollHeight,o.scrollTop),c.x&&x(c.x,o.clientWidth,o.scrollWidth,o.scrollLeft))},x=(t,e,a,i)=>{let n=a-e>1;if(n!==t.overflows&&(t.overflows=n,s.toggleAttribute(t.axis==="y"?"data-overflow-y":"data-overflow-x",n)),!n)return;let b=t.axis==="y"?t.track.clientHeight:t.track.clientWidth,d=Math.max(O,Math.round(b*e/a));d!==t.size&&(t.size=d,t.axis==="y"?t.thumb.style.height=`${d}px`:t.thumb.style.width=`${d}px`),t.travel=b-d,t.range=a-e;let u=Math.round(t.travel*Math.min(Math.max(i,0),t.range)/t.range);u!==t.offset&&(t.offset=u,t.thumb.style.transform=t.axis==="y"?`translateY(${u}px)`:`translateX(${u}px)`)},r,C=()=>{r=void 0,s.removeAttribute("data-scrolling")},R=()=>{v(),r===void 0?s.setAttribute("data-scrolling",""):clearTimeout(r),r=setTimeout(C,X)},y=(t,e)=>{t.axis==="y"?o.scrollTop=e:o.scrollLeft=e},W=t=>t.axis==="y"?o.scrollTop:o.scrollLeft,p=(t,e)=>t.axis==="y"?e.clientY:e.clientX,j=t=>k(t.track,{start:e=>{if(!(e.button!==0||!t.overflows)){if(e.preventDefault(),e.target!==t.thumb&&t.travel>0){let a=t.track.getBoundingClientRect(),i=p(t,e)-(t.axis==="y"?a.top:a.left)-t.size/2;y(t,Math.min(Math.max(i,0),t.travel)/t.travel*t.range)}return t.track.setAttribute("data-dragging",""),{start:p(t,e),scroll:W(t)}}},move:(e,a)=>{t.travel>0&&y(t,a.scroll+(p(t,e)-a.start)/t.travel*t.range)},end:()=>t.track.removeAttribute("data-dragging")}),w=t=>{let e=m("div",{class:l.thumb}),a=m("div",{class:l.scrollbar,"data-orientation":t==="y"?"vertical":"horizontal","aria-hidden":"true",onMouseDown:n=>n.preventDefault(),children:e}),i={axis:t,track:a,thumb:e,overflows:!1,size:-1,offset:-1,travel:0,range:0};return j(i),c[t]=i,a};return s=z("div",{class:`${l.root} ${E??""}`,"data-axis":f,"data-edge":A?"":void 0,"data-chain":S?"":void 0,"data-no-fade":$?void 0:"",children:[m("div",{class:l.viewport,ref:t=>{o=t,B?.(t)},onScroll:R,children:m("div",{...g,class:`${l.content} ${H??""}`,ref:t=>{h=t,g.ref?.(t)},children:P})}),f!=="x"?w("y"):null,f!=="y"?w("x"):null]}),T(o,v)?.observe(h),M(()=>{r!==void 0&&clearTimeout(r)}),queueMicrotask(v),s}export{J as a};
