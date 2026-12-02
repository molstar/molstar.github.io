import{B as f,C as z,G as O,ga as G}from"./chunk-FDD2WAGF.js";var k={muted:"msui-tooltip-muted",tooltip:"msui-tooltip-tooltip","tooltip-in":"msui-tooltip-tooltip-in"};G("components/tooltip/tooltip.module.css",`@layer msui.components {
.msui-tooltip-tooltip {
  z-index: var(--msui-z-tooltip);
  max-width: 240px;
  padding: var(--msui-space-1) var(--msui-space-2);
  border-radius: var(--msui-radius-md);
  background: var(--msui-text);
  color: var(--msui-bg);
  font-size: var(--msui-text-xs);
  white-space: nowrap;
  text-overflow: ellipsis;
  pointer-events: none;
  animation: msui-tooltip-tooltip-in var(--msui-motion-fast) var(--msui-ease);
  border: 0;
  margin: 0;
  line-height: 1.3;
  position: fixed;
  inset: 0 auto auto 0;
  overflow: hidden;

  &[hidden] {
    display: none;
  }
}

.msui-tooltip-tooltip[data-kind="row"] {
  max-width: 480px;
  padding: var(--msui-space-1) var(--msui-control-inset);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-raised);
  color: var(--msui-text);
  box-shadow: 0 0 0 1px var(--msui-line),
    var(--msui-shadow-float);
  font-size: var(--msui-text-sm);
  white-space: normal;
  overflow-wrap: anywhere;
  line-height: 1.4;
}

.msui-tooltip-muted {
  color: var(--msui-text-muted);
}

@keyframes msui-tooltip-tooltip-in {
  from {
    opacity: 0;
  }
}
}
`);var U=350,X=300,Y='[role="toolbar"], [role="menu"], [role="menubar"], [role="listbox"], [role="tree"], [role="tablist"], [role="grid"], [role="list"], ul, ol';function A(n){let e=n.parentElement?.closest(`[data-tip-group], ${Y}`);return e&&e.dataset.tipGroup!=="none"?e:void 0}function it(n){let e=document.createElement("div");e.className=k.tooltip,e.setAttribute("role","tooltip"),e.setAttribute("popover","manual"),e.hidden=!0,n.append(e);let w=()=>{e.hidden=!1,typeof e.showPopover=="function"&&e.isConnected&&!e.matches(":popover-open")&&e.showPopover()},h=()=>{e.hidden=!0,typeof e.hidePopover=="function"&&e.matches(":popover-open")&&e.hidePopover()},a,p=!1,u,y=0,H=!1,$=t=>{let o=A(t);return!!o&&o===u&&(!e.hidden||H||Date.now()-y<=X)},v,T=O(()=>{let t=v;v=void 0,t&&W(t)}),x=z(void 0,()=>!D(a)&&d()),F=t=>{let o=t.dataset.tipRow!==void 0;if(o?_(e,t):e.textContent=t.dataset.tip??t.textContent??"",!e.textContent?.trim())return d();if(e.dataset.kind=o?"row":"",e.style.paddingBlock="",w(),o){let r=Number.parseFloat(getComputedStyle(e).lineHeight),s=t.getBoundingClientRect().height;r>0&&s>r&&(e.style.paddingBlock=`${(s-r)/2}px`,e.getBoundingClientRect().height>s+.5&&(e.style.paddingBlock=""))}let l=o?"beside":t.dataset.tipSide??"bottom",i=t.getBoundingClientRect(),c=e.getBoundingClientRect(),E=8,m,g,b;if(l==="beside"){let r=t.closest("[data-tip-edge]")??t.closest('[role="tabpanel"]'),s=r?.getBoundingClientRect()??i;b=s;let M=8,C=s.left-M-c.width,R=s.right+M,S=C>=4,N=R+c.width<=window.innerWidth-4,P=r?.dataset.tipEdge,K=s.left,Q=window.innerWidth-s.right;m=P==="left"&&S?C:P==="right"&&N?R:S&&(!N||K>=Q)?C:R,g=i.top+(i.height-c.height)/2}else if(l==="left"||l==="right"){let r=i.left-E-c.width,s=i.right+E;m=l==="left"?r>=4?r:s:s+c.width<=window.innerWidth-4?s:r,g=i.top+(i.height-c.height)/2}else{let r=i.top-E-c.height,s=i.bottom+E,M=s+c.height<=window.innerHeight-4;g=l==="top"?r>=4?r:s:M||r<4?s:r,m=i.left+(i.width-c.width)/2}if(m=Math.max(4,Math.min(m,window.innerWidth-c.width-4)),g=Math.max(4,Math.min(g,window.innerHeight-c.height-4)),b&&m<b.right&&m+c.width>b.left&&b!==i)return d();e.style.transform=`translate(${Math.round(m)}px, ${Math.round(g)}px)`,e.dataset.side=l},d=()=>{T.cancel(),v=void 0,x?.disconnect(),a=void 0,e.hidden||(y=Date.now()),h()},W=t=>{if(a!==t||!D(t))return d();F(t),!e.hidden&&(u=A(t),x?.disconnect(),x?.observe(t))},B=(t,o,l)=>{if(T.cancel(),v=void 0,p=l,t.dataset.tip===void 0&&!Z(t)){a=void 0,h();return}if(a=t,o)return W(t);e.hidden||(y=Date.now(),h()),v=t,T.start(U)},L=(t,o=!1)=>{let l=t.target,i=l?.closest?.("[data-tip], [data-tip-overflow], [data-tip-row]")??void 0;if(!i?.closest("[inert]")&&!(i?.dataset.tipRow!==void 0&&(o?l!==i:!l?.closest("[data-tip-part]"))))return i},q=t=>{try{a&&!a.isConnected&&d();let o=L(t);if(!o||o===a)return;B(o,$(o),!0)}finally{H=!!u&&u.contains(t.target)}},I=t=>{u&&!u.contains(t.relatedTarget)&&(H=!1);let o=L(t);o&&!o.contains(t.relatedTarget)&&d()},V=t=>{let o=L(t,!0);o?.matches(":focus-visible")&&B(o,!0,!1)},j=t=>{a&&(!a.isConnected||p&&!a.contains(t.target))&&d()},J=[f(n,"pointerover",q),f(n,"pointermove",j,{passive:!0}),f(n,"pointerout",I),f(n,"focusin",V),f(n,"focusout",d),f(n,"pointerdown",d),f(window,"keydown",d),f(window,"scroll",d,{capture:!0})];return()=>{d(),e.remove(),x?.disconnect();for(let t of J)t()}}function D(n){return!!n&&n.isConnected&&(n.checkVisibility?.()??!0)&&!n.closest("[inert]")}function Z(n){if(n.dataset.tipRow===void 0)return n.scrollWidth-n.clientWidth>1;for(let e of n.querySelectorAll("[data-tip-part]"))if(e.scrollWidth-e.clientWidth>1)return!0;return!1}function _(n,e){n.textContent="";let w=!0;for(let h of e.querySelectorAll("[data-tip-part]")){let a=h.textContent?.trim();if(!a)continue;let p=document.createElement("span");p.textContent=a;let u=getComputedStyle(h);p.style.fontSize=u.fontSize,p.style.fontWeight=u.fontWeight,w||(p.className=k.muted),w||n.append(" "),n.append(p),w=!1}}export{it as a};
