import{a as Re,b as Ce}from"./chunk-OP6XQOM3.js";import{a as ke,b as Z}from"./chunk-YAOOJ2BO.js";import{c as Me}from"./chunk-7GDFMMQX.js";import{a as xe,b as Se}from"./chunk-PIG43RP4.js";import{q as ye}from"./chunk-M2PGT4DG.js";import{a as Te}from"./chunk-OAGFXDJS.js";import{e as we}from"./chunk-FXKBO32A.js";import{c as be}from"./chunk-QSFQVNQX.js";import{a as ve}from"./chunk-ULCMDF2G.js";import{a as pe}from"./chunk-UIOKEQEI.js";import{B as T,C as H,I as q,ba as k,da as L,e as z,f as F,g as fe,ga as R,ja as l,ka as y,l as w,m as U,s as x,t as G,y as ge}from"./chunk-FDD2WAGF.js";import{c as ce,g as he}from"./chunk-JN2T2DIJ.js";import{a as ue,e as me}from"./chunk-OSPMCVET.js";import{a as Q}from"./chunk-KHBNYRDQ.js";import{g as X,i as g,l as f,s as Y}from"./chunk-NL5DRFJJ.js";import{q as de,r as J}from"./chunk-Z5QXMEAB.js";var _={splash:"msui-splash-splash"};R("components/splash/splash.module.css",`@layer msui.components {
.msui-splash-splash {
  touch-action: none;
}
}
`);var Xe=64,Ye=7;function Le(e={}){let t=l(Se,{scale:e.scale??3,margin:Xe,seed:Ye,travel:1,class:e.class?`${_.splash} ${e.class}`:_.splash,labels:e.labels});return t.setAttribute("data-msui-splash",""),t}var He=e=>l(Le,{scale:e.compact?2:3});var h={band:"msui-stage-band",bottom:"msui-stage-bottom",canvas:"msui-stage-canvas",chips:"msui-stage-chips",corner:"msui-stage-corner",hint:"msui-stage-hint",hintKey:"msui-stage-hintKey",hintStatus:"msui-stage-hintStatus",hintText:"msui-stage-hintText",hintTitle:"msui-stage-hintTitle",ink:"msui-stage-ink",lead:"msui-stage-lead",overlays:"msui-stage-overlays",row:"msui-stage-row",slot:"msui-stage-slot",stage:"msui-stage-stage",status:"msui-stage-status",tools:"msui-stage-tools",top:"msui-stage-top",topRight:"msui-stage-topRight"};R("stage/stage.module.css",`@layer msui.components {
.msui-stage-stage {
  --msui-stage-edge: var(--msui-space-2);
  --msui-stage-band-fade: var(--msui-space-5);
  --msui-stage-top-inset: 0px;
  background: var(--msui-stage-color, #fff);
  isolation: isolate;
  flex: auto;
  width: 100%;
  min-width: 0;
  height: 100%;
  min-height: 0;
  position: relative;
  overflow: hidden;
}

.msui-stage-canvas {
  opacity: 1;
  transition: opacity var(--msui-motion-slow) var(--msui-ease);
  position: absolute;
  inset: 0;

  &[data-quiet] {
    opacity: 0;
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.msui-stage-ink {
  color: var(--msui-text);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  pointer-events: none;
  position: absolute;
  inset: 0;
}

.msui-stage-slot {
  pointer-events: none;
}

:where(.msui-stage-slot) > * {
  pointer-events: auto;
}

.msui-stage-top {
  pointer-events: none;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;

  &:after {
    content: "";
    height: var(--msui-stage-band-fade);
    background: linear-gradient(to bottom, var(--msui-stage-color, #fff), transparent);
    display: block;
  }

  &[hidden] {
    display: none;
  }
}

.msui-stage-band {
  background: var(--msui-stage-color, #fff);
  pointer-events: auto;
}

.msui-stage-lead {
  top: calc(var(--msui-stage-top-inset) + var(--msui-stage-edge));
  left: var(--msui-stage-edge);
  justify-items: start;
  gap: var(--msui-space-2);
  max-width: calc(100% - 2 * var(--msui-stage-edge));
  grid-template-columns: minmax(0, auto);
  display: grid;
  position: absolute;
}

.msui-stage-bottom {
  right: calc(var(--msui-stage-edge) + var(--msui-stage-inset-right, 0px));
  bottom: var(--msui-stage-edge);
  left: calc(var(--msui-stage-edge) + var(--msui-stage-inset-left, 0px));
  align-items: end;
  gap: var(--msui-space-2);
  pointer-events: none;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  grid-template-areas: "status chips corner";
  display: grid;
  position: absolute;
}

.msui-stage-status {
  align-items: end;
  gap: var(--msui-space-1);
  flex-wrap: wrap;
  grid-area: status;
  min-width: 0;
  display: flex;
}

.msui-stage-chips {
  min-width: var(--msui-stage-reserve, 0px);
  justify-content: center;
  gap: var(--msui-space-1);
  grid-area: chips;
  display: flex;
}

.msui-stage-corner {
  --msui-hover-label-right: 0px;
  --msui-hover-label-bottom: calc(100% + var(--msui-space-2));
  grid-area: corner;
  justify-content: flex-end;
  align-items: end;
  min-width: 0;
  display: flex;
  position: relative;
}

.msui-stage-row {
  justify-content: flex-end;
  align-items: end;
  gap: var(--msui-space-2);
  margin-right: var(--msui-space-2);
  pointer-events: none;
  flex-wrap: wrap-reverse;
  min-width: 0;
  display: flex;

  & > * {
    pointer-events: auto;
  }
}

.msui-stage-tools {
  transition: opacity var(--msui-motion-fast) var(--msui-ease);
  display: flex;

  .msui-stage-stage[data-toolbar="hidden"] & {
    opacity: 0;
    pointer-events: none;
  }

  .msui-stage-stage[data-toolbar="hidden"] &:focus-within {
    opacity: 1;
    pointer-events: auto;
  }
}

.msui-stage-bottom:has( > .msui-stage-corner > .msui-stage-row > *) {
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas: "status status"
                       "chips corner";
}

.msui-stage-stage[data-compact] {
  & .msui-stage-bottom {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "status status"
                         "chips corner";
  }

  & .msui-stage-chips {
    justify-content: flex-start;
    min-width: 0;
  }
}

.msui-stage-overlays {
  position: absolute;
  inset: 0;
}

.msui-stage-topRight {
  top: calc(var(--msui-stage-top-inset, 0px) + var(--msui-stage-edge, var(--msui-space-2)));
  right: var(--msui-stage-edge, var(--msui-space-2));
  align-items: flex-end;
  gap: var(--msui-space-2);
  max-width: min(calc(70 * var(--msui-unit)), 60%);
  flex-direction: column;
  display: flex;
  position: absolute;
}

.msui-stage-hint {
  top: calc(var(--msui-stage-top-inset, 0px) + var(--msui-space-3));
  z-index: var(--msui-z-raised, 1);
  align-items: center;
  gap: var(--msui-space-2);
  max-width: calc(100% - 2 * var(--msui-space-3));
  padding: var(--msui-space-1) var(--msui-space-1) var(--msui-space-1) var(--msui-space-3);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-raised);
  box-shadow: inset 0 0 0 1px var(--msui-line),
    var(--msui-shadow-float);
  color: var(--msui-text);
  font-size: var(--msui-text-sm);
  line-height: var(--msui-leading-sm);
  width: max-content;
  display: flex;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.msui-stage-hintText {
  white-space: normal;
  overflow-wrap: anywhere;
}

.msui-stage-hintTitle {
  font-weight: var(--msui-weight-strong);
}

.msui-stage-hintStatus {
  color: var(--msui-text-muted);
}

.msui-stage-hintKey {
  padding: 0 var(--msui-space-1);
  border-radius: var(--msui-radius-sm);
  box-shadow: inset 0 0 0 1px var(--msui-line);
  color: var(--msui-text-muted);
  font-family: inherit;
  font-size: var(--msui-text-xs);
  line-height: var(--msui-leading-sm);
  flex: none;
}
}
`);function Je(e){return .2126*ee(e>>16&255)+.7152*ee(e>>8&255)+.0722*ee(e&255)}function ee(e){let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4}var Qe=.179;function Ue(e){return e<Qe?"dark":"light"}function oe(e){return Ue(Je(e))}var B=e=>Math.max(0,Math.min(255,Math.round(e))),D=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/;function te(e){let t=e.endsWith("%"),o=t?e.slice(0,-1):e;if(D.test(o))return B(t?Number(o)*255/100:Number(o))}function Ze(e){if(e===void 0)return 1;let t=e.endsWith("%"),o=t?e.slice(0,-1):e;if(D.test(o))return Math.max(0,Math.min(1,t?Number(o)/100:Number(o)))}function _e(e){let t=/^(.*?)(deg|turn|rad|grad)?$/.exec(e);if(!t||!D.test(t[1]))return;let o=Number(t[1]);return((t[2]==="turn"?o*360:t[2]==="rad"?o*180/Math.PI:t[2]==="grad"?o*.9:o)%360+360)%360}function Ee(e){let t=e.endsWith("%")?e.slice(0,-1):e;if(D.test(t))return Math.max(0,Math.min(1,Number(t)/100))}var N=J(),W=de();function ne(e){let t=e.trim().toLowerCase();if(t==="transparent")return[0,0];let o=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(t)?.[1];if(o){let s=o.length<=4?[...o].map(n=>n+n).join(""):o,i=s.length===8?Number.parseInt(s.slice(6),16)/255:1;return[Number.parseInt(s.slice(0,6),16),i]}let a=/^(rgba?|hsla?)\(\s*([^()]*?)\s*\)$/.exec(t);if(a){let[s,i]=a[2].split(/\s*\/\s*/),n=s.split(/\s*,\s*|\s+/).filter(Boolean);if(i===void 0?n.length!==3&&n.length!==4:n.length!==3)return;let d=Ze(i??n[3]);if(d===void 0)return;if(a[1].startsWith("rgb")){let p=te(n[0]),v=te(n[1]),r=te(n[2]);return p===void 0||v===void 0||r===void 0?void 0:[p<<16|v<<8|r,d]}let u=_e(n[0]),c=Ee(n[1]),m=Ee(n[2]);return u===void 0||c===void 0||m===void 0?void 0:(N[0]=u,N[1]=c,N[2]=m,J.toRgb(W,N),[B(W[0]*255)<<16|B(W[1]*255)<<8|B(W[2]*255),d])}return Object.hasOwn(Q,t)?[Q[t],1]:void 0}function Pe(e){let t=ne(e);return t===void 0||t[1]<1?{theme:"light",color:e,resolved:!1}:{theme:oe(t[0]),color:e,resolved:!0}}var $e={empty:"msui-stage-empty-stage-empty"};R("stage/empty-stage.module.css",`@layer msui.components {
.msui-stage-empty-stage-empty {
  inset: var(--msui-stage-top-inset, 0px) 0 0;
  pointer-events: none;
  opacity: 1;
  transition: opacity var(--msui-motion-slow) var(--msui-ease);
  place-items: center;
  display: grid;
  position: absolute;

  @starting-style {
    opacity: 0;
  }

  & > * {
    pointer-events: auto;
  }

  &[data-phase="out"] {
    opacity: 0;
    transition: opacity var(--msui-stage-mark-out, .25s) var(--msui-ease-in);

    & > * {
      pointer-events: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &[data-phase="out"] {
      transition: none;
    }
  }
}
}
`);function Ie(e){let{model:t,mark:o}=e;if(!o)return null;let a=f(t.compact,s=>({compact:s}));return l(x,{when:f(t.mark,s=>s!=="gone"),children:()=>l("div",{class:$e.empty,"data-phase":t.mark,"data-msui-stage-empty":"",style:{"--msui-stage-mark-out":`${t.markFadeOutMs}ms`},children:l(x,{when:a,children:s=>o(s)})})})}var S={body:"msui-stage-hover-label-body",code:"msui-stage-hover-label-code",corner:"msui-stage-hover-label-corner",cursor:"msui-stage-hover-label-cursor",item:"msui-stage-hover-label-item",label:"msui-stage-hover-label-label",link:"msui-stage-hover-label-link",out:"msui-stage-hover-label-out",primary:"msui-stage-hover-label-primary",secondary:"msui-stage-hover-label-secondary",top:"msui-stage-hover-label-top"};R("stage/hover-label.module.css",`@layer msui.components {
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
`);var O=12;function et(e,t,o,a,s,i,n){let d=t+O+a>i?t-O-a:t+O,u=o+O+s>n?o-O-s:o+O;e.left=Math.max(0,Math.round(Math.min(d,i-a))),e.top=Math.max(0,Math.round(Math.min(u,n-s)))}function tt(e,t){let o=document.createElement("span"),a=typeof e!="string";if(o.className=t===0?S.primary:a&&e.item?`${S.secondary} ${S.item}`:S.secondary,a)for(let s of e.runs)o.append(ot(s));else o.textContent=e;return o}function ot(e){let t=document.createTextNode(e.text),o=(a,s)=>{let i=document.createElement(a);s&&(i.className=s),i.append(t),t=i};return e.code&&o("code",S.code),e.sub&&o("sub"),e.sup&&o("sup"),e.small&&o("small"),e.italic&&o("em"),e.bold&&o("strong"),e.link&&o("span",S.link),t}var Oe=[],nt=4096;function Ae(e){if(e<0||e>=nt)return`${e}px`;let t=Oe[e];return t===void 0&&(Oe[e]=t=`${e}px`),t}var ae=class{#d=0;#n=0;#a=!1;#c=!1;#s=!1;#i=!1;#y=-1;#u=-1;#t=!1;#h=0;#r=0;#f=0;#w=0;#e;#g;#o;#p;#x={left:0,top:0};#v;#m;constructor(t,o,a,s){this.#e=t,this.#g=o,this.#o=a,this.#p=s,this.#v=q(()=>this.#M()),this.#m=q(()=>{this.#b()||this.#S(!1)})}get shown(){return this.#i}move(t,o,a,s){this.#d=t,this.#n=o,this.#c=a,this.#a=s,this.#l()}leave(){this.#a=!1,this.#l()}invalidate(){this.#t=!1}setContent(t){this.#s=t,this.#l()}#b(){return this.#a&&!this.#c&&this.#s}#l(){this.#b()?(this.#m.cancel(),this.#o?this.#S(!0):this.#v.request()):this.#c||!this.#s?(this.#m.cancel(),this.#S(!1)):this.#i&&this.#m.request()}#S(t){this.#i!==t&&(this.#i=t,this.#e.classList.toggle(this.#p,!t),t?this.#e.removeAttribute("aria-hidden"):this.#e.setAttribute("aria-hidden","true"))}#T(){if(this.#t)return!0;let t=this.#g();if(!t)return!1;let o=t.getBoundingClientRect();return this.#h=o.left,this.#r=o.top,this.#f=t.clientWidth,this.#w=t.clientHeight,this.#t=!0,!0}#M(){if(this.#b()){if(this.#T()){let t=this.#x;et(t,this.#d-this.#h,this.#n-this.#r,this.#e.offsetWidth,this.#e.offsetHeight,this.#f,this.#w);let{left:o,top:a}=t;o!==this.#y&&(this.#y=o,this.#e.style.setProperty("--msui-hover-x",Ae(o))),a!==this.#u&&(this.#u=a,this.#e.style.setProperty("--msui-hover-y",Ae(a)))}this.#S(!0)}}};function j(e){let t=e.placement??"corner",o=t!=="cursor",a=t==="corner"?S.corner:t==="top-right"?S.top:S.cursor,s=l("div",{class:S.body}),i=l("div",{class:`${S.label} ${S.out} ${a}${e.class?` ${e.class}`:""}`,"aria-hidden":"true","data-placement":t,children:s}),n=new ae(i,()=>i.offsetParent,o,S.out),d=new g([]),u=q(()=>d.set([]));w(e.model.lines,m=>{m.length?(u.cancel(),d.set(m)):d.value.length&&u.request()}),w(d,m=>{m.length&&s.replaceChildren(...m.map(tt)),n.setContent(m.length>0)});let c=z("HoverLabel");return queueMicrotask(()=>{if(c.disposed)return;let m=e.area();if(!m)return;let p=e.over;F(c,()=>{if(T(m,"pointermove",r=>n.move(r.clientX,r.clientY,r.buttons!==0,!p||p(r.target))),T(m,"pointerleave",()=>n.leave()),o)return;let v=()=>n.invalidate();T(m,"pointerenter",v),H(m,v),T(m.ownerDocument,"scroll",v,{capture:!0,passive:!0})})}),i}var se=e=>!!e.closest?.("[data-msui-stage-canvas], [data-msui-hover-source]"),ze=e=>{e.ctrlKey&&e.preventDefault()},ie=e=>e.preventDefault(),E;function at(e){let t=ne(e);if(t)return t;if(E===void 0&&(E=typeof OffscreenCanvas>"u"?null:new OffscreenCanvas(1,1).getContext("2d")),!E)return;E.clearRect(0,0,1,1),E.fillStyle=e,E.fillRect(0,0,1,1);let[o,a,s,i]=E.getImageData(0,0,1,1).data;return[o<<16|a<<8|s,i/255]}var re=e=>Math.max(0,Math.min(255,Math.round(e)));function st(e){if(!e.isConnected)return;let t=e.ownerDocument.defaultView;if(!t)return;let o=0,a=0,s=0,i=1;for(let n=e;n&&i>0;n=n.parentElement){let d=at(t.getComputedStyle(n).backgroundColor);if(!d||d[1]<=0)continue;let u=d[1]*i;o+=(d[0]>>16&255)*u,a+=(d[0]>>8&255)*u,s+=(d[0]&255)*u,i*=1-d[1]}return o+=255*i,a+=255*i,s+=255*i,oe(re(o)<<16|re(a)<<8|re(s))}function Fe(e){let{model:t}=e,o=l("div",{class:h.canvas,"data-msui-stage-canvas":"",children:e.canvas}),a=y("div",{class:h.bottom,children:[l("div",{class:`${h.slot} ${h.status}`,children:e.status}),l("div",{class:`${h.slot} ${h.chips}`,children:e.chips}),y("div",{class:`${h.slot} ${h.corner}`,children:[l(x,{when:f(t.hoverAt,r=>r==="corner"),children:()=>l(j,{model:t.hover,area:()=>n,over:e.hoverOver??se})}),e.row===void 0?null:l("div",{class:h.row,"data-msui-stage-row":"",children:l(ge,{each:t.row,by:r=>r,children:r=>e.row?.[r]?.()??null})}),e.corner===void 0?null:l("div",{class:h.tools,children:e.corner})]})]}),s=e.top===void 0?void 0:G(t.band,()=>l("div",{class:h.top,children:l("div",{class:h.band,children:e.top})})),i=y("div",{class:h.ink,children:[s,l(Ie,{model:t,mark:e.emptyMark}),e.lead===void 0?null:l("div",{class:`${h.slot} ${h.lead}`,children:e.lead}),l(x,{when:f(t.hoverAt,r=>r==="cursor"),children:()=>l(j,{model:t.hover,area:()=>n,over:e.hoverOver??se,placement:"cursor"})}),y("div",{class:`${h.slot} ${h.topRight}`,"data-msui-stage-top-right":"",children:[l(x,{when:f(t.hoverAt,r=>r==="top-right"),children:()=>l(j,{model:t.hover,area:()=>n,over:e.hoverOver??se,placement:"top-right"})}),e.topRight]}),a,e.overlays===void 0?null:l("div",{class:`${h.slot} ${h.overlays}`,children:e.overlays})]}),n=y("div",{class:e.class?`${h.stage} ${e.class}`:h.stage,"data-msui-stage":"",children:[o,i]}),d=!1,u=!1,c=()=>{u=!1;let r=st(n);r?k(i,"data-msui-theme",r):u=!n.isConnected},m="",p,v=()=>{let r=n.closest("[data-msui-shell-main]")??void 0;p&&p!==r&&p.style.removeProperty("--msui-stage-color"),p=r,r&&r.style.getPropertyValue("--msui-stage-color")!==m&&r.style.setProperty("--msui-stage-color",m)};return fe(()=>p?.style.removeProperty("--msui-stage-color")),queueMicrotask(v),w(t.ink,r=>{L(n,"--msui-stage-color",r.color),m=r.color,v(),k(i,"data-msui-theme",r.theme),d=!r.resolved,d?c():u=!1}),xe(n,()=>{d&&c()}),w(t.quiet,r=>k(o,"data-quiet",r)),e.canvasLabel!==void 0&&(o.tabIndex=0,o.setAttribute("role","group"),o.setAttribute("aria-roledescription",e.canvasRole??"3D view"),e.canvasScope&&o.setAttribute(ce,e.canvasScope),w(e.canvasLabel,r=>k(o,"aria-label",r)),e.canvasKeys!==void 0&&w(e.canvasKeys,r=>k(o,"aria-keyshortcuts",r||!1))),w(t.compact,r=>k(n,"data-compact",r)),w(e.insets??{bottomLeft:0,bottomRight:0},r=>{L(n,"--msui-stage-inset-left",`${r.bottomLeft}px`),L(n,"--msui-stage-inset-right",`${r.bottomRight}px`)}),w(e.reserve??0,r=>L(n,"--msui-stage-reserve",`${r}px`)),w(e.toolbarShown??!0,r=>k(n,"data-toolbar",r?!1:"hidden")),w(t.topInset,r=>L(n,"--msui-stage-top-inset",`${r}px`)),s&&w(t.band,r=>k(s,"hidden",!r)),H(n,r=>{let b=r[r.length-1]?.contentRect;b&&t.setSize(b.width,b.height),v(),u&&c()}),s&&H(s.firstElementChild??s,r=>{let b=r[r.length-1]?.contentRect;b&&t.band.value&&t.setTopInset(b.height)}),T(o,"wheel",ze,{passive:!1}),T(a,"wheel",ze,{passive:!1}),T(n,"gesturestart",ie),T(n,"gesturechange",ie),T(n,"gestureend",ie),n}function mo(e){return l(x,{when:e.tool,children:t=>y("div",{class:h.hint,"data-stage-hint":"","data-tool-chip":"",children:[t.modes?l(be,{options:t.modes.options,value:t.modes.value,onChange:o=>e.onMode?.(o),"aria-label":`${t.title} mode`}):null,y("span",{class:h.hintText,role:"status","aria-live":"polite",children:[l("strong",{class:h.hintTitle,children:t.title})," ",t.hint,t.status?l(x,{when:t.status,children:o=>y("span",{class:h.hintStatus,children:[" \xB7 ",o]})}):null]}),l("kbd",{class:h.hintKey,title:"Escape ends it",children:"Esc"}),l(pe,{variant:"ghost",size:"xs",title:`End ${t.title.toLowerCase()} (Escape)`,onClick:()=>e.onDone(),children:"Done"})]})})}var P={bar:"msui-stage-toolbar-bar",folded:"msui-stage-toolbar-folded",row:"msui-stage-toolbar-row",scroll:"msui-stage-toolbar-scroll",stageToolbar:"msui-stage-toolbar-stageToolbar"};R("stage/toolbar.module.css",`@layer msui.components {
.msui-stage-toolbar-stageToolbar {
  justify-content: flex-end;
  align-items: end;
  min-width: 0;
  max-width: 100%;
  display: flex;

  & [role="menu"] {
    max-height: var(--msui-stage-menu-room, calc(100vh - var(--msui-space-4)));
  }
}

.msui-stage-toolbar-bar {
  align-items: end;
  gap: var(--msui-space-2);
  min-width: 0;
  display: flex;

  &[hidden] {
    display: none;
  }
}

.msui-stage-toolbar-scroll {
  min-width: 0;
  margin: calc(-1 * var(--msui-space-3));
}

.msui-stage-toolbar-row {
  align-items: end;
  gap: var(--msui-space-2);
  width: max-content;
  padding: var(--msui-space-3);
  display: flex;
}

.msui-stage-toolbar-folded {
  display: flex;
}
}
`);var it={setTimeout:(e,t)=>setTimeout(e,t),clearTimeout:e=>clearTimeout(e)},rt=700,lt=250,le=480,dt=360;function ut(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let o=0;o<e.length;o++)if(e[o]!==t[o])return!1;return!0}var Ge=class{#d;#n;#a=new g(!1);#c=new g([],ut);#s;#i=new g(0);#y=new g(!0);#u=new g({width:0,height:0},(t,o)=>t.width===o.width&&t.height===o.height);#t=new g("gone");#h=new g([]);#r;#f;#w;#e;#g;#o;#p="gone";#x=!1;constructor(t={}){let o=t.empty??!0;this.#d=new g(t.background??"#ffffff"),this.#n=new g(o),this.#f=t.mark??!0,this.#r=new g(!o||!this.#f),this.#s=new g(t.hoverPlacement??"auto"),this.#w=t.emptyDelayMs??rt,this.#e=t.markFadeOutMs??lt,this.markFadeOutMs=this.#e;let a=this.compactWidth=t.compactWidth??le,s=this.shortHeight=t.shortHeight??dt;this.#g=t.timers??it,this.background=this.#d,this.ink=f(this.#d,Pe,(i,n)=>i.theme===n.theme&&i.color===n.color&&i.resolved===n.resolved),this.empty=this.#n,this.busy=this.#a,this.hover={lines:this.#c},this.hoverPlacement=this.#s,this.hoverAt=f([this.#s,this.#u],(i,n)=>i!=="auto"?i:n.width>0&&n.width<a||n.height>0&&n.height<s?"cursor":"corner"),this.topInset=this.#i,this.band=this.#y,this.size=this.#u,this.compact=f(this.#u,i=>i.width>0&&i.width<a),this.mark=this.#t,this.quiet=f(this.#r,i=>!i),this.row=this.#h,this.#l()}showInRow(t,o){let a=this.#h.value,s=a.indexOf(t);o!==s>=0&&this.#h.set(o?[...a,t]:a.filter(i=>i!==t))}setBackground(t){this.#d.set(t)}setEmpty(t){this.#n.value!==t&&(X(()=>{this.#n.set(t),t||this.#r.set(!0)}),this.#l())}setBusy(t){this.#a.value!==t&&(this.#a.set(t),this.#l())}setHover(t){this.#c.set(t)}setHoverPlacement(t){this.#s.set(t)}setTopInset(t){this.#i.set(Math.max(0,Math.round(t)))}showBand(t){this.#y.set(t),t||this.#i.set(0)}setSize(t,o){this.#u.set({width:Math.round(t),height:Math.round(o)})}dispose(){this.#x=!0,this.#v()}#v(){this.#o!==void 0&&this.#g.clearTimeout(this.#o),this.#o=void 0}#m(t,o){this.#v(),this.#p=o,this.#o=this.#g.setTimeout(()=>{this.#o=void 0,this.#b(this.#p),this.#p==="gone"&&this.#l()},t)}#b(t){let o=this.#t.value,a=t==="out"&&o!=="in"?"gone":t;a!==o&&X(()=>{this.#t.set(a),a==="in"?this.#r.set(!1):a==="out"&&this.#r.set(!0)})}#l(){this.#t.value==="out"&&this.#o!==void 0&&!this.#x||(this.#v(),!(this.#x||!this.#f)&&(this.#n.value?!this.#a.value&&this.#t.value!=="in"&&this.#m(this.#w,"in"):(this.#b("out"),this.#t.value==="out"&&this.#m(this.#e,"gone"))))}};var mt=8,ct=8,ht={tools:"Stage tools",folded:"Toolbar",foldedToolbar:"Toolbar"},ft="msui-stage-toolbar";function V(e){return Y(e)?e.value:e}function gt(e,t,o){if(e.visible!==void 0&&!V(e.visible))return;let a=e.face?.value,s=a?.title??e.title,i=a?.icon??e.icon,n=e.disabled===void 0?void 0:V(e.disabled),d=()=>e.run?.(o()),u={id:e.id,label:s,icon:i,group:t,...n?{disabled:n}:{}},c=e.menu===void 0?void 0:V(e.menu);return c?.length?{...u,items:ke(e,c,o)}:{...u,...e.pressed?{pressed:e.pressed}:{},run:d}}function pt(e,t,o){let a=t.map(s=>s.group===void 0?{...s,group:"\0lead"}:s);for(let s of e)for(let i of s.items){let n=gt(i,s.id,o);n&&a.push(n)}return a}function qe(e){let t={...ht,...e.labels},o=Y(e.groups)?e.groups:new g(e.groups),a=e.leadRows===void 0?void 0:e.leadRows,s=e.collapsed??"auto",i=s==="auto"&&!e.stage?new g(!1):void 0,n=s==="auto"?e.stage?.compact??i:typeof s=="boolean"?new g(s):s,d=new g([],Object.is),u,c=()=>u??r,m=()=>d.set(pt(o.value,a===void 0?[]:V(a),c)),p={id:ft,icon:e.foldedIcon??"wrench",title:t.folded,menu:d},v=G(f(n,M=>!M),()=>y("div",{class:P.bar,children:[y(ve,{axis:"x",class:P.scroll,contentClass:P.row,children:[e.lead,l(Z,{groups:o,menuSide:"above",elevated:!0,"aria-label":t.tools})]}),e.aside]})),r=y("div",{class:P.stageToolbar,"data-msui-stage-toolbar":"",children:[v,l(x,{when:n,children:()=>l("div",{class:P.folded,ref:M=>{queueMicrotask(()=>{u=M.querySelector("[data-toolbar-button]")??void 0})},children:l(Z,{groups:[{id:"folded",items:[p]}],menuSide:"above",elevated:!0,"aria-label":t.foldedToolbar})})})]}),b=()=>!!r.querySelector('[aria-haspopup="menu"][aria-expanded="true"]:not([data-menu-row])');U(n,M=>k(v,"hidden",M)),U(o,()=>{n.value&&!b()&&m()});let A=-1,Ve=M=>{let $=M.target;if(!$?.closest||$.closest('[role="menu"]'))return;let C=$.closest('[aria-haspopup="menu"]');if(!C||C.getAttribute("aria-expanded")==="true"||!r.contains(C)||b())return;let I=r.closest("[data-msui-stage]"),Ke=I?I.getBoundingClientRect().top:0,K=Math.max(0,Math.round(C.getBoundingClientRect().top-Ke-ct-mt));K!==A&&(A=K,L(r,"--msui-stage-menu-room",`${K}px`)),C.closest(`.${P.folded}`)&&m()};for(let M of["pointerover","pointerdown","focusin","keydown"])T(r,M,Ve,{capture:!0});if(i){let M=z("StageToolbar");queueMicrotask(()=>{if(M.disposed)return;let $=r.closest("[data-msui-stage]")??r.parentElement;$&&F(M,()=>{H($,C=>{let I=C[C.length-1]?.contentRect;I&&I.width>0&&i.set(I.width<le)})})})}return r}function qo(e,t){let o=[e.models.scene.roots.subscribe(a=>t.setEmpty(a.length===0)),e.models.tasks.busy.subscribe(a=>t.setBusy(a)),f([e.models.canvas.look(),e.models.canvas.shownBackground()],(a,s)=>s??a.background.color).subscribe(a=>t.setBackground(we(a)))];if("hover"in e.models){let a="";o.push(e.models.hover.current.subscribe(s=>{let i=s?.label??"";i!==a&&(a=i,t.setHover(s?s.lines.map(he):[]))}))}return()=>{for(let a of o)a.unsubscribe()}}var De=(e,t)=>t.command&&e.plugin.commands.get(t.command)===void 0?!1:t.visible?t.visible(e):!0;function vt(e,t){return f([e.panes,e.shell.layout],(o,a)=>o.includes(t)&&ye(a,t))}function bt(e,t){let o=t.pane&&!t.pressed?vt(e,t.pane):void 0,a=s=>()=>{o.value?e.run("view.close",{pane:s}):t.command?e.run(t.command):e.run("view.open",{view:s})};return{id:t.id,icon:t.icon,title:t.label,visible:De(e,t),...t.run?{run:s=>t.run(e,s)}:o?{run:a(t.pane)}:{},...t.menu?{menu:t.menu(e)}:{},...t.pressed?{pressed:t.pressed(e)}:o?{pressed:o}:{},...t.disabled?{disabled:t.disabled(e)}:{},...t.badge?{badge:t.badge(e)}:{}}}var Ne=e=>!!e&&typeof e=="object"&&typeof e.subscribe=="function",We="View options";function No(e,t){let o=new Map,a=[],s=[];for(let n of t){if(n.command&&e.plugin.commands.get(n.command)===void 0)continue;if(n.group==="more"||n.where==="more"){let u=De(e,n);if(u===!1)continue;let c=()=>n.run?.(e,e.root),m=n.menu?.(e),p=n.disabled?.(e),v=n.pressed?.(e),r=n.labelOf?.(e);for(let b of[u,m,p,r])Ne(b)&&s.push(b);a.push(()=>{if(u!==!0&&!u.value)return;let b=m===void 0?void 0:Ne(m)?m.value:m,A=p?.value;return{id:n.id,label:r?.value??n.label,icon:n.icon,group:n.group,...v?{pressed:v}:{},...A?{disabled:A}:{},...n.shortcut?{keys:n.shortcut}:{},...b?.length?{items:b}:{run:c}}});continue}let d=o.get(n.group);d||o.set(n.group,d=[]),d.push(bt(e,n))}let i=[...o].map(([n,d])=>({id:n,label:n,items:d}));if(a.length){let n=()=>a.map(d=>d()).filter(d=>d!==void 0);i.push({id:"more",label:We,items:[{id:"core.toolbar.more",icon:"monitor-cog",title:We,menu:s.length?f(s,n):n()}]})}return i}var Be=(e,t,o)=>e==null?t:y("div",{style:`display: grid; gap: var(--msui-space-2); min-width: 0; justify-items: ${o?"end":"start"};`,children:[e,t]});function yt(e,t){let{plugin:o}=e;if(!("snapshots"in o.models))return f(t,()=>!1);let a=e.spec.playback?.place;return f([o.models.snapshots.steps,t],(s,i)=>(s.length>1||s.some(n=>n.transition))&&Re(a,i)==="stage")}function wt(e){return f(e.models.scene.roots,t=>{if(!t.length)return"Nothing loaded";if(t.length===1)return t[0].label;let o=t.filter(a=>a.kind==="structure").length;return o===t.length?`${o} structures`:`${t.length} items`})}function xt(e){if(!("keys"in e.models))return"";let t=ue();return f(e.models.keys.keymap,o=>o.bindings.filter(a=>a.scope==="canvas").flatMap(a=>a.keys.map(s=>me(St(s),t))).join(" "))}function St(e){let t=e.split("+");return{key:t.at(-1)===""?"+":t.pop(),mod:t.includes("mod"),alt:t.includes("alt"),shift:t.includes("shift")}}function Wo(e){let{viewer:t,stage:o}=e,{plugin:a}=t,s=f(o.empty,c=>!c),i=null;"snapshots"in a.models&&(i=l(x,{when:yt(t,e.storyOpen),children:()=>l(Ce,{plugin:a,options:t.spec.playback,variant:"floating"})})),e.framesLead&&(i=[i,e.framesLead()]);let n=c=>e.corners?.(c)??null,d=n("top-left");d!==null&&(i=[i,d]);let u=n("top-right");return l(Fe,{model:o,emptyMark:e.splash?He:void 0,top:e.top(),canvas:l("div",{"data-struct-canvas":"",ref:e.canvasRef}),canvasLabel:wt(a),canvasScope:"canvas",canvasKeys:xt(a),lead:i,status:Be(n("bottom-left"),l(Me,{status:t.status,onOpenLog:()=>e.openLog()}),!1),corner:Be(n("bottom-right"),l(x,{when:s,children:()=>l(qe,{groups:e.toolbar,stage:o})}),!0),row:e.row,insets:e.pane.insets,...e.reserve!==void 0?{reserve:e.reserve}:{},...e.topRight!==void 0||u!==null?{topRight:[e.topRight??null,u]}:{},overlays:[e.overlays??null,l("span",{[je]:"","data-msui-hover-source":"",hidden:!0})]})}var je="data-struct-hover-relay";function Bo(e){let t=null,o=()=>(t?.isConnected||(t=e.closest(`[${Te}]`)?.querySelector(`[${je}]`)??null),t),a=e.ownerDocument.defaultView,s=a?a.PointerEvent??a.MouseEvent:void 0,i={x:0,y:0,buttons:0},n,d=!1,u=()=>{n=void 0;let c=o();!c||!s||c.dispatchEvent(new s("pointermove",{bubbles:!0,clientX:i.x,clientY:i.y,buttons:i.buttons}))};return{move(c,m,p){i.x=c,i.y=m,i.buttons=p,d=!0,n===void 0&&a&&(n=a.requestAnimationFrame(u))},leave(){if(n!==void 0&&a?.cancelAnimationFrame(n),n=void 0,!d)return;d=!1;let c=o();c&&s&&c.dispatchEvent(new s("pointerleave",{bubbles:!0}))},dispose(){this.leave(),t=null}}}export{mo as a,Ge as b,qo as c,No as d,yt as e,Wo as f,Bo as g};
