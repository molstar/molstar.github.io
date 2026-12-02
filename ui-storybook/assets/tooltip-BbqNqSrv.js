import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{F as t,N as n,P as r,n as i,r as a,s as o}from"./registry-CwTs2_wf.js";var s;function c(){return(c=e((()=>{a(),s={muted:`msui-tooltip-muted`,tooltip:`msui-tooltip-tooltip`,"tooltip-in":`msui-tooltip-tooltip-in`},i(`components/tooltip/tooltip.module.css`,`@layer msui.components {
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
`)})))()}function l(e){let t=e.parentElement?.closest(`[data-tip-group], ${g}`);return t&&t.dataset.tipGroup!==`none`?t:void 0}function u(e){let i=document.createElement(`div`);i.className=s.tooltip,i.setAttribute(`role`,`tooltip`),i.setAttribute(`popover`,`manual`),i.hidden=!0,e.append(i);let a=()=>{i.hidden=!1,typeof i.showPopover==`function`&&i.isConnected&&!i.matches(`:popover-open`)&&i.showPopover()},o=()=>{i.hidden=!0,typeof i.hidePopover==`function`&&i.matches(`:popover-open`)&&i.hidePopover()},c,u=!1,g,_=0,v=!1,y=e=>{let t=l(e);return!!t&&t===g&&(!i.hidden||v||Date.now()-_<=h)},b,x=t(()=>{let e=b;b=void 0,e&&T(e)}),S=n(void 0,()=>!d(c)&&w()),C=e=>{let t=e.dataset.tipRow!==void 0;if(t?p(i,e):i.textContent=e.dataset.tip??e.textContent??``,!i.textContent?.trim())return w();if(i.dataset.kind=t?`row`:``,i.style.paddingBlock=``,a(),t){let t=Number.parseFloat(getComputedStyle(i).lineHeight),n=e.getBoundingClientRect().height;t>0&&n>t&&(i.style.paddingBlock=`${(n-t)/2}px`,i.getBoundingClientRect().height>n+.5&&(i.style.paddingBlock=``))}let n=t?`beside`:e.dataset.tipSide??`bottom`,r=e.getBoundingClientRect(),o=i.getBoundingClientRect(),s,c,l;if(n===`beside`){let t=e.closest(`[data-tip-edge]`)??e.closest(`[role="tabpanel"]`),n=t?.getBoundingClientRect()??r;l=n;let i=n.left-8-o.width,a=n.right+8,u=i>=4,d=a+o.width<=window.innerWidth-4,f=t?.dataset.tipEdge,p=n.left,m=window.innerWidth-n.right;s=f===`left`&&u?i:f===`right`&&d?a:u&&(!d||p>=m)?i:a,c=r.top+(r.height-o.height)/2}else if(n===`left`||n===`right`){let e=r.left-8-o.width,t=r.right+8;s=n===`left`?e>=4?e:t:t+o.width<=window.innerWidth-4?t:e,c=r.top+(r.height-o.height)/2}else{let e=r.top-8-o.height,t=r.bottom+8,i=t+o.height<=window.innerHeight-4;c=n===`top`?e>=4?e:t:i||e<4?t:e,s=r.left+(r.width-o.width)/2}if(s=Math.max(4,Math.min(s,window.innerWidth-o.width-4)),c=Math.max(4,Math.min(c,window.innerHeight-o.height-4)),l&&s<l.right&&s+o.width>l.left&&l!==r)return w();i.style.transform=`translate(${Math.round(s)}px, ${Math.round(c)}px)`,i.dataset.side=n},w=()=>{x.cancel(),b=void 0,S?.disconnect(),c=void 0,i.hidden||(_=Date.now()),o()},T=e=>{if(c!==e||!d(e))return w();C(e),i.hidden||(g=l(e),S?.disconnect(),S?.observe(e))},E=(e,t,n)=>{if(x.cancel(),b=void 0,u=n,e.dataset.tip===void 0&&!f(e))c=void 0,o();else{if(c=e,t)return T(e);i.hidden||(_=Date.now(),o()),b=e,x.start(m)}},D=(e,t=!1)=>{let n=e.target,r=n?.closest?.(`[data-tip], [data-tip-overflow], [data-tip-row]`)??void 0;if(!r?.closest(`[inert]`)&&!(r?.dataset.tipRow!==void 0&&(t?n!==r:!n?.closest(`[data-tip-part]`))))return r},O=[r(e,`pointerover`,e=>{try{c&&!c.isConnected&&w();let t=D(e);if(!t||t===c)return;E(t,y(t),!0)}finally{v=!!g&&g.contains(e.target)}}),r(e,`pointermove`,e=>{c&&(!c.isConnected||u&&!c.contains(e.target))&&w()},{passive:!0}),r(e,`pointerout`,e=>{g&&!g.contains(e.relatedTarget)&&(v=!1);let t=D(e);t&&!t.contains(e.relatedTarget)&&w()}),r(e,`focusin`,e=>{let t=D(e,!0);t?.matches(`:focus-visible`)&&E(t,!0,!1)}),r(e,`focusout`,w),r(e,`pointerdown`,w),r(window,`keydown`,w),r(window,`scroll`,w,{capture:!0})];return()=>{w(),i.remove(),S?.disconnect();for(let e of O)e()}}function d(e){return!!e&&e.isConnected&&(e.checkVisibility?.()??!0)&&!e.closest(`[inert]`)}function f(e){if(e.dataset.tipRow===void 0)return e.scrollWidth-e.clientWidth>1;for(let t of e.querySelectorAll(`[data-tip-part]`))if(t.scrollWidth-t.clientWidth>1)return!0;return!1}function p(e,t){e.textContent=``;let n=!0;for(let r of t.querySelectorAll(`[data-tip-part]`)){let t=r.textContent?.trim();if(!t)continue;let i=document.createElement(`span`);i.textContent=t;let a=getComputedStyle(r);i.style.fontSize=a.fontSize,i.style.fontWeight=a.fontWeight,n||(i.className=s.muted),n||e.append(` `),e.append(i),n=!1}}var m,h,g;function _(){return(_=e((()=>{o(),c(),m=350,h=300,g=`[role="toolbar"], [role="menu"], [role="menubar"], [role="listbox"], [role="tree"], [role="tablist"], [role="grid"], [role="list"], ul, ol`})))()}export{u as n,_ as t};