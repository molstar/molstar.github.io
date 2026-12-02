import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{N as t,O as n,lt as r,n as i,r as a,s as o}from"./registry-CwTs2_wf.js";import{n as s,r as c,t as l}from"./jsx-runtime-DeFC4CPr.js";var u;function d(){return(d=e((()=>{a(),u={content:`msui-scroll-area-content`,root:`msui-scroll-area-root`,scrollbar:`msui-scroll-area-scrollbar`,thumb:`msui-scroll-area-thumb`,viewport:`msui-scroll-area-viewport`},i(`components/scroll-area/scroll-area.module.css`,`@layer msui.components {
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
`)})))()}function f(e){let{class:i,contentClass:a,axis:o=`y`,viewportRef:l,edge:d,chain:f,fade:h=!0,children:g,..._}=e,v,y,b,x={},S=()=>{y&&(x.y&&C(x.y,y.clientHeight,y.scrollHeight,y.scrollTop),x.x&&C(x.x,y.clientWidth,y.scrollWidth,y.scrollLeft))},C=(e,t,n,r)=>{let i=n-t>1;if(i!==e.overflows&&(e.overflows=i,v.toggleAttribute(e.axis===`y`?`data-overflow-y`:`data-overflow-x`,i)),!i)return;let a=e.axis===`y`?e.track.clientHeight:e.track.clientWidth,o=Math.max(p,Math.round(a*t/n));o!==e.size&&(e.size=o,e.axis===`y`?e.thumb.style.height=`${o}px`:e.thumb.style.width=`${o}px`),e.travel=a-o,e.range=n-t;let s=Math.round(e.travel*Math.min(Math.max(r,0),e.range)/e.range);s!==e.offset&&(e.offset=s,e.thumb.style.transform=e.axis===`y`?`translateY(${s}px)`:`translateX(${s}px)`)},w,T=()=>{w=void 0,v.removeAttribute(`data-scrolling`)},E=()=>{S(),w===void 0?v.setAttribute(`data-scrolling`,``):clearTimeout(w),w=setTimeout(T,m)},D=(e,t)=>{e.axis===`y`?y.scrollTop=t:y.scrollLeft=t},O=e=>e.axis===`y`?y.scrollTop:y.scrollLeft,k=(e,t)=>e.axis===`y`?t.clientY:t.clientX,A=e=>n(e.track,{start:t=>{if(t.button===0&&e.overflows){if(t.preventDefault(),t.target!==e.thumb&&e.travel>0){let n=e.track.getBoundingClientRect(),r=k(e,t)-(e.axis===`y`?n.top:n.left)-e.size/2;D(e,Math.min(Math.max(r,0),e.travel)/e.travel*e.range)}return e.track.setAttribute(`data-dragging`,``),{start:k(e,t),scroll:O(e)}}},move:(t,n)=>{e.travel>0&&D(e,n.scroll+(k(e,t)-n.start)/e.travel*e.range)},end:()=>e.track.removeAttribute(`data-dragging`)}),j=e=>{let t=s(`div`,{class:u.thumb}),n=s(`div`,{class:u.scrollbar,"data-orientation":e===`y`?`vertical`:`horizontal`,"aria-hidden":`true`,onMouseDown:e=>e.preventDefault(),children:t}),r={axis:e,track:n,thumb:t,overflows:!1,size:-1,offset:-1,travel:0,range:0};return A(r),x[e]=r,n};return v=c(`div`,{class:`${u.root} ${i??``}`,"data-axis":o,"data-edge":d?``:void 0,"data-chain":f?``:void 0,"data-no-fade":h?void 0:``,children:[s(`div`,{class:u.viewport,ref:e=>{y=e,l?.(e)},onScroll:E,children:s(`div`,{..._,class:`${u.content} ${a??``}`,ref:e=>{b=e,_.ref?.(e)},children:g})}),o===`x`?null:j(`y`),o===`y`?null:j(`x`)]}),t(y,S)?.observe(b),r(()=>{w!==void 0&&clearTimeout(w)}),queueMicrotask(S),v}var p,m;function h(){return(h=e((()=>{o(),d(),l(),p=16,m=500})))()}export{h as n,f as t};