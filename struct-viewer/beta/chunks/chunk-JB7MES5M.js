import{a as te}from"./chunk-PKE2BPG7.js";import{a as ee}from"./chunk-Y5R7BXNA.js";import{a as Z}from"./chunk-2OPB23GX.js";import{a as W}from"./chunk-ULCMDF2G.js";import{a as w}from"./chunk-UIOKEQEI.js";import{a as N,b as R}from"./chunk-GDGXUTAL.js";import{b as g}from"./chunk-5QQVQ5ZU.js";import{Z as Y,c as J,d as q,g as Q,ga as H,ja as i,ka as v,l as X,m as I,n as D,p as M,s as f,y as V}from"./chunk-FDD2WAGF.js";import{a as $}from"./chunk-YCELXOQU.js";import{b as B}from"./chunk-MSIBVCNX.js";import{i as k,l as u,s as _}from"./chunk-NL5DRFJJ.js";function ce(e){let t=Math.floor(Math.max(0,e)||0);if(t<60)return`${t} s`;let a=Math.floor(t/3600),n=Math.floor(t%3600/60),o=String(t%60).padStart(2,"0");return a?`${a}:${String(n).padStart(2,"0")}:${o}`:`${n}:${o}`}var L={deck:"Playback",steps:"Steps",stepPosition:(e,t)=>t?`${e}: ${t}`:e,noStep:e=>`No ${e.toLowerCase()}`,filter:"Filter",filterSteps:e=>`Filter ${e.toLowerCase()}`,previous:"Previous",next:"Next",play:"Play",pause:"Pause",timeline:"Timeline",frames:"Frames",durationless:"Playback",time:"Time",frame:"Frame",previousFrame:"Previous frame",nextFrame:"Next frame",timedPosition:(e,t)=>`${e} / ${t} s`,timedValue:(e,t)=>`${e} s of ${t} s`,countedValue:(e,t)=>`frame ${e} of ${t}`,elapsed:ce,stepCount:e=>`step ${e}`,status:e=>`${e} status`,running:e=>e?`running, ${e}`:"running",paused:e=>e?`paused at ${e}`:"paused",stepOnce:"One step",stepOncePlaying:"One step (pause first)",restart:"Restart",speed:"Speed",speedValue:e=>`${e}\xD7`,mute:"Mute",bar:"Playback",animation:"Animation",playAnimation:"Play the animation from here",pauseAnimation:"Pause the animation",replay:"Replay the animation",loop:"Loop",looping:"Loops",noAnimation:"No animation in this step",animationScrubber:"Animation scrubber",showAnimation:"Show the animation\u2019s scrubber",hideAnimation:"Hide the animation\u2019s scrubber",barPosition:(e,t)=>`${e<1?"\u2013":e} / ${t}`,goToStep:e=>`${e}: go to a step`,barPositionSaid:(e,t,a)=>e<1?`No step of ${t}`:`Step ${e} of ${t}${a?`: ${a}`:""}`,loopingValue:e=>`${e}, looping`};var T={button:"msui-markdown-button",markdown:"msui-markdown-markdown",media:"msui-markdown-media",muted:"msui-markdown-muted",table:"msui-markdown-table"};H("components/markdown/markdown.module.css",`@layer msui.components {
.msui-markdown-markdown {
  --md-text: var(--msui-text-sm);
  --md-leading: var(--msui-leading-sm);
  --md-heading: var(--msui-text-md);
  --md-heading-leading: var(--msui-leading-md);
  --md-code: var(--msui-text-xs);
  --md-gap: var(--msui-space-2);
  gap: var(--md-gap);
  min-width: 0;
  font-size: var(--md-text);
  line-height: var(--md-leading);
  display: grid;

  &[data-size="md"] {
    --md-text: var(--msui-text-md);
    --md-leading: var(--msui-leading-md);
    --md-heading: var(--msui-text-lg);
    --md-heading-leading: var(--msui-leading-lg);
    --md-code: var(--msui-text-sm);
    --md-gap: var(--msui-space-3);
  }

  & h3, & h4, & h5, & h6 {
    font-size: var(--md-text);
    line-height: var(--md-leading);
    font-weight: var(--msui-weight-strong);
    margin: 0;
  }

  & h3, & h4 {
    font-size: var(--md-heading);
    line-height: var(--md-heading-leading);
  }

  & p {
    margin: 0;
  }

  & ul, & ol {
    gap: var(--msui-space-1);
    margin: 0;
    padding-inline-start: var(--msui-indent);
    display: grid;
  }

  & ul {
    list-style: outside;
  }

  & ol {
    list-style: decimal;
  }

  & code {
    padding: 0 var(--msui-space-1);
    border-radius: var(--msui-radius-sm);
    background: var(--msui-control);
    font-family: var(--msui-font-mono);
    font-size: var(--md-code);
    line-height: 1;
  }

  & pre {
    padding: var(--msui-space-2);
    border-radius: var(--msui-radius-md);
    background: var(--msui-control);
    font-family: var(--msui-font-mono);
    font-size: var(--md-code);
    line-height: var(--msui-leading-sm);
    margin: 0;
    overflow-x: auto;

    & code {
      line-height: inherit;
      background: none;
      padding: 0;
    }
  }

  & hr {
    border: 0;
    border-top: 1px solid var(--msui-line);
    margin: 0 0 -1px;
  }

  & img {
    border-radius: var(--msui-radius-sm);
    max-width: 100%;
  }

  & img[data-bounded] {
    max-height: var(--md-image-max);
    cursor: zoom-in;

    &[aria-expanded="true"] {
      cursor: zoom-out;
      max-height: none;
    }

    &:focus-visible {
      outline: 2px solid var(--msui-focus);
    }
  }

  & a {
    color: var(--msui-accent);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }

    &:focus-visible {
      border-radius: var(--msui-radius-sm);
      outline: 2px solid var(--msui-focus);
    }
  }
}

.msui-markdown-muted {
  color: var(--msui-text-muted);
  cursor: default;

  &:focus-visible {
    border-radius: var(--msui-radius-sm);
    outline: 2px solid var(--msui-focus);
  }
}

.msui-markdown-markdown a.msui-markdown-button {
  padding: 0 var(--msui-space-2);
  border-radius: var(--msui-radius-md);
  background: var(--msui-control);
  color: var(--msui-text);
  white-space: nowrap;
  align-items: center;
  display: inline-flex;

  &:hover {
    background: var(--msui-control-hover);
    text-decoration: none;
  }

  &:active {
    background: var(--msui-control-active);
  }
}

.msui-markdown-media {
  display: grid;

  & audio {
    width: 100%;
    height: var(--msui-header);
  }
}

.msui-markdown-table {
  overflow-x: auto;

  & table {
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }

  & th, & td {
    padding: var(--msui-space-1) var(--msui-space-2);
    box-shadow: inset 0 -1px var(--msui-line);
    text-align: left;
  }

  & th:first-child, & td:first-child {
    padding-inline-start: 0;
  }

  & th:last-child, & td:last-child {
    padding-inline-end: 0;
  }

  & th {
    font-weight: var(--msui-weight-strong);
  }
}
}
`);function se(e){let t=document.createElement("div");t.className=T.markdown,t.dataset.size=e.size??"sm";let a={onLink:e.onLink,host:e.host,remoteImages:!!e.remoteImages,...e.maxImageHeight?{maxImageHeight:e.maxImageHeight}:{}},n=e.host?.media;if(n){let r=document.createElement("div");r.className=T.media,t.appendChild(r);let c=b=>{r.replaceChildren(...b?[b]:[]),r.hidden=!b};q()?X(n,c):c(n.value)}let o=e.source.split(`
`),s,l;for(let r=0;r<o.length;r++){let c=o[r].trimEnd(),b=/^(#{1,4})\s+(.*)$/.exec(c),y=/^\s*[-*]\s+(.*)$/.exec(c),d=/^\s*\d+\.\s+(.*)$/.exec(c);if(!c.trim())s=l=void 0;else if(/^\s*```/.test(c)){s=l=void 0;let p=[];for(r++;r<o.length&&!/^\s*```/.test(o[r]);r++)p.push(o[r]);let h=document.createElement("pre");h.appendChild(oe("code",p.join(`
`))),t.appendChild(h)}else if(pe(o,r))s=l=void 0,r=be(t,o,r,a)-1;else if(/^\s*([-*_])(\s*\1){2,}\s*$/.test(c))s=l=void 0,t.appendChild(document.createElement("hr"));else if(b){s=l=void 0;let p=document.createElement(`h${Math.min(6,b[1].length+2)}`);P(p,b[2],a),t.appendChild(p)}else if(y||d){l=void 0;let p=y?"UL":"OL";(!s||s.tagName!==p)&&(s=document.createElement(y?"ul":"ol"),t.appendChild(s));let h=document.createElement("li");P(h,(y??d)[1],a),s.appendChild(h)}else s=void 0,l?l.appendChild(document.createTextNode(" ")):(l=document.createElement("p"),t.appendChild(l)),P(l,c.trim(),a)}return t}var me=/^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/,ae=/(?<!\\)\|/;function pe(e,t){if(t+1>=e.length)return!1;let a=e[t],n=e[t+1];return ae.test(a)&&ae.test(n)&&me.test(n)&&A(a).length===A(n).length}function A(e){let t=e.trim();return t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&!t.endsWith("\\|")&&(t=t.slice(0,-1)),t.split(/(?<!\\)\|/).map(a=>a.trim().replace(/\\\|/g,"|"))}function be(e,t,a,n){let o=A(t[a+1]).map(d=>d.startsWith(":")&&d.endsWith(":")?"center":d.endsWith(":")?"right":""),s=document.createElement("table"),l=(d,p,h)=>{let x=document.createElement("tr"),z=A(p);for(let C=0;C<o.length;C++){let O=document.createElement(h);o[C]&&(O.style.textAlign=o[C]),P(O,z[C]??"",n),x.appendChild(O)}d.appendChild(x)},r=document.createElement("thead");l(r,t[a],"th"),s.appendChild(r);let c=document.createElement("tbody"),b=a+2;for(;b<t.length&&t[b].trim()&&t[b].includes("|");b++)l(c,t[b],"td");c.childNodes.length&&s.appendChild(c);let y=document.createElement("div");return y.className=T.table,y.appendChild(s),e.appendChild(y),b}var G=(()=>{let e="[^()\\s]";for(let t=0;t<4;t++)e=`(?:[^()\\s]|\\((?:${e})*\\))`;return`(${e}+)`})(),he=new RegExp(["\\*\\*([^*]+)\\*\\*","\\*([^*]+)\\*","`([^`]+)`",`!\\[([^\\]]*)\\]\\(${G}\\)`,`\\[\\[([^\\]]+)\\]\\]\\(${G}\\)`,`\\[([^\\]]+)\\]\\(${G}\\)`].join("|"),"g");function P(e,t,a){let n=0,o=new RegExp(he.source,"g");for(let s=o.exec(t);s;s=o.exec(t))s.index>n&&e.appendChild(document.createTextNode($(t.slice(n,s.index)))),s[1]!==void 0?e.appendChild(ie("strong",s[1],a)):s[2]!==void 0?e.appendChild(ie("em",s[2],a)):s[3]!==void 0?e.appendChild(oe("code",s[3])):s[5]!==void 0?e.appendChild(ge(s[5],$(s[4]),a)):s[7]!==void 0?e.appendChild(ne(s[7],s[6],a,!0)):e.appendChild(ne(s[9],s[8],a)),n=s.index+s[0].length;n<t.length&&e.appendChild(document.createTextNode($(t.slice(n))))}function ne(e,t,a,n=!1){let o=a.host?.link?.(e);if(o&&typeof o!="function")return ye(t,o,a);let s=document.createElement("a");if(n&&(s.className=T.button),P(s,t,a),o)return fe(s,o),s;let l=/^https?:/i.test(e);return s.href=e.startsWith("#")||l?e:"#",l?(s.target="_blank",s.rel="noopener noreferrer"):s.addEventListener("click",r=>{r.preventDefault(),a.onLink?.(e)}),s}function fe(e,t){e.href="#";let a=!1,n=!1,o=()=>{a||(a=!0,t("enter"))},s=()=>{a&&(a=!1,t("leave"))};e.addEventListener("pointerdown",l=>{n=l.pointerType==="touch"}),e.addEventListener("click",l=>{if(l.preventDefault(),n&&t.hoverOnly){n=!1,o();let r=e.ownerDocument,c=b=>{e.contains(b.target)||(r.removeEventListener("pointerdown",c,!0),s())};r.addEventListener("pointerdown",c,!0);return}n=!1,t("click")}),e.addEventListener("pointerenter",l=>{l.pointerType!=="touch"&&o()}),e.addEventListener("pointerleave",l=>{l.pointerType!=="touch"&&s()}),e.addEventListener("focus",o),e.addEventListener("blur",s),q()&&Q(s)}function ye(e,t,a){let n=document.createElement("span");return n.className=T.muted,n.dataset.linkState=t.state,n.dataset.tip=t.reason,n.tabIndex=0,n.setAttribute("aria-description",t.reason),P(n,e,a),n}function ge(e,t,a){let n=a.host?.image?.(e,t);if(n instanceof Node)return n;if(n===void 0&&!a.remoteImages&&!ke(e))return xe(e,t);let o=document.createElement("img");return o.alt=t,a.maxImageHeight&&ve(o,a.maxImageHeight),typeof n=="string"?o.src=n:n?(o.hidden=!0,n.then(s=>{s&&(o.src=s,o.hidden=!1)},()=>{})):o.src=e,o}function ve(e,t){e.style.setProperty("--md-image-max",`${t}px`),e.dataset.bounded="",e.tabIndex=0,e.setAttribute("role","button"),e.setAttribute("aria-expanded","false");let a=()=>{let n=e.getAttribute("aria-expanded")!=="true";e.setAttribute("aria-expanded",String(n))};e.addEventListener("click",a),e.addEventListener("keydown",n=>{n.key!=="Enter"&&n.key!==" "||(n.preventDefault(),a())})}function ke(e){if(/^data:image\//i.test(e))return!0;try{let t=new URL(e,document.baseURI);return/^(https?|blob):$/.test(t.protocol)&&t.origin===new URL(document.baseURI).origin}catch{return!1}}function xe(e,t){let a=t||e;if(!/^https?:/i.test(e))return document.createTextNode(a);let n=document.createElement("a");return n.href=e,n.target="_blank",n.rel="noopener noreferrer",n.textContent=a,n}function ie(e,t,a){let n=document.createElement(e);return P(n,t,a),n}function oe(e,t){let a=document.createElement(e);return a.textContent=t,a}var m={bar:"msui-playback-bar",barClip:"msui-playback-barClip",barFold:"msui-playback-barFold",barGroup:"msui-playback-barGroup",barMark:"msui-playback-barMark",barPosition:"msui-playback-barPosition",barSr:"msui-playback-barSr",barTime:"msui-playback-barTime",bare:"msui-playback-bare",card:"msui-playback-card",counter:"msui-playback-counter",deck:"msui-playback-deck",description:"msui-playback-description",descriptionContent:"msui-playback-descriptionContent",dot:"msui-playback-dot",dots:"msui-playback-dots",label:"msui-playback-label",lead:"msui-playback-lead",list:"msui-playback-list",listIndex:"msui-playback-listIndex",listItems:"msui-playback-listItems",listRow:"msui-playback-listRow",listRows:"msui-playback-listRows",listRowsContent:"msui-playback-listRowsContent",listTitle:"msui-playback-listTitle",plain:"msui-playback-plain",playbackBar:"msui-playback-playbackBar",position:"msui-playback-position",rowWrap:"msui-playback-rowWrap",scrubber:"msui-playback-scrubber",speed:"msui-playback-speed",status:"msui-playback-status",stepFooter:"msui-playback-stepFooter",stepRow:"msui-playback-stepRow",title:"msui-playback-title"};H("components/playback/playback.module.css",`@layer msui.components {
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
`);function j(e){if(e.playing.value)return"pause";let t=e.duration.value;return!e.loop.value&&t>0&&e.time.value>=t?"replay":"play"}function K(e){return!!e&&(e.duration.value>0||!!e.reserve?.value)}function re(e,t){return e.count.value>1||K(t)}function le(e){j(e)==="pause"?e.pause():e.play()}function U(e){return e.duration?"timed":e.count?"counted":"durationless"}function Je(e){let t=U(e);return t==="timed"?(e.duration?.value??0)>0:t==="counted"?(e.count?.value??0)>1:!0}function S(e){return(Math.max(0,e)||0).toFixed(1)}function Qe(e,t=L){let a=U(e);return a==="timed"?t.timedPosition(S(e.time?.value??0),S(e.duration.value)):a==="counted"?`${(e.index?.value??0)+1} / ${e.count.value}`:de(e,t," \xB7 ")}function Xe(e,t=L){let a=U(e);if(a==="timed")return t.timedValue(S(e.time?.value??0),S(e.duration.value));if(a==="counted")return t.countedValue((e.index?.value??0)+1,e.count.value);let n=de(e,t,", ");return e.playing.value?t.running(n):t.paused(n)}function de(e,t,a){let n=e.elapsed?t.elapsed(e.elapsed.value):"",o=e.steps?t.stepCount(e.steps.value):"";return n&&o?`${n}${a}${o}`:n||o}var Se=7,Ce=12,E=new k(void 0),F=e=>e?{...L,...e}:L;function pt(e){return i("section",{class:e.class?`${m.deck} ${e.class}`:m.deck,"aria-label":F(e.labels).deck,children:e.children})}function bt(e){let{model:t}=e,a=R(e.label,F(e.labels).steps),n=t.description??E,o=u([n,t.title],te),s=e.title!==!1;return i(f,{when:u(t.count,l=>l>0),children:()=>v("section",{class:[e.bare?m.bare:m.card,e.class??""].join(" ").trim(),"aria-label":a,children:[e.step?v(M,{children:[s?i("div",{class:m.bar,children:i("span",{class:m.title,children:u([t.title,o],(l,r)=>r?"":l??"")})}):null,i("div",{class:m.stepRow,"data-step-row":"",children:e.step()})]}):i(Pe,{model:t,label:a,labels:e.labels,title:s,repeated:o}),i(f,{when:n,children:l=>i(W,{class:m.description,contentClass:m.descriptionContent,children:i(f,{when:t.plainText??!1,fallback:()=>i(se,{source:l,onLink:r=>t.openLink?.(r),host:t.markdown,...e.maxImageHeight?{maxImageHeight:e.maxImageHeight}:{}}),children:()=>i("p",{class:m.plain,children:l})})})}),e.footer?i("div",{class:m.stepFooter,"data-step-footer":"",children:e.footer()}):null]})})}function Pe(e){let{model:t}=e,a=F(e.labels),n=R(e.label,a.steps),o=N(!1),s,l=()=>{o.set(!1),s?.focus()},r=u(t.count,c=>c>1);return v(M,{children:[v("div",{class:m.bar,role:"group","aria-label":n,children:[e.lead?i(Le,{icon:e.icon??"list"}):null,e.title?i("span",{class:m.title,children:e.repeated?u([t.title,e.repeated],(c,b)=>b?"":c??""):t.title}):null,i(f,{when:r,children:()=>v(M,{children:[i(f,{when:u(t.count,c=>c>Se),fallback:()=>i(Me,{model:t,label:n}),children:()=>i("button",{type:"button",class:m.position,"aria-expanded":o,"aria-label":u([n,t.title],a.stepPosition),"data-tip":u([n,t.title],(c,b)=>b??a.noStep(c)),ref:c=>{s=c},onClick:()=>o.set(!o.value),children:u([t.index,t.count],(c,b)=>`${c<0?"\u2013":c+1} / ${b}`)})}),i(w,{variant:"ghost",size:"sm",icon:i(g,{name:"chevron-left"}),title:a.previous,onClick:()=>t.previous()}),i(Re,{playing:t.playing,labels:a,onClick:()=>t.togglePlay()}),i(w,{variant:"ghost",size:"sm",icon:i(g,{name:"chevron-right"}),title:a.next,onClick:()=>t.next()}),e.actions?.()]})})]}),i(f,{when:o,children:()=>i(ue,{model:t,label:n,labels:a,onClose:l})})]})}function Me(e){let{model:t}=e,a=new B(t.index),n=u(t.titles,o=>o.map((s,l)=>({title:s,index:l})));return i("span",{class:m.dots,role:"group","aria-label":e.label,children:i(V,{each:n,by:o=>o.index,children:o=>i("button",{type:"button",class:m.dot,"data-tip":o.title,"aria-label":o.title,"aria-current":u(a.key(o.index),s=>s?"step":void 0),onClick:()=>t.goTo(o.index)})})})}function ue(e){let{model:t,labels:a}=e,n=N(""),o=u([t.titles,n],(r,c)=>{let b=c.trim().toLowerCase(),y=[];for(let d=0;d<r.length;d++)(!b||r[d].toLowerCase().includes(b)||String(d+1)===b)&&y.push({title:r[d],index:d});return y}),s=new B(t.index),l;return queueMicrotask(()=>l?.focus()),v("div",{class:m.list,onKeyDown:r=>{r.key!=="Escape"||r.defaultPrevented||(r.preventDefault(),r.stopPropagation(),e.onClose())},children:[i(f,{when:u(t.count,r=>r>=Ce),children:()=>i("span",{ref:r=>{l=r.querySelector("input")??void 0},children:i(Z,{search:!0,size:"sm","aria-label":a.filterSteps(e.label.value),placeholder:a.filter,value:n,onInput:r=>n.set(r)})})}),i(W,{class:m.listRows,contentClass:m.listRowsContent,children:i("ul",{class:m.listItems,"aria-label":e.label,children:i(V,{each:o,by:r=>r.index,children:r=>i("li",{children:v("button",{type:"button",class:m.listRow,"aria-current":u(s.key(r.index),c=>c?"step":void 0),ref:c=>{!l&&r.index===Math.max(0,t.index.value)&&(l=c)},onClick:()=>{t.goTo(r.index),e.onClose()},children:[i("span",{class:m.listIndex,children:String(r.index+1)}),i("span",{class:m.listTitle,children:r.title})]})})})})})]})}function Re(e){let{labels:t}=e;return i(w,{variant:"ghost",size:"sm",icon:i(f,{when:e.playing,fallback:()=>i(g,{name:"play"}),children:()=>i(g,{name:"pause"})}),title:u(e.playing,a=>a?t.pause:t.play),onClick:()=>e.onClick()})}function Le(e){return i("span",{class:m.lead,"aria-hidden":"true",children:i(g,{name:e.icon})})}function ht(e){let{sequence:t,clip:a}=e,n=F(e.labels),o=R(e.label,n.bar),s=R(e.layout,"full"),l=a?[t.count,a.duration,a.reserve??new k(!1)]:[t.count],r=u(l,()=>re(t,a)),c=e.foldable&&a?Te(e,t):void 0;return i(f,{when:r,children:()=>v("section",{class:e.class?`${m.playbackBar} ${e.class}`:m.playbackBar,"aria-label":o,"data-layout":s,"data-variant":e.variant??"floating",children:[i(f,{when:u(t.count,b=>b>1),children:()=>i(Ee,{...e,labels:n})}),e.frames?i(Ie,{sequence:t,labels:n}):a?i(f,{when:u(l,()=>K(a)),children:()=>i(Ne,{clip:a,title:t.title,labels:n,layout:s,fold:c})}):null,e.actions?.()]})})}function Te(e,t){let a=e.expanded,n=a instanceof k?a:!_(a)&&!J(a)?new k(!!a):void 0,o=n??R(a,!1),s=new k(o.value);I(o,r=>s.set(r));let l=u(t.count,r=>r>1);return{folds:l,open:u([l,s],(r,c)=>!r||c),expanded:s,toggle:()=>{let r=!s.value;s.set(r),n?.set(r),e.onExpand?.(r)},id:Y("msui-playback-clip")}}function Ee(e){let{sequence:t,labels:a}=e;return v("div",{class:m.barGroup,role:"group","aria-label":e.frames?a.frames:a.steps,children:[i(w,{variant:"ghost",icon:i(g,{name:"chevron-left"}),title:e.frames?a.previousFrame:a.previous,onClick:()=>t.previous()}),i(w,{variant:"ghost",icon:i(f,{when:t.playing,fallback:()=>i(g,{name:"play"}),children:()=>i(g,{name:"pause"})}),title:u(t.playing,n=>n?a.pause:a.play),onClick:()=>t.togglePlay()}),i(w,{variant:"ghost",icon:i(g,{name:"chevron-right"}),title:e.frames?a.nextFrame:a.next,onClick:()=>t.next()}),e.frames?null:i($e,{...e})]})}function $e(e){let{sequence:t,labels:a}=e,n=u([t.index,t.count],(p,h)=>a.barPosition(p+1,h)),o=u([t.title??E,n],(p,h)=>p??h),s=i("span",{class:m.barSr,role:"status",children:u([t.index,t.count,t.title??E],(p,h,x)=>a.barPositionSaid(p+1,h,x))}),l=t.titles;if(!l)return v("span",{class:m.barPosition,tabIndex:0,role:"status","data-tip":o,children:[i("span",{"aria-hidden":"true",children:n}),i("span",{class:m.barSr,children:u([t.index,t.count,t.title??E],(p,h,x)=>a.barPositionSaid(p+1,h,x))})]});let r=N(!1),c=e.label,b=c===void 0?new k(a.steps):typeof c=="string"?new k(c):c,y=p=>{r.set(!1),p!==!1&&d.focus()},d=i(w,{variant:"ghost",class:m.barPosition,"aria-expanded":r,"aria-label":u(o,p=>a.goToStep(p)),title:o,onClick:()=>r.set(!r.value),children:i("span",{"aria-hidden":"true",children:n})});return d.setAttribute("aria-haspopup","dialog"),d.dataset.positionList="",v(M,{children:[d,s,i(f,{when:r,children:()=>i(ee,{anchor:d,column:null,"aria-label":b.value,onClose:p=>y(p??!1),children:i(ue,{model:{count:t.count,index:t.index,titles:l,goTo:p=>t.goTo(p)},label:b,labels:a,onClose:()=>y(!0)})})})]})}function Ie(e){let{sequence:t,labels:a}=e,n=D(void 0,()=>!1);I(n,l=>{l!==void 0&&(t.playing.value&&t.togglePlay(),t.goTo(l))});let o=u([t.index,t.count],(l,r)=>a.countedValue(l+1,r)),s=u([t.index,t.count],(l,r)=>`${r>1?100*Math.max(0,l)/(r-1):0}%`);return i("div",{class:m.barGroup,"data-grow":"",children:i("input",{class:m.scrubber,type:"range",min:"0",max:u(t.count,l=>String(Math.max(0,l-1))),step:"1",value:u(t.index,l=>String(Math.max(0,l))),style:{"--msui-progress":s},"aria-label":a.frame,"aria-valuetext":o,"data-tip":o,onInput:l=>n.offer(Number(l.currentTarget.value))})})}function Ne(e){let{clip:t,labels:a,fold:n}=e,o=u(t.duration,d=>!(d>0)),s=u([t.playing,t.time,t.duration,t.loop],()=>j(t)),l=u([t.time,t.duration],(d,p)=>`${p>0?100*Math.min(d,p)/p:0}%`),r=u(e.layout,d=>d==="full"),c=D(void 0,()=>!1);I(c,d=>{d!==void 0&&t.seek(d)});let b=n?.open??new k(!0),y=()=>v(M,{children:[t.setLoop?i(w,{variant:"ghost",icon:i(g,{name:"repeat"}),title:a.loop,pressed:t.loop,disabled:o,onClick:()=>t.setLoop?.(!t.loop.value)}):i(f,{when:u([t.loop,r],(d,p)=>d&&p),children:()=>i("span",{class:m.barMark,"data-tip":a.looping,role:"img","aria-label":a.looping,children:i(g,{name:"repeat"})})}),i("input",{class:m.scrubber,type:"range",min:"0",max:u(t.duration,d=>String(Math.max(0,d))),step:u(t.step??new k(0),d=>d>0?String(d):"any"),value:u(t.time,String),style:{"--msui-progress":l},"aria-label":a.time,"aria-valuetext":u([t.time,t.duration,t.loop],(d,p,h)=>{let x=a.timedValue(S(d),S(p));return h?a.loopingValue(x):x}),"data-tip":u([e.layout,e.title??E,t.time,t.duration,t.loop],(d,p,h,x,z)=>{if(d==="full")return p;let C=a.timedPosition(S(h),S(x));return z?a.loopingValue(C):C}),disabled:o,onInput:d=>c.offer(Number(d.currentTarget.value))}),i(f,{when:r,children:()=>i("span",{class:m.barTime,children:u([t.time,t.duration],(d,p)=>a.timedPosition(S(d),S(p)))})}),i(w,{variant:"ghost",icon:i(f,{when:u(s,d=>d==="pause"),fallback:()=>i(g,{name:"rotate-ccw"}),children:()=>i(g,{name:"pause"})}),title:u(s,d=>d==="pause"?a.pauseAnimation:d==="replay"?a.replay:a.playAnimation),disabled:o,onClick:()=>le(t)})]});return v("div",{class:m.barGroup,role:"group","aria-label":a.animation,"aria-disabled":u(o,d=>d?"true":void 0),"data-tip":u(o,d=>d?a.noAnimation:void 0),"data-grow":u(b,d=>d?"":void 0),children:[n?i(f,{when:n.folds,children:()=>i("span",{class:m.barFold,"data-playing":u([t.playing,n.expanded],(d,p)=>d&&!p?"":void 0),style:{"--msui-progress":l},children:i(w,{variant:"ghost",icon:i(g,{name:"film"}),title:u(n.expanded,d=>d?a.hideAnimation:a.showAnimation),"aria-label":a.animationScrubber,"aria-expanded":n.expanded,"aria-controls":n.id,disabled:o,onClick:()=>n.toggle()})})}):null,i(f,{when:b,reveal:n?"side":!1,children:()=>i("span",{class:m.barClip,id:n?.id,children:y()})})]})}export{m as a,ce as b,U as c,Je as d,Qe as e,Xe as f,E as g,F as h,pt as i,bt as j,Re as k,Le as l,ht as m};
