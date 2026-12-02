import{b as ge,c as ve}from"./chunk-NDAYUYFI.js";import{m as ye}from"./chunk-LPUI5TJD.js";import{a as me}from"./chunk-ULCMDF2G.js";import{a as se,b as de}from"./chunk-GDGXUTAL.js";import{b as fe}from"./chunk-5QQVQ5ZU.js";import{C as le,Q as W,_ as ie,e as te,f as oe,fa as ce,g as re,ga as ue,ja as L,l as U,q as ae}from"./chunk-FDD2WAGF.js";import{l as S}from"./chunk-NL5DRFJJ.js";var E={chevron:"msui-tree-chevron",content:"msui-tree-content",fold:"msui-tree-fold",foldInner:"msui-tree-foldInner",item:"msui-tree-item",row:"msui-tree-row",toggle:"msui-tree-toggle",tree:"msui-tree-tree"};ue("components/tree/tree.module.css",`@layer msui.components {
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
`);function X(a,f,m,k,y){let g=f.length>a.length,w=g?a:f,u=g?f:a,x=u.length-w.length;if(x<=0)return;let v=-1;for(let b=0;b<w.length;b++)if(k(w[b])===m){v=b;break}if(v<0||k(u[v])!==m)return;let h=y(u[v]);for(let b=1;b<=x;b++)if(y(u[v+b])<=h)return;if(!(v+1<w.length&&k(w[v+1])!==k(u[v+1+x])))return{at:v,count:x,open:g}}var he="button, [tabindex], input, select, textarea, a[href]";function F(a){let f=W(a.ownerDocument);if(!f||!a.contains(f))return;let m=[...a.querySelectorAll(he)];return{label:f.getAttribute("aria-label"),index:m.indexOf(f)}}function _(a,f){let m=[...a.querySelectorAll(he)];((f.label!==null?m.find(y=>y.getAttribute("aria-label")===f.label):void 0)??m[f.index]??m[0])?.focus({preventScroll:!0})}var $e=300;function Xe(a){let f=te("Tree"),m=a.rowKey,k=a.level,y=se([],(e,t)=>e===t),g,w=new Map,u,x=!1,v,h=ve({items:y.asReadonly,rowHeight:a.rowHeight,overscan:a.overscan,onScroll:()=>Me()}),{rowHeight:b}=h,G=new ie({rows:()=>y.value,key:m,level:e=>k(e)+1,scrollTo:e=>h.handle.scrollToIndex(e),selected:()=>a.selected?.value}),be=(e,t)=>{v={key:m(e),open:t,at:performance.now()},a.onToggle?.(e,t)},pe=e=>{let t=m(e),i=k(e),o=a.render(e),l=!!a.expanded&&!!a.expandable?.(e)?S(a.expanded,r=>r.has(t)):void 0,d=a.place?.(e),R=(r,c)=>{if(!a.onMenu)return;r.preventDefault();let M=r.currentTarget,p=M.getBoundingClientRect();a.onMenu(e,c??{x:p.left,y:p.bottom},M)};return L(ye,{role:"treeitem",class:E.item,level:i,"aria-level":String(i+1),"aria-expanded":l?S(l,String):void 0,"aria-selected":a.selected?S(a.selected,r=>String(r===t)):void 0,"aria-posinset":d?String(d[0]):void 0,"aria-setsize":d?String(d[1]):void 0,"aria-busy":o.busy?"true":o.working?S(o.working,r=>r?"true":void 0):void 0,"data-muted":o.muted===void 0?void 0:S(de(o.muted,!1),r=>r?"":void 0),icon:l?L("span",{class:E.toggle,"data-tree-toggle":"","aria-hidden":"true",onClick:r=>{r.stopPropagation(),be(e,!l.value)},children:L(fe,{name:"chevron-down",class:E.chevron})}):o.icon,label:o.label,description:o.description,trailing:o.trailing,content:o.content,onClick:r=>{o.busy||a.onPick?.(e,r)},onDblClick:()=>a.onActivate?.(e),onContextMenu:r=>R(r,{x:r.clientX,y:r.clientY}),onKeyDown:r=>{if(r.target===r.currentTarget)if(r.key==="Enter")r.preventDefault(),a.onShowHide?o.busy||a.onPick?.(e,r):a.onActivate?a.onActivate(e):a.onPick?.(e,r);else if(r.key===" "){if(r.preventDefault(),o.busy||a.onShowHide&&a.onShowHide(e)!==!1)return;a.onPick?.(e,r)}else(r.key==="ContextMenu"||r.key==="F10"&&r.shiftKey)&&R(r)}})},I,z=le(void 0,e=>{u||h.setRowHeight(e[e.length-1].contentRect.height)}),we=(e,t,i)=>{let o=f.child(),n=document.createElement("div");return n.className=E.row,oe(o,()=>{ae(n,pe(t),null),G.row(e)(n)}),i.append(n),!I&&z&&(I=n,z.observe(n)),{key:e,item:t,el:n,scope:o,y:Number.NaN}},J=e=>{e.scope.dispose(),e.el.remove(),I===e.el&&(z?.unobserve(e.el),I=void 0)},$=(e,t)=>{e.y!==t&&(e.y=t,e.el.style.transform=`translateY(${t}px)`)},P=(e,t,i)=>{let o=m(t),n=e.get(o);if(n)return n;n=w.get(o);let l;if(n&&n.item!==t&&(l=F(n.el),w.delete(o),J(n),n=void 0),n){if(n.el.parentElement!==i){let d=F(n.el);i.append(n.el),d&&!n.el.contains(W(n.el.ownerDocument)??null)&&_(n.el,d)}}else n=we(o,t,i),l&&_(n.el,l);return e.set(o,n),n},Q=e=>{for(let[t,i]of w)e.get(t)!==i&&J(i);w=e},B=!1,O=!1,V=()=>{if(!(!g||u||x)){if(B){O=!0;return}B=!0;try{do O=!1,Re(g);while(O&&!u)}finally{B=!1}}},Re=e=>{let t=y.value,i=b.value,o=h.range.value,n=Math.min(o.last,t.length);e.style.height=`${t.length*i}px`;let l=new Map;for(let c=Math.min(o.first,n);c<n;c++)$(P(l,t[c],e),c*i);Q(l);let d=[...l.values()].find(c=>F(c.el)),R=d&&F(d.el),r=e.firstChild;for(let c of l.values())c.el===r?r=r.nextSibling:e.insertBefore(c.el,r);d&&R&&!F(d.el)&&_(d.el,R)};U(S([y.asReadonly,h.range,b],(e,t,i)=>({items:e,w:t,rh:i})),()=>V());function Me(){u&&q(u)}function q(e){if(u===e){u=void 0;for(let t of e.anims)t.cancel();for(let t of e.block)t.isConnected&&g.append(t);e.wrap.remove(),V()}}let Ee=e=>{let t=g&&typeof getComputedStyle=="function"?getComputedStyle(g):void 0,i=d=>t?.getPropertyValue(d).trim()??"",o=i(e?"--msui-motion-base":"--msui-motion-fast"),n=o?ce(o):e?200:100,l=i(e?"--msui-ease":"--msui-ease-in")||(e?"ease-out":"ease-in");return{duration:n,easing:l}},ke=(e,t,i,o)=>{if(!g||typeof g.animate!="function")return!1;let{duration:n,easing:l}=Ee(t.open);if(!n)return!1;let d=b.value,R=h.top.value,r=R+ge(h.height.value),c=(t.at+1)*d;if(c<=R||c>=r)return!1;let M=t.count*d,p=Math.min(M,Math.ceil((r-c)/d)*d),T=h.range.value;x=!0;try{y.set(o),u=Te(e,t,i,o,T,p,n,l)}finally{x=!1}let N=u;return N.anims[0].finished.then(()=>q(N),()=>{}),!0},Te=(e,t,i,o,n,l,d,R)=>{let r=g,c=b.value,{at:M,count:p,open:T}=t,N=p*c,He=(M+1)*c,A=h.range.value,Se=T?o:i,C=document.createElement("div");C.className=E.fold,C.style.transform=`translateY(${He}px)`,C.style.height=`${l}px`;let D=document.createElement("div");D.className=E.foldInner,C.append(D),r.append(C);let K=new Map,Ae=Math.min(M+1,Math.max(n.last,A.last));for(let s=Math.min(n.first,A.first);s<Ae;s++){let H=s>=n.first&&s<n.last,Ie=s>=A.first&&s<A.last;(H||Ie)&&$(P(K,o[s],r),s*c)}let Z=[];for(let s=0;s<p&&s*c<l;s++){let H=P(K,Se[M+1+s],D);$(H,s*c),Z.push(H.el)}let Y=new Set,Ce=T?0:p,Le=T?p:-p;for(let s=Math.max(n.first,M+1+Ce);s<n.last;s++)Y.add(s+Le);for(let s=Math.max(A.first,M+1+(T?p:0));s<A.last;s++)Y.add(s);let ee=[];for(let s of Y){if(s<0||s>=o.length)continue;let H=P(K,o[s],r);$(H,T?s*c-N+l:s*c),ee.push(H.el)}Q(K),r.style.height=`${Math.max(i.length,o.length)*c}px`;let ne={duration:d,easing:R},Fe=T?-l:l,j=[];j.push(D.animate(T?[{translate:`0 ${-l}px`},{translate:"0 0"}]:[{translate:"0 0"},{translate:`0 ${-l}px`}],ne));for(let s of ee)j.push(s.animate([{translate:`0 ${Fe}px`},{translate:"0 0"}],ne));return{key:e,fold:t,wrap:C,block:Z,anims:j}},xe=(e,t)=>e.length===t.length&&e.every((i,o)=>i===t[o]);return U(a.rows,e=>{let t=y.value,i=v;v=void 0;let o=i&&performance.now()-i.at<$e?i:void 0,n=o&&t.length?X(t,e,o.key,m,k):void 0,l=u;if(l){if(xe(t,e)){y.set(e);return}if(n&&o.key===l.key&&n.open!==l.fold.open&&n.at===l.fold.at&&n.count===l.fold.count){for(let d of l.anims)d.reverse();y.set(e);return}q(l)}n&&n.open===o.open&&ke(o.key,n,t,e)||(y.set(e),V())}),re(()=>{if(u)for(let e of u.anims)e.cancel();u=void 0}),a.ref?.(h.handle),L(me,{class:a.class?`${E.tree} ${a.class}`:E.tree,contentClass:E.content,edge:a.edge,fade:!1,viewportRef:e=>h.attach(e),role:"tree","aria-label":a["aria-label"],ref:e=>{g=e,G.tree(e),V()}})}export{Xe as a};
