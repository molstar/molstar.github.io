import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,s as r}from"./model-BxDlfbum.js";import{t as i}from"./reactive-CC9dIcdU.js";import{c as a,d as o,l as s,u as c}from"./color-D0cyPC7Z.js";import{t as l}from"./color-CrphnAjI.js";import{i as u,r as ee}from"./keymap--94lCh-K.js";import{n as d,t as f}from"./names-Cz39-B-l.js";import{$ as p,B as m,H as h,N as g,P as _,W as te,lt as ne,n as v,r as y,s as b}from"./registry-CwTs2_wf.js";import{a as x,n as S}from"./writes-DYas6y14.js";import{i as C,n as re}from"./button-DQVqugRL.js";import{n as w,r as T,t as E}from"./jsx-runtime-DeFC4CPr.js";import{n as ie,t as D}from"./segmented-DndDAx9q.js";import{n as O,t as ae}from"./theme-change-CnpEsVLz.js";import{n as oe,t as k}from"./hover-label-DoJ42bN8.js";var A;function j(){return(j=e((()=>{y(),A={band:`msui-stage-band`,bottom:`msui-stage-bottom`,canvas:`msui-stage-canvas`,chips:`msui-stage-chips`,corner:`msui-stage-corner`,hint:`msui-stage-hint`,hintKey:`msui-stage-hintKey`,hintStatus:`msui-stage-hintStatus`,hintText:`msui-stage-hintText`,hintTitle:`msui-stage-hintTitle`,ink:`msui-stage-ink`,lead:`msui-stage-lead`,overlays:`msui-stage-overlays`,row:`msui-stage-row`,slot:`msui-stage-slot`,stage:`msui-stage-stage`,status:`msui-stage-status`,tools:`msui-stage-tools`,top:`msui-stage-top`,topRight:`msui-stage-topRight`},v(`stage/stage.module.css`,`@layer msui.components {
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
`)})))()}function se(e){return .2126*M(e>>16&255)+.7152*M(e>>8&255)+.0722*M(e&255)}function M(e){let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4}function ce(e){return e<.179?`dark`:`light`}function N(e){return ce(se(e))}function P(e){let t=e.endsWith(`%`),n=t?e.slice(0,-1):e;if(R.test(n))return L(t?Number(n)*255/100:Number(n))}function le(e){if(e===void 0)return 1;let t=e.endsWith(`%`),n=t?e.slice(0,-1):e;if(R.test(n))return Math.max(0,Math.min(1,t?Number(n)/100:Number(n)))}function ue(e){let t=/^(.*?)(deg|turn|rad|grad)?$/.exec(e);if(!t||!R.test(t[1]))return;let n=Number(t[1]);return((t[2]===`turn`?n*360:t[2]===`rad`?n*180/Math.PI:t[2]===`grad`?n*.9:n)%360+360)%360}function F(e){let t=e.endsWith(`%`)?e.slice(0,-1):e;if(R.test(t))return Math.max(0,Math.min(1,Number(t)/100))}function I(e){let t=e.trim().toLowerCase();if(t===`transparent`)return[0,0];let n=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(t)?.[1];if(n){let e=n.length<=4?[...n].map(e=>e+e).join(``):n,t=e.length===8?Number.parseInt(e.slice(6),16)/255:1;return[Number.parseInt(e.slice(0,6),16),t]}let r=/^(rgba?|hsla?)\(\s*([^()]*?)\s*\)$/.exec(t);if(r){let[e,t]=r[2].split(/\s*\/\s*/),n=e.split(/\s*,\s*|\s+/).filter(Boolean);if(t===void 0?n.length!==3&&n.length!==4:n.length!==3)return;let i=le(t??n[3]);if(i===void 0)return;if(r[1].startsWith(`rgb`)){let e=P(n[0]),t=P(n[1]),r=P(n[2]);return e===void 0||t===void 0||r===void 0?void 0:[e<<16|t<<8|r,i]}let o=ue(n[0]),s=F(n[1]),c=F(n[2]);return o===void 0||s===void 0||c===void 0?void 0:(z[0]=o,z[1]=s,z[2]=c,a.toRgb(B,z),[L(B[0]*255)<<16|L(B[1]*255)<<8|L(B[2]*255),i])}return Object.hasOwn(f,t)?[f[t],1]:void 0}function de(e){let t=I(e);return t===void 0||t[1]<1?{theme:`light`,color:e,resolved:!1}:{theme:N(t[0]),color:e,resolved:!0}}var L,R,z,B;function V(){return(V=e((()=>{l(),d(),s(),o(),L=e=>Math.max(0,Math.min(255,Math.round(e))),R=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/,z=a(),B=c()})))()}var H;function U(){return(U=e((()=>{y(),H={empty:`msui-stage-empty-stage-empty`},v(`stage/empty-stage.module.css`,`@layer msui.components {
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
`)})))()}function fe(e){let{model:t,mark:r}=e;if(!r)return null;let i=n(t.compact,e=>({compact:e}));return w(h,{when:n(t.mark,e=>e!==`gone`),children:()=>w(`div`,{class:H.empty,"data-phase":t.mark,"data-msui-stage-empty":``,style:{"--msui-stage-mark-out":`${t.markFadeOutMs}ms`},children:w(h,{when:i,children:e=>r(e)})})})}function W(){return(W=e((()=>{i(),b(),U(),E()})))()}function pe(e){let t=I(e);if(t)return t;if(J===void 0&&(J=typeof OffscreenCanvas>`u`?null:new OffscreenCanvas(1,1).getContext(`2d`)),!J)return;J.clearRect(0,0,1,1),J.fillStyle=e,J.fillRect(0,0,1,1);let[n,r,i,a]=J.getImageData(0,0,1,1).data;return[n<<16|r<<8|i,a/255]}function me(e){if(!e.isConnected)return;let t=e.ownerDocument.defaultView;if(!t)return;let n=0,r=0,i=0,a=1;for(let o=e;o&&a>0;o=o.parentElement){let e=pe(t.getComputedStyle(o).backgroundColor);if(!e||e[1]<=0)continue;let s=e[1]*a;n+=(e[0]>>16&255)*s,r+=(e[0]>>8&255)*s,i+=(e[0]&255)*s,a*=1-e[1]}return n+=255*a,r+=255*a,i+=255*a,N(Y(n)<<16|Y(r)<<8|Y(i))}function he(e){let{model:t}=e,r=w(`div`,{class:A.canvas,"data-msui-stage-canvas":``,children:e.canvas}),i=T(`div`,{class:A.bottom,children:[w(`div`,{class:`${A.slot} ${A.status}`,children:e.status}),w(`div`,{class:`${A.slot} ${A.chips}`,children:e.chips}),T(`div`,{class:`${A.slot} ${A.corner}`,children:[w(h,{when:n(t.hoverAt,e=>e===`corner`),children:()=>w(k,{model:t.hover,area:()=>s,over:e.hoverOver??G})}),e.row===void 0?null:w(`div`,{class:A.row,"data-msui-stage-row":``,children:w(m,{each:t.row,by:e=>e,children:t=>e.row?.[t]?.()??null})}),e.corner===void 0?null:w(`div`,{class:A.tools,children:e.corner})]})]}),a=e.top===void 0?void 0:te(t.band,()=>w(`div`,{class:A.top,children:w(`div`,{class:A.band,children:e.top})})),o=T(`div`,{class:A.ink,children:[a,w(fe,{model:t,mark:e.emptyMark}),e.lead===void 0?null:w(`div`,{class:`${A.slot} ${A.lead}`,children:e.lead}),w(h,{when:n(t.hoverAt,e=>e===`cursor`),children:()=>w(k,{model:t.hover,area:()=>s,over:e.hoverOver??G,placement:`cursor`})}),T(`div`,{class:`${A.slot} ${A.topRight}`,"data-msui-stage-top-right":``,children:[w(h,{when:n(t.hoverAt,e=>e===`top-right`),children:()=>w(k,{model:t.hover,area:()=>s,over:e.hoverOver??G,placement:`top-right`})}),e.topRight]}),i,e.overlays===void 0?null:w(`div`,{class:`${A.slot} ${A.overlays}`,children:e.overlays})]}),s=T(`div`,{class:e.class?`${A.stage} ${e.class}`:A.stage,"data-msui-stage":``,children:[r,o]}),c=!1,l=!1,u=()=>{l=!1;let e=me(s);e?S(o,`data-msui-theme`,e):l=!s.isConnected},d=``,f,v=()=>{let e=s.closest(`[data-msui-shell-main]`)??void 0;f&&f!==e&&f.style.removeProperty(`--msui-stage-color`),f=e,e&&e.style.getPropertyValue(`--msui-stage-color`)!==d&&e.style.setProperty(`--msui-stage-color`,d)};return ne(()=>f?.style.removeProperty(`--msui-stage-color`)),queueMicrotask(v),p(t.ink,e=>{x(s,`--msui-stage-color`,e.color),d=e.color,v(),S(o,`data-msui-theme`,e.theme),c=!e.resolved,c?u():l=!1}),O(s,()=>{c&&u()}),p(t.quiet,e=>S(r,`data-quiet`,e)),e.canvasLabel!==void 0&&(r.tabIndex=0,r.setAttribute(`role`,`group`),r.setAttribute(`aria-roledescription`,e.canvasRole??`3D view`),e.canvasScope&&r.setAttribute(ee,e.canvasScope),p(e.canvasLabel,e=>S(r,`aria-label`,e)),e.canvasKeys!==void 0&&p(e.canvasKeys,e=>S(r,`aria-keyshortcuts`,e||!1))),p(t.compact,e=>S(s,`data-compact`,e)),p(e.insets??{bottomLeft:0,bottomRight:0},e=>{x(s,`--msui-stage-inset-left`,`${e.bottomLeft}px`),x(s,`--msui-stage-inset-right`,`${e.bottomRight}px`)}),p(e.reserve??0,e=>x(s,`--msui-stage-reserve`,`${e}px`)),p(e.toolbarShown??!0,e=>S(s,`data-toolbar`,!e&&`hidden`)),p(t.topInset,e=>x(s,`--msui-stage-top-inset`,`${e}px`)),a&&p(t.band,e=>S(a,`hidden`,!e)),g(s,e=>{let n=e[e.length-1]?.contentRect;n&&t.setSize(n.width,n.height),v(),l&&u()}),a&&g(a.firstElementChild??a,e=>{let n=e[e.length-1]?.contentRect;n&&t.band.value&&t.setTopInset(n.height)}),_(r,`wheel`,K,{passive:!1}),_(i,`wheel`,K,{passive:!1}),_(s,`gesturestart`,q),_(s,`gesturechange`,q),_(s,`gestureend`,q),s}function ge(e){return w(h,{when:e.tool,children:t=>T(`div`,{class:A.hint,"data-stage-hint":``,"data-tool-chip":``,children:[t.modes?w(D,{options:t.modes.options,value:t.modes.value,onChange:t=>e.onMode?.(t),"aria-label":`${t.title} mode`}):null,T(`span`,{class:A.hintText,role:`status`,"aria-live":`polite`,children:[w(`strong`,{class:A.hintTitle,children:t.title}),` `,t.hint,t.status?w(h,{when:t.status,children:e=>T(`span`,{class:A.hintStatus,children:[` · `,e]})}):null]}),w(`kbd`,{class:A.hintKey,title:`Escape ends it`,children:`Esc`}),w(re,{variant:`ghost`,size:`xs`,title:`End ${t.title.toLowerCase()} (Escape)`,onClick:()=>e.onDone(),children:`Done`})]})})}var G,K,q,J,Y;function X(){return(X=e((()=>{i(),b(),C(),ie(),ae(),u(),j(),V(),W(),oe(),E(),G=e=>!!e.closest?.(`[data-msui-stage-canvas], [data-msui-hover-source]`),K=e=>{e.ctrlKey&&e.preventDefault()},q=e=>e.preventDefault(),Y=e=>Math.max(0,Math.min(255,Math.round(e)))})))()}function _e(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}var Z,Q;function $(){return($=e((()=>{i(),V(),Z={setTimeout:(e,t)=>setTimeout(e,t),clearTimeout:e=>clearTimeout(e)},Q=class{#e;#t;#n=new r(!1);#r=new r([],_e);#i;#a=new r(0);#o=new r(!0);#s=new r({width:0,height:0},(e,t)=>e.width===t.width&&e.height===t.height);#c=new r(`gone`);#l=new r([]);#u;#d;#f;#p;#m;#h;#g=`gone`;#_=!1;constructor(e={}){let t=e.empty??!0;this.#e=new r(e.background??`#ffffff`),this.#t=new r(t),this.#d=e.mark??!0,this.#u=new r(!t||!this.#d),this.#i=new r(e.hoverPlacement??`auto`),this.#f=e.emptyDelayMs??700,this.#p=e.markFadeOutMs??250,this.markFadeOutMs=this.#p;let i=this.compactWidth=e.compactWidth??480,a=this.shortHeight=e.shortHeight??360;this.#m=e.timers??Z,this.background=this.#e,this.ink=n(this.#e,de,(e,t)=>e.theme===t.theme&&e.color===t.color&&e.resolved===t.resolved),this.empty=this.#t,this.busy=this.#n,this.hover={lines:this.#r},this.hoverPlacement=this.#i,this.hoverAt=n([this.#i,this.#s],(e,t)=>e===`auto`?t.width>0&&t.width<i||t.height>0&&t.height<a?`cursor`:`corner`:e),this.topInset=this.#a,this.band=this.#o,this.size=this.#s,this.compact=n(this.#s,e=>e.width>0&&e.width<i),this.mark=this.#c,this.quiet=n(this.#u,e=>!e),this.row=this.#l,this.#x()}showInRow(e,t){let n=this.#l.value;t!==n.indexOf(e)>=0&&this.#l.set(t?[...n,e]:n.filter(t=>t!==e))}setBackground(e){this.#e.set(e)}setEmpty(e){this.#t.value!==e&&(t(()=>{this.#t.set(e),e||this.#u.set(!0)}),this.#x())}setBusy(e){this.#n.value!==e&&(this.#n.set(e),this.#x())}setHover(e){this.#r.set(e)}setHoverPlacement(e){this.#i.set(e)}setTopInset(e){this.#a.set(Math.max(0,Math.round(e)))}showBand(e){this.#o.set(e),e||this.#a.set(0)}setSize(e,t){this.#s.set({width:Math.round(e),height:Math.round(t)})}dispose(){this.#_=!0,this.#v()}#v(){this.#h!==void 0&&this.#m.clearTimeout(this.#h),this.#h=void 0}#y(e,t){this.#v(),this.#g=t,this.#h=this.#m.setTimeout(()=>{this.#h=void 0,this.#b(this.#g),this.#g===`gone`&&this.#x()},e)}#b(e){let n=this.#c.value,r=e===`out`&&n!==`in`?`gone`:e;r!==n&&t(()=>{this.#c.set(r),r===`in`?this.#u.set(!1):r===`out`&&this.#u.set(!0)})}#x(){(this.#c.value!==`out`||this.#h===void 0||this.#_)&&(this.#v(),this.#_||!this.#d||(this.#t.value?!this.#n.value&&this.#c.value!==`in`&&this.#y(this.#f,`in`):(this.#b(`out`),this.#c.value===`out`&&this.#y(this.#p,`gone`))))}}})))()}export{X as a,ge as i,$ as n,he as r,Q as t};