import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,p as n,s as r}from"./model-BxDlfbum.js";import{n as i,t as a}from"./reactive-CC9dIcdU.js";import{B as o,H as s,J as c,S as l,et as u,ft as d,n as f,nt as p,r as m,s as h}from"./registry-CwTs2_wf.js";import{n as g,r as _,t as v}from"./state-C4ROSwJx.js";import{n as ee,t as y}from"./icon-BU2fdh5s.js";import{i as te,n as b}from"./button-DQVqugRL.js";import{n as x,r as S,t as ne}from"./jsx-runtime-DeFC4CPr.js";import{n as re,t as C}from"./scroll-area-KdMmLTEB.js";import{n as ie,t as ae}from"./text-input-Bi_7FU7a.js";import{n as oe,t as se}from"./popover-ChT0StYN.js";import{a as w,i as T,n as ce,r as le}from"./stepper-model-BA0UO9ic.js";import{n as E,t as ue}from"./markdown-DiqIknCN.js";var D;function O(){return(O=e((()=>{m(),D={bar:`msui-playback-bar`,barClip:`msui-playback-barClip`,barFold:`msui-playback-barFold`,barGroup:`msui-playback-barGroup`,barMark:`msui-playback-barMark`,barPosition:`msui-playback-barPosition`,barSr:`msui-playback-barSr`,barTime:`msui-playback-barTime`,bare:`msui-playback-bare`,card:`msui-playback-card`,counter:`msui-playback-counter`,deck:`msui-playback-deck`,description:`msui-playback-description`,descriptionContent:`msui-playback-descriptionContent`,dot:`msui-playback-dot`,dots:`msui-playback-dots`,label:`msui-playback-label`,lead:`msui-playback-lead`,list:`msui-playback-list`,listIndex:`msui-playback-listIndex`,listItems:`msui-playback-listItems`,listRow:`msui-playback-listRow`,listRows:`msui-playback-listRows`,listRowsContent:`msui-playback-listRowsContent`,listTitle:`msui-playback-listTitle`,plain:`msui-playback-plain`,playbackBar:`msui-playback-playbackBar`,position:`msui-playback-position`,rowWrap:`msui-playback-rowWrap`,scrubber:`msui-playback-scrubber`,speed:`msui-playback-speed`,status:`msui-playback-status`,stepFooter:`msui-playback-stepFooter`,stepRow:`msui-playback-stepRow`,title:`msui-playback-title`},f(`components/playback/playback.module.css`,`@layer msui.components {
.msui-playback-deck, .msui-playback-card {
  --msui-icon-size: var(--msui-icon-sm);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-raised);
  box-shadow: inset 0 0 0 1px var(--msui-line),
    var(--msui-shadow-float);
  color: var(--msui-text);
  font: var(--msui-text-sm) / var(--msui-leading-sm) var(--msui-font-sans);
}

.msui-playback-deck {
  grid-template-columns: minmax(0, 1fr);
  justify-self: start;
  width: fit-content;
  max-width: 100%;
  display: grid;
  overflow: clip;

  &:not(:has([data-row])) {
    display: none;
  }

  & [data-row] {
    box-shadow: 0 -1px 0 var(--msui-line);
  }
}

.msui-playback-card {
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  display: flex;
  overflow: clip;
}

.msui-playback-stepRow {
  min-width: 0;
  padding: 0 var(--msui-surface-pad) var(--msui-space-2);
  align-items: center;
  display: flex;
}

.msui-playback-stepFooter {
  min-width: 0;
  padding: var(--msui-space-1) var(--msui-surface-pad);
  box-shadow: inset 0 1px var(--msui-line);
  flex: none;
}

.msui-playback-stepRow:empty, .msui-playback-stepFooter:empty {
  display: none;
}

.msui-playback-bare {
  --msui-icon-size: var(--msui-icon-sm);
  flex-direction: column;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
  display: flex;

  & .msui-playback-description {
    flex: 1 1 0;
    max-height: none;
  }

  & .msui-playback-bar, & .msui-playback-descriptionContent {
    padding-inline: var(--msui-inner);
  }
}

.msui-playback-rowWrap {
  grid-template-columns: minmax(0, 1fr);
  display: grid;
}

.msui-playback-bar {
  min-width: 0;
  height: var(--msui-header);
  padding-inline: var(--msui-surface-pad);
  align-items: center;
  gap: 0;
  display: flex;

  & button {
    color: var(--msui-text-muted);

    &:hover:not(:disabled) {
      color: var(--msui-text);
    }
  }
}

.msui-playback-lead {
  width: var(--msui-control-height);
  height: var(--msui-control-height);
  color: var(--msui-text-muted);
  flex: none;
  justify-content: center;
  align-items: center;
  display: inline-flex;
}

.msui-playback-label, .msui-playback-title {
  min-width: 0;
  max-width: 168px;
  padding-inline: var(--msui-space-2);
  white-space: nowrap;
  font-weight: var(--msui-weight-strong);
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  flex: 0 auto;
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;
}

.msui-playback-title {
  max-width: none;
  flex: auto;
  padding-inline-start: var(--msui-inner);
}

.msui-playback-counter, .msui-playback-status {
  min-width: 40px;
  padding-inline: var(--msui-space-1);
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  font-variant-numeric: tabular-nums;
  text-align: center;
  white-space: nowrap;
  flex: none;
}

.msui-playback-status {
  text-align: start;
  min-width: 56px;
  margin-inline-end: auto;

  &:empty {
    min-width: 0;
    padding: 0;
  }
}

.msui-playback-scrubber {
  min-width: 40px;
  height: var(--msui-icon);
  margin: 0 var(--msui-space-2);
  -webkit-appearance: none;
  appearance: none;
  cursor: pointer;
  background: none;
  flex: 96px;

  &::-webkit-slider-runnable-track {
    background: linear-gradient(to right,
      var(--msui-text-muted) var(--msui-progress, 0%),
      var(--msui-line-strong) var(--msui-progress, 0%));
    border-radius: 1px;
    height: 2px;
  }

  &::-webkit-slider-thumb {
    background: var(--msui-text);
    -webkit-appearance: none;
    appearance: none;
    border-radius: 50%;
    width: 10px;
    height: 10px;
    margin-top: -4px;
  }

  &::-moz-range-track {
    background: var(--msui-line-strong);
    border-radius: 1px;
    height: 2px;
  }

  &::-moz-range-progress {
    background: var(--msui-text-muted);
    border-radius: 1px;
    height: 2px;
  }

  &::-moz-range-thumb {
    background: var(--msui-text);
    border: 0;
    border-radius: 50%;
    width: 10px;
    height: 10px;
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: 2px;
    border-radius: var(--msui-radius-sm);
  }

  &:disabled {
    cursor: default;
    opacity: .5;
  }
}

.msui-playback-speed {
  flex: none;
  margin-inline-start: var(--msui-space-1);
  display: inline-flex;
}

.msui-playback-dots {
  margin-inline: var(--msui-space-1) auto;
  align-items: center;
  display: flex;
}

.msui-playback-dot {
  width: var(--msui-icon);
  height: var(--msui-control-height);
  cursor: pointer;
  background: none;
  border: 0;
  place-items: center;
  padding: 0;
  display: grid;

  &:before {
    content: "";
    background: var(--msui-line-strong);
    border-radius: 50%;
    width: 6px;
    height: 6px;
  }

  &:hover:before {
    background: var(--msui-text-muted);
  }

  &[aria-current]:before {
    background: var(--msui-text);
  }

  &:focus-visible {
    outline: 2px solid var(--msui-focus);
    outline-offset: -2px;
    border-radius: var(--msui-radius-sm);
  }
}

.msui-playback-position {
  height: var(--msui-control-height);
  padding: 0 var(--msui-space-2);
  border-radius: var(--msui-radius-md);
  font-size: var(--msui-text-xs);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  background: none;
  border: 0;
  flex: none;
  margin-inline-end: auto;

  &:hover, &[aria-expanded="true"] {
    background: var(--msui-control-hover);
  }
}

.msui-playback-title ~ .msui-playback-position, .msui-playback-title ~ .msui-playback-dots {
  margin-inline-end: 0;
}

.msui-playback-list {
  gap: var(--msui-space-1);
  min-width: 240px;
  padding: 0 var(--msui-surface-pad) var(--msui-surface-pad);
  display: grid;
}

.msui-playback-listRows {
  max-height: 216px;
}

.msui-playback-listRowsContent {
  grid-template-columns: minmax(0, 1fr);
  display: grid;
}

.msui-playback-listItems {
  grid-template-columns: minmax(0, 1fr);
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
}

.msui-playback-listRow {
  grid-template-columns: var(--msui-icon-slot) minmax(0, 1fr);
  align-items: center;
  column-gap: var(--msui-icon-gap);
  width: 100%;
  height: var(--msui-row);
  padding: 0 var(--msui-inner);
  border-radius: var(--msui-radius-md);
  color: var(--msui-text-muted);
  font: inherit;
  text-align: start;
  cursor: pointer;
  background: none;
  border: 0;
  display: grid;

  &:hover {
    background: var(--msui-control-hover);
    color: var(--msui-text);
  }

  &[aria-current] {
    color: var(--msui-accent);
  }
}

.msui-playback-listIndex {
  color: var(--msui-text-subtle);
  font-size: var(--msui-text-xs);
  font-variant-numeric: tabular-nums;
  text-align: end;
}

.msui-playback-listTitle {
  white-space: nowrap;
  min-width: 0;
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;
}

.msui-playback-description {
  max-height: 40cqh;
}

.msui-playback-descriptionContent {
  min-width: 0;
  padding: 0 var(--msui-inset) var(--msui-inset);
  overflow-wrap: anywhere;
}

.msui-playback-plain {
  white-space: pre-wrap;
  margin: 0;
}

@container msui-row-content (width < 200px) {
  .msui-playback-bar > .msui-playback-label {
    display: none;
  }
}

@container msui-row-content (width < 150px) {
  .msui-playback-bar > .msui-playback-counter {
    display: none;
  }
}

.msui-playback-playbackBar {
  --msui-icon-size: var(--msui-icon);
  align-items: center;
  gap: var(--msui-space-2);
  box-sizing: border-box;
  min-width: 0;
  max-width: 100%;
  width: var(--msui-playback-width, 448px);
  padding: var(--msui-surface-pad);
  border-radius: var(--msui-radius-lg);
  background: var(--msui-surface-raised);
  box-shadow: inset 0 0 0 1px var(--msui-line),
    var(--msui-shadow-float);
  color: var(--msui-text);
  font: var(--msui-text-sm) / var(--msui-leading-sm) var(--msui-font-sans);
  animation: msui-playback-enter var(--msui-enter) both;
  display: flex;
  container: msui-playback / inline-size;

  &[data-layout="compact"] {
    width: var(--msui-playback-compact-width, 320px);
    gap: var(--msui-space-1);
  }

  &:not(:has([data-grow])) {
    width: fit-content;
    container-type: normal;
  }

  &[data-variant="inline"] {
    width: 100%;
    box-shadow: none;
    background: none;
    border-radius: 0;
    padding: 0;
    animation: none;
  }

  & button {
    color: var(--msui-text-muted);

    &:hover:not(:disabled), &[aria-pressed="true"], &[aria-expanded="true"] {
      color: var(--msui-text);
    }
  }
}

@keyframes msui-playback-enter {
  from {
    opacity: 0;
    translate: 0 var(--msui-rise);
  }
}

.msui-playback-barGroup {
  flex: none;
  align-items: center;
  min-width: 0;
  display: flex;

  & + & {
    border-inline-start: 1px solid var(--msui-line);
    padding-inline-start: var(--msui-space-2);
  }

  &[data-grow] {
    flex: 1 1 0;
  }

  & .msui-playback-scrubber {
    min-width: var(--msui-playback-scrubber-min, 64px);
  }
}

.msui-playback-barClip {
  flex: 1 1 0;
  align-items: center;
  min-width: 0;
  display: flex;
}

.msui-playback-barFold {
  flex: none;
  display: inline-flex;
  position: relative;

  &[data-playing]:after {
    inset-inline: 4px;
    background: linear-gradient(to right,
      var(--msui-text-muted) var(--msui-progress, 0%),
      var(--msui-line) var(--msui-progress, 0%));
    content: "";
    pointer-events: none;
    border-radius: 1px;
    height: 2px;
    position: absolute;
    bottom: 1px;
  }
}

.msui-playback-barPosition, .msui-playback-barTime {
  min-width: 40px;
  padding-inline: var(--msui-space-1);
  color: var(--msui-text-muted);
  font-size: var(--msui-text-xs);
  font-variant-numeric: tabular-nums;
  text-align: center;
  white-space: nowrap;
  flex: none;
}

.msui-playback-barTime {
  min-width: 72px;
}

.msui-playback-barSr {
  clip-path: inset(50%);
  white-space: nowrap;
  width: 1px;
  height: 1px;
  position: absolute;
  overflow: hidden;
}

.msui-playback-barPosition:focus-visible {
  outline: 2px solid var(--msui-focus);
  outline-offset: -2px;
  border-radius: var(--msui-radius-sm);
}

.msui-playback-barMark {
  width: var(--msui-row);
  height: var(--msui-row);
  color: var(--msui-text-muted);
  flex: none;
  justify-content: center;
  align-items: center;
  display: inline-flex;
}

@container msui-playback (width < 360px) {
  .msui-playback-barTime {
    display: none;
  }
}

@container msui-playback (width < 280px) {
  .msui-playback-barPosition, .msui-playback-barMark {
    display: none;
  }
}
}
`)})))()}function k(e){if(e.playing.value)return`pause`;let t=e.duration.value;return!e.loop.value&&t>0&&e.time.value>=t?`replay`:`play`}function A(e){return!!e&&(e.duration.value>0||!!e.reserve?.value)}function de(e,t){return e.count.value>1||A(t)}function fe(e){k(e)===`pause`?e.pause():e.play()}var j;function M(){return(M=e((()=>{a(),w(),j=class{#e;#t;#n;#r=new r(!1);#i=new r(!1);#a=new r(0);#o=new r(!1);#s;#c;constructor(e){this.#t=e,this.#e=e.steps,this.#n=new r(Math.min(e.index??0,e.steps.length-1));let n=new r(e.steps.length).asReadonly,i=this.#n.asReadonly,a=this;this.sequence={count:n,index:i,playing:this.#r.asReadonly,title:t(i,t=>e.steps[t]?.title),previous:()=>this.goTo(this.#l(this.#n.value-1)),next:()=>this.goTo(this.#l(this.#n.value+1)),goTo:e=>this.goTo(e),togglePlay:()=>this.#r.value?this.stop():this.play()};let o=e.steps.some(e=>(e.clip??0)>0);this.clip={duration:t(i,t=>e.steps[t]?.clip??0),time:this.#a.asReadonly,playing:this.#i.asReadonly,loop:this.#o.asReadonly,step:new r(1/(e.fps??30)).asReadonly,reserve:new r(!!e.keepClip&&o).asReadonly,seek:e=>this.seek(e),play:()=>this.playClip(),pause:()=>this.stop(),...e.loopToggle?{setLoop:e=>a.#o.set(e)}:{}},this.#u(this.#n.value)}#l(e){let t=this.#e.length;return(e%t+t)%t}goTo(e){this.#e.length&&!Number.isNaN(e)&&this.#u(Math.min(Math.max(Math.trunc(e),0),this.#e.length-1))}#u(e){this.#f(),this.#n.set(e);let t=this.#e[e];this.#a.set(0),this.#o.set(!!t?.loop),(t?.clip??0)>0&&t.autoplay!==!1&&this.#d()}play(){if(this.#r.value||this.#e.length<2)return;this.#r.set(!0);let e=this.#t.clock??T;this.#s=e.every(this.#t.intervalMs??4e3,()=>this.#u(this.#l(this.#n.value+1)))}stop(){this.#s?.(),this.#s=void 0,this.#r.set(!1),this.#f()}seek(e){Number.isNaN(e)||(this.stop(),this.#a.set(Math.min(Math.max(e,0),this.clip.duration.value)))}playClip(){let e=this.clip.duration.value;e>0&&(this.stop(),!this.#o.value&&this.#a.value>=e&&this.#a.set(0),this.#d())}#d(){this.#c?.(),this.#i.set(!0);let e=this.#t.fps??30,t=this.#t.clock??T;this.#c=t.every(1e3/e,()=>{let t=this.clip.duration.value,n=this.#a.value+1/e;if(n<t)return this.#a.set(n);if(this.#o.value)return this.#a.set(n-t);this.#a.set(t),this.#f()})}#f(){this.#c?.(),this.#c=void 0,this.#i.set(!1)}dispose(){this.stop()}}})))()}function N(e){let t=Math.floor(Math.max(0,e)||0);if(t<60)return`${t} s`;let n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=String(t%60).padStart(2,`0`);return n?`${n}:${String(r).padStart(2,`0`)}:${i}`:`${r}:${i}`}var P;function F(){return(F=e((()=>{P={deck:`Playback`,steps:`Steps`,stepPosition:(e,t)=>t?`${e}: ${t}`:e,noStep:e=>`No ${e.toLowerCase()}`,filter:`Filter`,filterSteps:e=>`Filter ${e.toLowerCase()}`,previous:`Previous`,next:`Next`,play:`Play`,pause:`Pause`,timeline:`Timeline`,frames:`Frames`,durationless:`Playback`,time:`Time`,frame:`Frame`,previousFrame:`Previous frame`,nextFrame:`Next frame`,timedPosition:(e,t)=>`${e} / ${t} s`,timedValue:(e,t)=>`${e} s of ${t} s`,countedValue:(e,t)=>`frame ${e} of ${t}`,elapsed:N,stepCount:e=>`step ${e}`,status:e=>`${e} status`,running:e=>e?`running, ${e}`:`running`,paused:e=>e?`paused at ${e}`:`paused`,stepOnce:`One step`,stepOncePlaying:`One step (pause first)`,restart:`Restart`,speed:`Speed`,speedValue:e=>`${e}×`,mute:`Mute`,bar:`Playback`,animation:`Animation`,playAnimation:`Play the animation from here`,pauseAnimation:`Pause the animation`,replay:`Replay the animation`,loop:`Loop`,looping:`Loops`,noAnimation:`No animation in this step`,animationScrubber:`Animation scrubber`,showAnimation:`Show the animation’s scrubber`,hideAnimation:`Hide the animation’s scrubber`,barPosition:(e,t)=>`${e<1?`–`:e} / ${t}`,goToStep:e=>`${e}: go to a step`,barPositionSaid:(e,t,n)=>e<1?`No step of ${t}`:`Step ${e} of ${t}${n?`: ${n}`:``}`,loopingValue:e=>`${e}, looping`}})))()}function I(e){return e.duration?`timed`:e.count?`counted`:`durationless`}function pe(e){let t=I(e);return t===`timed`?(e.duration?.value??0)>0:t!==`counted`||(e.count?.value??0)>1}function L(e){return(Math.max(0,e)||0).toFixed(1)}function R(e,t=P){let n=I(e);return n===`timed`?t.timedPosition(L(e.time?.value??0),L(e.duration.value)):n===`counted`?`${(e.index?.value??0)+1} / ${e.count.value}`:B(e,t,` · `)}function z(e,t=P){let n=I(e);if(n===`timed`)return t.timedValue(L(e.time?.value??0),L(e.duration.value));if(n===`counted`)return t.countedValue((e.index?.value??0)+1,e.count.value);let r=B(e,t,`, `);return e.playing.value?t.running(r):t.paused(r)}function B(e,t,n){let r=e.elapsed?t.elapsed(e.elapsed.value):``,i=e.steps?t.stepCount(e.steps.value):``;return r&&i?`${r}${n}${i}`:r||i}var V,H,U;function W(){return(W=e((()=>{a(),w(),F(),V=[.25,.5,1,2,4],H=class{#e;#t=new r(0);#n;#r;#i=new r(!1);#a;#o;constructor(e){this.#e=e,this.periodic=e.periodic!==!1,this.#r=e.duration!==void 0,this.#n=new r(this.#r?e.duration:e.count??0),this.#r?(this.duration=this.#n.asReadonly,this.time=this.#t.asReadonly):(this.count=this.#n.asReadonly,this.index=this.#t.asReadonly),this.speeds=e.speeds,this.#a=new r(e.speed??1)}get playing(){return this.#i.asReadonly}get speed(){return this.speeds?this.#a.asReadonly:void 0}seek(e){if(Number.isNaN(e))return;let t=this.#r?this.#n.value:this.#n.value-1,n=Math.min(Math.max(this.#r?e:Math.round(e),0),Math.max(t,0));n!==this.#t.value&&(this.#t.set(n),this.#e.onSeek?.(n))}setLength(e){this.#n.set(Math.max(0,e)||0),this.seek(this.#t.value),this.#s()<=0&&this.pause()}play(){if(this.#i.value)return;let e=this.#s();e<=0||(this.#t.value>=e&&!this.periodic&&this.seek(0),this.#i.set(!0),this.#l())}pause(){this.#o?.(),this.#o=void 0,this.#i.set(!1)}togglePlay(){this.#i.value?this.pause():this.play()}setSpeed(e){e>0&&e!==this.#a.value&&(this.#a.set(e),this.#o&&this.#l())}dispose(){this.pause()}#s(){return this.#r?this.#n.value:this.#n.value-1}#c(){return this.#e.fps??(this.#r?30:10)}#l(){this.#o?.();let e=this.#e.clock??T,t=this.#r?1e3/this.#c():1e3/(this.#c()*this.#a.value);this.#o=e.every(t,()=>this.#u())}#u(){if(this.#s()<=0)return this.pause();let e=this.#n.value;if(this.#r){let t=this.#t.value+this.#a.value/this.#c();return t<e?this.seek(t):this.periodic?this.seek(t-e*Math.floor(t/e)):(this.seek(e),this.pause())}let t=this.#t.value+1;if(t<e)return this.seek(t);if(this.periodic)return this.seek(0);this.pause()}},U=class{#e;#t=new r(0);#n=new r(0);#r=new r(!1);#i;#a=0;#o=0;#s;constructor(e={}){this.#e=e,this.elapsed=e.elapsed===!1?void 0:this.#t.asReadonly,this.steps=e.steps===!1?void 0:this.#n.asReadonly,this.speeds=e.speeds,this.#i=new r(e.speed??1),this.restart=e.restart===!1?void 0:()=>this.#c(),this.stepOnce=e.stepOnce===!1?void 0:()=>this.#l()}get playing(){return this.#r.asReadonly}get speed(){return this.speeds?this.#i.asReadonly:void 0}play(){this.#r.value||(this.#r.set(!0),this.#d())}pause(){this.#s?.(),this.#s=void 0,this.#r.set(!1)}togglePlay(){this.#r.value?this.pause():this.play()}setSpeed(e){e>0&&e!==this.#i.value&&(this.#a=this.#t.value,this.#o=this.#n.value,this.#i.set(e),this.#s&&this.#d())}dispose(){this.pause()}#c(){this.#a=0,this.#o=0,this.#n.set(0),this.#t.set(0),this.#e.onRestart?.()}#l(){this.#r.value||this.#u()}#u(){let e=this.#n.value+1;this.#n.set(e);let t=(this.#e.stepMs??100)/1e3/this.#i.value;this.#t.set(this.#a+(e-this.#o)*t),this.#e.onStep?.(e)}#d(){this.#s?.();let e=this.#e.clock??T;this.#s=e.every((this.#e.stepMs??100)/this.#i.value,()=>this.#u())}}})))()}function me(e){return x(`section`,{class:e.class?`${D.deck} ${e.class}`:D.deck,"aria-label":Q(e.labels).deck,children:e.children})}function he(e){return x(s,{when:t(e.model.count,e=>e>1),children:()=>x(`div`,{class:D.rowWrap,"data-row":``,children:x(G,{...e,lead:!0})})})}function ge(e){let{model:n}=e,r=v(e.label,Q(e.labels).steps),i=n.description??Z,a=t([i,n.title],ce),o=e.title!==!1;return x(s,{when:t(n.count,e=>e>0),children:()=>S(`section`,{class:[e.bare?D.bare:D.card,e.class??``].join(` `).trim(),"aria-label":r,children:[e.step?S(c,{children:[o?x(`div`,{class:D.bar,children:x(`span`,{class:D.title,children:t([n.title,a],(e,t)=>t?``:e??``)})}):null,x(`div`,{class:D.stepRow,"data-step-row":``,children:e.step()})]}):x(G,{model:n,label:r,labels:e.labels,title:o,repeated:a}),x(s,{when:i,children:t=>x(C,{class:D.description,contentClass:D.descriptionContent,children:x(s,{when:n.plainText??!1,fallback:()=>x(ue,{source:t,onLink:e=>n.openLink?.(e),host:n.markdown,...e.maxImageHeight?{maxImageHeight:e.maxImageHeight}:{}}),children:()=>x(`p`,{class:D.plain,children:t})})})}),e.footer?x(`div`,{class:D.stepFooter,"data-step-footer":``,children:e.footer()}):null]})})}function G(e){let{model:n}=e,r=Q(e.labels),i=v(e.label,r.steps),a=_(!1),o,l=()=>{a.set(!1),o?.focus()},u=t(n.count,e=>e>1);return S(c,{children:[S(`div`,{class:D.bar,role:`group`,"aria-label":i,children:[e.lead?x(J,{icon:e.icon??`list`}):null,e.title?x(`span`,{class:D.title,children:e.repeated?t([n.title,e.repeated],(e,t)=>t?``:e??``):n.title}):null,x(s,{when:u,children:()=>S(c,{children:[x(s,{when:t(n.count,e=>e>7),fallback:()=>x(_e,{model:n,label:i}),children:()=>x(`button`,{type:`button`,class:D.position,"aria-expanded":a,"aria-label":t([i,n.title],r.stepPosition),"data-tip":t([i,n.title],(e,t)=>t??r.noStep(e)),ref:e=>{o=e},onClick:()=>a.set(!a.value),children:t([n.index,n.count],(e,t)=>`${e<0?`–`:e+1} / ${t}`)})}),x(b,{variant:`ghost`,size:`sm`,icon:x(y,{name:`chevron-left`}),title:r.previous,onClick:()=>n.previous()}),x(q,{playing:n.playing,labels:r,onClick:()=>n.togglePlay()}),x(b,{variant:`ghost`,size:`sm`,icon:x(y,{name:`chevron-right`}),title:r.next,onClick:()=>n.next()}),e.actions?.()]})})]}),x(s,{when:a,children:()=>x(K,{model:n,label:i,labels:r,onClose:l})})]})}function _e(e){let{model:n}=e,r=new i(n.index),a=t(n.titles,e=>e.map((e,t)=>({title:e,index:t})));return x(`span`,{class:D.dots,role:`group`,"aria-label":e.label,children:x(o,{each:a,by:e=>e.index,children:e=>x(`button`,{type:`button`,class:D.dot,"data-tip":e.title,"aria-label":e.title,"aria-current":t(r.key(e.index),e=>e?`step`:void 0),onClick:()=>n.goTo(e.index)})})})}function K(e){let{model:n,labels:r}=e,a=_(``),c=t([n.titles,a],(e,t)=>{let n=t.trim().toLowerCase(),r=[];for(let t=0;t<e.length;t++)(!n||e[t].toLowerCase().includes(n)||String(t+1)===n)&&r.push({title:e[t],index:t});return r}),l=new i(n.index),u;return queueMicrotask(()=>u?.focus()),S(`div`,{class:D.list,onKeyDown:t=>{t.key!==`Escape`||t.defaultPrevented||(t.preventDefault(),t.stopPropagation(),e.onClose())},children:[x(s,{when:t(n.count,e=>e>=X),children:()=>x(`span`,{ref:e=>{u=e.querySelector(`input`)??void 0},children:x(ae,{search:!0,size:`sm`,"aria-label":r.filterSteps(e.label.value),placeholder:r.filter,value:a,onInput:e=>a.set(e)})})}),x(C,{class:D.listRows,contentClass:D.listRowsContent,children:x(`ul`,{class:D.listItems,"aria-label":e.label,children:x(o,{each:c,by:e=>e.index,children:r=>x(`li`,{children:S(`button`,{type:`button`,class:D.listRow,"aria-current":t(l.key(r.index),e=>e?`step`:void 0),ref:e=>{!u&&r.index===Math.max(0,n.index.value)&&(u=e)},onClick:()=>{n.goTo(r.index),e.onClose()},children:[x(`span`,{class:D.listIndex,children:String(r.index+1)}),x(`span`,{class:D.listTitle,children:r.title})]})})})})})]})}function ve(e){return x(b,{variant:`ghost`,size:`sm`,icon:x(s,{when:e.muted,fallback:()=>x(y,{name:`volume-2`}),children:()=>x(y,{name:`volume-x`})}),title:Q(e.labels).mute,pressed:e.muted,onClick:()=>e.onClick()})}function q(e){let{labels:n}=e;return x(b,{variant:`ghost`,size:`sm`,icon:x(s,{when:e.playing,fallback:()=>x(y,{name:`play`}),children:()=>x(y,{name:`pause`})}),title:t(e.playing,e=>e?n.pause:n.play),onClick:()=>e.onClick()})}function J(e){return x(`span`,{class:D.lead,"aria-hidden":`true`,children:x(y,{name:e.icon})})}function ye(e){let{sequence:n,clip:i}=e,a=Q(e.labels),o=v(e.label,a.bar),c=v(e.layout,`full`),l=i?[n.count,i.duration,i.reserve??new r(!1)]:[n.count],u=t(l,()=>de(n,i)),d=e.foldable&&i?be(e,n):void 0;return x(s,{when:u,children:()=>S(`section`,{class:e.class?`${D.playbackBar} ${e.class}`:D.playbackBar,"aria-label":o,"data-layout":c,"data-variant":e.variant??`floating`,children:[x(s,{when:t(n.count,e=>e>1),children:()=>x(Y,{...e,labels:a})}),e.frames?x(Se,{sequence:n,labels:a}):i?x(s,{when:t(l,()=>A(i)),children:()=>x(Ce,{clip:i,title:n.title,labels:a,layout:c,fold:d})}):null,e.actions?.()]})})}function be(e,i){let a=e.expanded,o=a instanceof r?a:!n(a)&&!d(a)?new r(!!a):void 0,s=o??v(a,!1),c=new r(s.value);u(s,e=>c.set(e));let f=t(i.count,e=>e>1);return{folds:f,open:t([f,c],(e,t)=>!e||t),expanded:c,toggle:()=>{let t=!c.value;c.set(t),o?.set(t),e.onExpand?.(t)},id:l(`msui-playback-clip`)}}function Y(e){let{sequence:n,labels:r}=e;return S(`div`,{class:D.barGroup,role:`group`,"aria-label":e.frames?r.frames:r.steps,children:[x(b,{variant:`ghost`,icon:x(y,{name:`chevron-left`}),title:e.frames?r.previousFrame:r.previous,onClick:()=>n.previous()}),x(b,{variant:`ghost`,icon:x(s,{when:n.playing,fallback:()=>x(y,{name:`play`}),children:()=>x(y,{name:`pause`})}),title:t(n.playing,e=>e?r.pause:r.play),onClick:()=>n.togglePlay()}),x(b,{variant:`ghost`,icon:x(y,{name:`chevron-right`}),title:e.frames?r.nextFrame:r.next,onClick:()=>n.next()}),e.frames?null:x(xe,{...e})]})}function xe(e){let{sequence:n,labels:i}=e,a=t([n.index,n.count],(e,t)=>i.barPosition(e+1,t)),o=t([n.title??Z,a],(e,t)=>e??t),l=x(`span`,{class:D.barSr,role:`status`,children:t([n.index,n.count,n.title??Z],(e,t,n)=>i.barPositionSaid(e+1,t,n))}),u=n.titles;if(!u)return S(`span`,{class:D.barPosition,tabIndex:0,role:`status`,"data-tip":o,children:[x(`span`,{"aria-hidden":`true`,children:a}),x(`span`,{class:D.barSr,children:t([n.index,n.count,n.title??Z],(e,t,n)=>i.barPositionSaid(e+1,t,n))})]});let d=_(!1),f=e.label,p=f===void 0?new r(i.steps):typeof f==`string`?new r(f):f,m=e=>{d.set(!1),e!==!1&&h.focus()},h=x(b,{variant:`ghost`,class:D.barPosition,"aria-expanded":d,"aria-label":t(o,e=>i.goToStep(e)),title:o,onClick:()=>d.set(!d.value),children:x(`span`,{"aria-hidden":`true`,children:a})});return h.setAttribute(`aria-haspopup`,`dialog`),h.dataset.positionList=``,S(c,{children:[h,l,x(s,{when:d,children:()=>x(se,{anchor:h,column:null,"aria-label":p.value,onClose:e=>m(e??!1),children:x(K,{model:{count:n.count,index:n.index,titles:u,goTo:e=>n.goTo(e)},label:p,labels:i,onClose:()=>m(!0)})})})]})}function Se(e){let{sequence:n,labels:r}=e,i=p(void 0,()=>!1);u(i,e=>{e!==void 0&&(n.playing.value&&n.togglePlay(),n.goTo(e))});let a=t([n.index,n.count],(e,t)=>r.countedValue(e+1,t)),o=t([n.index,n.count],(e,t)=>`${t>1?100*Math.max(0,e)/(t-1):0}%`);return x(`div`,{class:D.barGroup,"data-grow":``,children:x(`input`,{class:D.scrubber,type:`range`,min:`0`,max:t(n.count,e=>String(Math.max(0,e-1))),step:`1`,value:t(n.index,e=>String(Math.max(0,e))),style:{"--msui-progress":o},"aria-label":r.frame,"aria-valuetext":a,"data-tip":a,onInput:e=>i.offer(Number(e.currentTarget.value))})})}function Ce(e){let{clip:n,labels:i,fold:a}=e,o=t(n.duration,e=>!(e>0)),l=t([n.playing,n.time,n.duration,n.loop],()=>k(n)),d=t([n.time,n.duration],(e,t)=>`${t>0?100*Math.min(e,t)/t:0}%`),f=t(e.layout,e=>e===`full`),m=p(void 0,()=>!1);u(m,e=>{e!==void 0&&n.seek(e)});let h=a?.open??new r(!0),g=()=>S(c,{children:[n.setLoop?x(b,{variant:`ghost`,icon:x(y,{name:`repeat`}),title:i.loop,pressed:n.loop,disabled:o,onClick:()=>n.setLoop?.(!n.loop.value)}):x(s,{when:t([n.loop,f],(e,t)=>e&&t),children:()=>x(`span`,{class:D.barMark,"data-tip":i.looping,role:`img`,"aria-label":i.looping,children:x(y,{name:`repeat`})})}),x(`input`,{class:D.scrubber,type:`range`,min:`0`,max:t(n.duration,e=>String(Math.max(0,e))),step:t(n.step??new r(0),e=>e>0?String(e):`any`),value:t(n.time,String),style:{"--msui-progress":d},"aria-label":i.time,"aria-valuetext":t([n.time,n.duration,n.loop],(e,t,n)=>{let r=i.timedValue(L(e),L(t));return n?i.loopingValue(r):r}),"data-tip":t([e.layout,e.title??Z,n.time,n.duration,n.loop],(e,t,n,r,a)=>{if(e===`full`)return t;let o=i.timedPosition(L(n),L(r));return a?i.loopingValue(o):o}),disabled:o,onInput:e=>m.offer(Number(e.currentTarget.value))}),x(s,{when:f,children:()=>x(`span`,{class:D.barTime,children:t([n.time,n.duration],(e,t)=>i.timedPosition(L(e),L(t)))})}),x(b,{variant:`ghost`,icon:x(s,{when:t(l,e=>e===`pause`),fallback:()=>x(y,{name:`rotate-ccw`}),children:()=>x(y,{name:`pause`})}),title:t(l,e=>e===`pause`?i.pauseAnimation:e===`replay`?i.replay:i.playAnimation),disabled:o,onClick:()=>fe(n)})]});return S(`div`,{class:D.barGroup,role:`group`,"aria-label":i.animation,"aria-disabled":t(o,e=>e?`true`:void 0),"data-tip":t(o,e=>e?i.noAnimation:void 0),"data-grow":t(h,e=>e?``:void 0),children:[a?x(s,{when:a.folds,children:()=>x(`span`,{class:D.barFold,"data-playing":t([n.playing,a.expanded],(e,t)=>e&&!t?``:void 0),style:{"--msui-progress":d},children:x(b,{variant:`ghost`,icon:x(y,{name:`film`}),title:t(a.expanded,e=>e?i.hideAnimation:i.showAnimation),"aria-label":i.animationScrubber,"aria-expanded":a.expanded,"aria-controls":a.id,disabled:o,onClick:()=>a.toggle()})})}):null,x(s,{when:h,reveal:a?`side`:!1,children:()=>x(`span`,{class:D.barClip,id:a?.id,children:g()})})]})}var X,Z,Q;function $(){return($=e((()=>{a(),h(),g(),te(),ee(),E(),oe(),re(),ie(),O(),M(),F(),le(),W(),ne(),X=12,Z=new r(void 0),Q=e=>e?{...P,...e}:P})))()}export{D as C,M as S,pe as _,ye as a,F as b,he as c,V as d,U as f,R as g,I as h,q as i,$ as l,W as m,ve as n,me as o,H as p,Z as r,ge as s,J as t,Q as u,z as v,O as w,j as x,N as y};