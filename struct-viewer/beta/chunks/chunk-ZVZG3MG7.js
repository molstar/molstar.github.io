import{a as E,c as S,d as $}from"./chunk-NDAYUYFI.js";import{a as M}from"./chunk-ULCMDF2G.js";import{C as N,G as T,ba as y,g as R,ga as L,ja as h,k,y as H}from"./chunk-FDD2WAGF.js";import{l as f}from"./chunk-NL5DRFJJ.js";var w={content:"msui-virtual-list-content",enter:"msui-virtual-list-enter",glide:"msui-virtual-list-glide",list:"msui-virtual-list-list",row:"msui-virtual-list-row",window:"msui-virtual-list-window"};L("components/virtual-list/virtual-list.module.css",`@layer msui.components {
.msui-virtual-list-list {
  flex: 1 1 0;
}

.msui-virtual-list-content {
  contain: strict;
  background-image: linear-gradient(to bottom,
    transparent calc(50% - 4px),
    color-mix(in oklab, var(--msui-text) 7%, transparent) calc(50% - 4px),
    color-mix(in oklab, var(--msui-text) 7%, transparent) calc(50% + 4px),
    transparent calc(50% + 4px));
  background-size: calc(100% - 2 * var(--msui-inner) - var(--msui-indent)) var(--msui-virtual-row, var(--msui-row));
  background-repeat: repeat-y;
  background-position: calc(var(--msui-inner) + var(--msui-indent)) 0;
  width: 100%;
  position: relative;
}

.msui-virtual-list-content[data-revealing] {
  background-image: none;
}

.msui-virtual-list-window {
  will-change: transform;
  background-color: var(--msui-virtual-bg, var(--msui-surface));
  position: absolute;
  inset: 0 0 auto;
}

.msui-virtual-list-row {
  contain: layout style;
  background-color: var(--msui-virtual-bg, var(--msui-surface));
  position: absolute;
  inset: 0 0 auto;
}

.msui-virtual-list-glide {
  z-index: 1;
  transition: transform var(--msui-motion-base) var(--msui-ease-in-out);
}

.msui-virtual-list-enter {
  animation: msui-reveal-fade var(--msui-enter);
}

.msui-virtual-list-list[data-edge] .msui-virtual-list-window, .msui-virtual-list-list[data-edge] .msui-virtual-list-row {
  right: var(--msui-scroll-edge, var(--msui-space-1));
}
}
`);var A=7;function B(n){return`min(${`calc(${Math.max(1,n)} * var(--msui-row))`}, max(calc(${A} * var(--msui-row)), 50cqh))`}function G(n){let v,o=new Set,m=[],a=!1;function s(){if(a){a=!1,l.cancel(),o.clear();for(let t of m)t.removeAttribute("data-reveal");m.length=0}}let l=T(s),i=S({items:n.items,rowHeight:n.rowHeight,overscan:n.overscan,onScroll:()=>s()}),{rowHeight:r}=i,u=t=>n.itemKey(t),b=[],z=t=>{if(!n.reveal||t===b)return;let e=E(b,t,u);if(b=t,!e)return;s();let c=$(v);if(c){for(let d=e.at;d<e.at+e.count;d++)o.add(u(t[d]));a=!0,l.start(c)}};R(s);let g=f([n.items,i.range,r],(t,e,c)=>(z(t),{items:t,first:Math.min(e.first,t.length),last:Math.min(e.last,t.length),rh:c}),(t,e)=>t.items===e.items&&t.first===e.first&&t.last===e.last&&t.rh===e.rh),p=f(g,t=>t.items.slice(t.first,t.last));return n.ref?.(i.handle),h(M,{class:`${w.list} ${n.class??""}`,contentClass:w.content,edge:n.edge,fade:!1,viewportRef:t=>i.attach(t),role:n.role,"aria-label":n["aria-label"],ref:t=>n.contentRef?.(t),style:{height:f([n.items,r],(t,e)=>`${t.length*e}px`),"--msui-virtual-row":f(r,t=>`${t}px`)},children:h("div",{class:w.window,style:{transform:f(g,t=>`translateY(${t.first*t.rh}px)`)},ref:t=>{v=t,N(t,e=>{let c=e[e.length-1].contentRect.height,d=t.childElementCount;d<=0||c<=0||a||i.setRowHeight(c/d)}),n.positions&&k([g,p],()=>{let e=g.value,c=String(e.items.length),d=e.first;for(let x of t.children)y(x,"aria-posinset",String(++d)),y(x,"aria-setsize",c)})},children:h(H,{each:p,by:n.itemKey,children:t=>{let e=n.children(t);return o.size&&e instanceof Element&&o.has(u(t))&&(e.setAttribute("data-reveal",""),m.push(e)),e}})})})}function I(n,v,o){let m=[],a=(s,l)=>{for(let i=0;i<s.length;i++){let r=s[i];m.push({node:r,depth:l,posinset:i+1,setsize:s.length});let u=v(r);u?.length&&o(r)&&a(u,l+1)}};return a(n,0),m}function J(n,v){let o=new Map;return m=>{let a=new Map,s=m.map(l=>{let i=n(l),r=o.get(i),u=r!==void 0&&v(r,l)?r:l;return a.set(i,u),u});return o=a,s}}export{w as a,B as b,G as c,I as d,J as e};
