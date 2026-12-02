import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{$ as r,N as i,Z as a,a as o,dt as s,f as c,lt as l,n as u,o as d,r as f,s as p,u as m,ut as h}from"./registry-CwTs2_wf.js";import{n as g,r as _,t as v}from"./state-C4ROSwJx.js";import{n as y,t as b}from"./icon-BU2fdh5s.js";import{n as x,t as S}from"./jsx-runtime-DeFC4CPr.js";import{n as C,t as w}from"./scroll-area-KdMmLTEB.js";import{d as T,m as E}from"./view-frame-i1yurYjp.js";import{i as D,n as O,t as k}from"./list-window-D10FTDMC.js";var A;function j(){return(j=e((()=>{f(),A={chevron:`msui-tree-chevron`,content:`msui-tree-content`,fold:`msui-tree-fold`,foldInner:`msui-tree-foldInner`,item:`msui-tree-item`,row:`msui-tree-row`,toggle:`msui-tree-toggle`,tree:`msui-tree-tree`},u(`components/tree/tree.module.css`,`@layer msui.components {
.msui-tree-tree {
  flex: 1 1 0;
}

[data-view-part="fit"] > .msui-tree-tree {
  min-height: calc(5 * var(--msui-row) + var(--msui-space-2));
  flex: 0 auto;
}

[data-view-part="fit"]:has( > .msui-tree-tree) {
  min-height: calc(5 * var(--msui-row) + var(--msui-space-2));
}

.msui-tree-content {
  contain: strict;
  box-sizing: content-box;
  width: auto;
  padding-bottom: var(--msui-space-2);
  position: relative;
}

.msui-tree-row {
  contain: layout style;
  position: absolute;
  inset: 0 0 auto;
}

.msui-tree-fold {
  position: absolute;
  inset: 0 0 auto;
  overflow: clip;
}

.msui-tree-foldInner {
  position: absolute;
  inset: 0;
}

.msui-tree-tree[data-edge] .msui-tree-row, .msui-tree-tree[data-edge] .msui-tree-fold {
  right: var(--msui-scroll-edge, var(--msui-space-1));
}

.msui-tree-tree[data-edge] .msui-tree-fold .msui-tree-row {
  right: 0;
}

.msui-tree-item {
  cursor: default;

  &:hover {
    background: var(--msui-control-hover);
  }

  &[aria-selected="true"] {
    background: var(--msui-control-active);
  }

  &[data-muted] {
    opacity: .55;
  }
}

.msui-tree-toggle {
  cursor: pointer;
  display: inline-flex;
}

.msui-tree-chevron {
  color: var(--msui-text-subtle);
  transition: transform var(--msui-motion-fast) var(--msui-ease);

  [aria-expanded="false"] & {
    transform: rotate(-90deg);
  }

  [dir="rtl"] [aria-expanded="false"] & {
    transform: rotate(90deg);
  }
}
}
`)})))()}function M(e,t,n,r,i){let a=t.length>e.length,o=a?e:t,s=a?t:e,c=s.length-o.length;if(c<=0)return;let l=-1;for(let e=0;e<o.length;e++)if(r(o[e])===n){l=e;break}if(l<0||r(s[l])!==n)return;let u=i(s[l]);for(let e=1;e<=c;e++)if(i(s[l+e])<=u)return;if(!(l+1<o.length&&r(o[l+1])!==r(s[l+1+c])))return{at:l,count:c,open:a}}function N(e){let t=c(e.ownerDocument);if(!t||!e.contains(t))return;let n=[...e.querySelectorAll(I)];return{label:t.getAttribute(`aria-label`),index:n.indexOf(t)}}function P(e,t){let n=[...e.querySelectorAll(I)];((t.label===null?void 0:n.find(e=>e.getAttribute(`aria-label`)===t.label))??n[t.index]??n[0])?.focus({preventScroll:!0})}function F(e){let n=h(`Tree`),o=e.rowKey,u=e.level,f=_([],(e,t)=>e===t),p,g=new Map,y,S=!1,C,E=O({items:f.asReadonly,rowHeight:e.rowHeight,overscan:e.overscan,onScroll:()=>Y()}),{rowHeight:k}=E,j=new m({rows:()=>f.value,key:o,level:e=>u(e)+1,scrollTo:e=>E.handle.scrollToIndex(e),selected:()=>e.selected?.value}),F=(t,n)=>{C={key:o(t),open:n,at:performance.now()},e.onToggle?.(t,n)},I=n=>{let r=o(n),i=u(n),a=e.render(n),s=e.expanded&&e.expandable?.(n)?t(e.expanded,e=>e.has(r)):void 0,c=e.place?.(n),l=(t,r)=>{if(!e.onMenu)return;t.preventDefault();let i=t.currentTarget,a=i.getBoundingClientRect();e.onMenu(n,r??{x:a.left,y:a.bottom},i)};return x(T,{role:`treeitem`,class:A.item,level:i,"aria-level":String(i+1),"aria-expanded":s?t(s,String):void 0,"aria-selected":e.selected?t(e.selected,e=>String(e===r)):void 0,"aria-posinset":c?String(c[0]):void 0,"aria-setsize":c?String(c[1]):void 0,"aria-busy":a.busy?`true`:a.working?t(a.working,e=>e?`true`:void 0):void 0,"data-muted":a.muted===void 0?void 0:t(v(a.muted,!1),e=>e?``:void 0),icon:s?x(`span`,{class:A.toggle,"data-tree-toggle":``,"aria-hidden":`true`,onClick:e=>{e.stopPropagation(),F(n,!s.value)},children:x(b,{name:`chevron-down`,class:A.chevron})}):a.icon,label:a.label,description:a.description,trailing:a.trailing,content:a.content,onClick:t=>{a.busy||e.onPick?.(n,t)},onDblClick:()=>e.onActivate?.(n),onContextMenu:e=>l(e,{x:e.clientX,y:e.clientY}),onKeyDown:t=>{if(t.target===t.currentTarget){if(t.key===`Enter`)t.preventDefault(),e.onShowHide?a.busy||e.onPick?.(n,t):e.onActivate?e.onActivate(n):e.onPick?.(n,t);else if(t.key===` `){if(t.preventDefault(),a.busy||e.onShowHide&&e.onShowHide(n)!==!1)return;e.onPick?.(n,t)}else(t.key===`ContextMenu`||t.key===`F10`&&t.shiftKey)&&l(t)}}})},R,z=i(void 0,e=>{y||E.setRowHeight(e[e.length-1].contentRect.height)}),B=(e,t,r)=>{let i=n.child(),o=document.createElement(`div`);return o.className=A.row,s(i,()=>{a(o,I(t),null),j.row(e)(o)}),r.append(o),!R&&z&&(R=o,z.observe(o)),{key:e,item:t,el:o,scope:i,y:NaN}},V=e=>{e.scope.dispose(),e.el.remove(),R===e.el&&(z?.unobserve(e.el),R=void 0)},H=(e,t)=>{e.y!==t&&(e.y=t,e.el.style.transform=`translateY(${t}px)`)},U=(e,t,n)=>{let r=o(t),i=e.get(r);if(i)return i;i=g.get(r);let a;if(i&&i.item!==t&&(a=N(i.el),g.delete(r),V(i),i=void 0),i){if(i.el.parentElement!==n){let e=N(i.el);n.append(i.el),e&&!i.el.contains(c(i.el.ownerDocument)??null)&&P(i.el,e)}}else i=B(r,t,n),a&&P(i.el,a);return e.set(r,i),i},W=e=>{for(let[t,n]of g)e.get(t)!==n&&V(n);g=e},G=!1,K=!1,q=()=>{if(!(!p||y||S)){if(G)K=!0;else{G=!0;try{do K=!1,J(p);while(K&&!y)}finally{G=!1}}}},J=e=>{let t=f.value,n=k.value,r=E.range.value,i=Math.min(r.last,t.length);e.style.height=`${t.length*n}px`;let a=new Map;for(let o=Math.min(r.first,i);o<i;o++)H(U(a,t[o],e),o*n);W(a);let o=[...a.values()].find(e=>N(e.el)),s=o&&N(o.el),c=e.firstChild;for(let t of a.values())t.el===c?c=c.nextSibling:e.insertBefore(t.el,c);o&&s&&!N(o.el)&&P(o.el,s)};r(t([f.asReadonly,E.range,k],(e,t,n)=>({items:e,w:t,rh:n})),()=>q());function Y(){y&&X(y)}function X(e){if(y===e){y=void 0;for(let t of e.anims)t.cancel();for(let t of e.block)t.isConnected&&p.append(t);e.wrap.remove(),q()}}let Z=e=>{let t=p&&typeof getComputedStyle==`function`?getComputedStyle(p):void 0,n=e=>t?.getPropertyValue(e).trim()??``,r=n(e?`--msui-motion-base`:`--msui-motion-fast`);return{duration:r?d(r):e?200:100,easing:n(e?`--msui-ease`:`--msui-ease-in`)||(e?`ease-out`:`ease-in`)}},Q=(e,t,n,r)=>{if(!p||typeof p.animate!=`function`)return!1;let{duration:i,easing:a}=Z(t.open);if(!i)return!1;let o=k.value,s=E.top.value,c=s+D(E.height.value),l=(t.at+1)*o;if(l<=s||l>=c)return!1;let u=t.count*o,d=Math.min(u,Math.ceil((c-l)/o)*o),m=E.range.value;S=!0;try{f.set(r),y=$(e,t,n,r,m,d,i,a)}finally{S=!1}let h=y;return h.anims[0].finished.then(()=>X(h),()=>{}),!0},$=(e,t,n,r,i,a,o,s)=>{let c=p,l=k.value,{at:u,count:d,open:f}=t,m=d*l,h=(u+1)*l,g=E.range.value,_=f?r:n,v=document.createElement(`div`);v.className=A.fold,v.style.transform=`translateY(${h}px)`,v.style.height=`${a}px`;let y=document.createElement(`div`);y.className=A.foldInner,v.append(y),c.append(v);let b=new Map,x=Math.min(u+1,Math.max(i.last,g.last));for(let e=Math.min(i.first,g.first);e<x;e++){let t=e>=i.first&&e<i.last,n=e>=g.first&&e<g.last;(t||n)&&H(U(b,r[e],c),e*l)}let S=[];for(let e=0;e<d&&e*l<a;e++){let t=U(b,_[u+1+e],y);H(t,e*l),S.push(t.el)}let C=new Set,w=f?0:d,T=f?d:-d;for(let e=Math.max(i.first,u+1+w);e<i.last;e++)C.add(e+T);for(let e=Math.max(g.first,u+1+(f?d:0));e<g.last;e++)C.add(e);let D=[];for(let e of C){if(e<0||e>=r.length)continue;let t=U(b,r[e],c);H(t,f?e*l-m+a:e*l),D.push(t.el)}W(b),c.style.height=`${Math.max(n.length,r.length)*l}px`;let O={duration:o,easing:s},j=f?-a:a,M=[];M.push(y.animate(f?[{translate:`0 ${-a}px`},{translate:`0 0`}]:[{translate:`0 0`},{translate:`0 ${-a}px`}],O));for(let e of D)M.push(e.animate([{translate:`0 ${j}px`},{translate:`0 0`}],O));return{key:e,fold:t,wrap:v,block:S,anims:M}},ee=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);return r(e.rows,e=>{let t=f.value,n=C;C=void 0;let r=n&&performance.now()-n.at<L?n:void 0,i=r&&t.length?M(t,e,r.key,o,u):void 0,a=y;if(a){if(ee(t,e)){f.set(e);return}if(i&&r.key===a.key&&i.open!==a.fold.open&&i.at===a.fold.at&&i.count===a.fold.count){for(let e of a.anims)e.reverse();f.set(e);return}X(a)}i&&i.open===r.open&&Q(r.key,i,t,e)||(f.set(e),q())}),l(()=>{if(y)for(let e of y.anims)e.cancel();y=void 0}),e.ref?.(E.handle),x(w,{class:e.class?`${A.tree} ${e.class}`:A.tree,contentClass:A.content,edge:e.edge,fade:!1,viewportRef:e=>E.attach(e),role:`tree`,"aria-label":e[`aria-label`],ref:e=>{p=e,j.tree(e),q()}})}var I,L;function R(){return(R=e((()=>{n(),p(),E(),g(),o(),y(),C(),k(),j(),S(),I=`button, [tabindex], input, select, textarea, a[href]`,L=300})))()}export{R as n,F as t};