import{b as g}from"./chunk-5QQVQ5ZU.js";import{B as c,H as p,ga as v,o as u}from"./chunk-FDD2WAGF.js";var m=class{constructor(r){this.target=-1;this.items=[...r.querySelectorAll(":scope > [data-id]")],this.#t()}#e;stale(){this.#e=void 0}#t(){let{items:r}=this,t=new Float64Array(r.length);for(let n=0;n<r.length;n++){let s=r[n].getBoundingClientRect();t[n]=s.top+s.height/2}return this.#e=t,t}indexAt(r){let t=this.#e??this.#t(),n=0,s=t.length;for(;n<s;){let d=n+s>>1;r<t[d]?s=d:n=d+1}return n}#r(r){let{items:t}=this;if(!(r<0||t.length===0))return r<t.length?t[r]:t[t.length-1]}mark(r){if(r===this.target)return;this.#r(this.target)?.removeAttribute("data-drop"),this.target=r;let t=this.#r(r);t&&t.setAttribute("data-drop",r<this.items.length?"before":"after")}moveOf(r){let t=r?this.items.indexOf(r):-1,n=this.target;if(!(n<0||n===t||n===t+1))return n>t?n-1:n}};var y=4,w='button, a[href], input, select, textarea, [contenteditable]:not([contenteditable="false"]), [role="button"], [role="menuitem"], [role="checkbox"], [role="switch"], [role="slider"], [tabindex]';function A(o,r,t){o.classList.add("msui-reorder");let n;p(o,{start(e){if(e.button!==0)return;let i=e.target.closest?.(r),a=i?.closest("[data-id]");if(!i||!a||a.parentElement!==o)return;let l=e.target.closest(w);if(l&&l!==i&&i.contains(l))return;e.preventDefault(),e.stopPropagation();let h=new m(o);return a.setAttribute("data-dragging",""),n={rows:h,self:a,x:e.clientX,y:e.clientY,rowHandle:i===a,moved:!1},n},move(e,i){!i.moved&&Math.hypot(e.clientX-i.x,e.clientY-i.y)<=y||(i.moved=!0,i.rows.mark(i.rows.indexAt(e.clientY)))},end(e,i,a){n===e&&(n=void 0),e.self.removeAttribute("data-dragging");let l=e.rows.moveOf(e.self);e.rows.mark(-1),i==="up"&&l!==void 0&&t(e.self.dataset.id,l),i==="up"&&!e.moved&&e.rowHandle&&e.self.isConnected&&(e.self.focus({preventScroll:!0}),e.self.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:1,button:0,clientX:a?.clientX??e.x,clientY:a?.clientY??e.y,shiftKey:!!a?.shiftKey,ctrlKey:!!a?.ctrlKey,metaKey:!!a?.metaKey,altKey:!!a?.altKey})))}});let s=()=>n?.rows.stale(),d=o.ownerDocument;c(d,"scroll",s,{capture:!0,passive:!0}),d.defaultView&&c(d.defaultView,"resize",s,{passive:!0})}var f={grip:"msui-reorder-grip",live:"msui-reorder-live"};v("components/reorder/reorder.module.css",`@layer msui.components {
.msui-reorder-grip {
  width: var(--msui-icon-slot);
  height: var(--msui-control-height);
  border-radius: var(--msui-radius-sm);
  color: var(--msui-text-muted);
  cursor: grab;
  touch-action: none;
  background: none;
  border: 0;
  flex: none;
  justify-content: center;
  align-items: center;
  padding: 0;
  display: inline-flex;

  &:focus-visible {
    outline: var(--msui-picked-ring);
    outline-offset: var(--msui-picked-offset);
  }
}

.msui-reorder-live {
  clip-path: inset(50%);
  white-space: nowrap;
  width: 1px;
  height: 1px;
  position: absolute;
  overflow: hidden;
}
}
`);function S(o){typeof document<"u"&&b();let r=t=>{if(t.key!=="ArrowUp"&&t.key!=="ArrowDown")return;t.preventDefault();let n=t.currentTarget.closest("[data-id]")?.parentElement,s=o.onStep(t.key==="ArrowUp"?-1:1);s!==!1&&queueMicrotask(()=>{if(!n)return;let d=n.querySelector(`:scope > [data-id="${CSS.escape(s)}"]`);d?.querySelector("[data-grip]")?.focus();let e=[...n.children].filter(i=>i.hasAttribute("data-id"));d&&E(`${e.indexOf(d)+1} of ${e.length}`)})};return u("button",{type:"button",class:f.grip,"data-grip":"","data-tip":"Drag to reorder, or press the up and down arrows","aria-label":o.label,"aria-keyshortcuts":"ArrowUp ArrowDown",onKeyDown:r,children:u(g,{name:"grip-vertical"})})}function b(){let o=document.querySelector("[data-reorder-live]");return o||(o=document.createElement("div"),o.className=f.live,o.setAttribute("role","status"),o.setAttribute("aria-live","polite"),o.setAttribute("data-reorder-live",""),document.body.append(o),o)}function E(o){let r=b();r.textContent=r.textContent===o?`${o}\xA0`:o}export{A as a,S as b};
