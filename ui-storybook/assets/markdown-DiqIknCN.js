import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./html-entities-Ku5ADsUN.js";import{$ as r,lt as i,n as a,ot as o,r as s,s as c}from"./registry-CwTs2_wf.js";var l;function u(){return(u=e((()=>{s(),l={button:`msui-markdown-button`,markdown:`msui-markdown-markdown`,media:`msui-markdown-media`,muted:`msui-markdown-muted`,table:`msui-markdown-table`},a(`components/markdown/markdown.module.css`,`@layer msui.components {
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
`)})))()}function d(e){let t=document.createElement(`div`);t.className=l.markdown,t.dataset.size=e.size??`sm`;let n={onLink:e.onLink,host:e.host,remoteImages:!!e.remoteImages,...e.maxImageHeight?{maxImageHeight:e.maxImageHeight}:{}},i=e.host?.media;if(i){let e=document.createElement(`div`);e.className=l.media,t.appendChild(e);let n=t=>{e.replaceChildren(...t?[t]:[]),e.hidden=!t};o()?r(i,n):n(i.value)}let a=e.source.split(`
`),s,c;for(let e=0;e<a.length;e++){let r=a[e].trimEnd(),i=/^(#{1,4})\s+(.*)$/.exec(r),o=/^\s*[-*]\s+(.*)$/.exec(r),l=/^\s*\d+\.\s+(.*)$/.exec(r);if(!r.trim())s=c=void 0;else if(/^\s*```/.test(r)){s=c=void 0;let n=[];for(e++;e<a.length&&!/^\s*```/.test(a[e]);e++)n.push(a[e]);let r=document.createElement(`pre`);r.appendChild(w(`code`,n.join(`
`))),t.appendChild(r)}else if(f(a,e))s=c=void 0,e=m(t,a,e,n)-1;else if(/^\s*([-*_])(\s*\1){2,}\s*$/.test(r))s=c=void 0,t.appendChild(document.createElement(`hr`));else if(i){s=c=void 0;let e=document.createElement(`h${Math.min(6,i[1].length+2)}`);h(e,i[2],n),t.appendChild(e)}else if(o||l){c=void 0;let e=o?`UL`:`OL`;s&&s.tagName===e||(s=document.createElement(o?`ul`:`ol`),t.appendChild(s));let r=document.createElement(`li`);h(r,(o??l)[1],n),s.appendChild(r)}else s=void 0,c?c.appendChild(document.createTextNode(` `)):(c=document.createElement(`p`),t.appendChild(c)),h(c,r.trim(),n)}return t}function f(e,t){if(t+1>=e.length)return!1;let n=e[t],r=e[t+1];return E.test(n)&&E.test(r)&&T.test(r)&&p(n).length===p(r).length}function p(e){let t=e.trim();return t.startsWith(`|`)&&(t=t.slice(1)),t.endsWith(`|`)&&!t.endsWith(`\\|`)&&(t=t.slice(0,-1)),t.split(/(?<!\\)\|/).map(e=>e.trim().replace(/\\\|/g,`|`))}function m(e,t,n,r){let i=p(t[n+1]).map(e=>e.startsWith(`:`)&&e.endsWith(`:`)?`center`:e.endsWith(`:`)?`right`:``),a=document.createElement(`table`),o=(e,t,n)=>{let a=document.createElement(`tr`),o=p(t);for(let e=0;e<i.length;e++){let t=document.createElement(n);i[e]&&(t.style.textAlign=i[e]),h(t,o[e]??``,r),a.appendChild(t)}e.appendChild(a)},s=document.createElement(`thead`);o(s,t[n],`th`),a.appendChild(s);let c=document.createElement(`tbody`),u=n+2;for(;u<t.length&&t[u].trim()&&t[u].includes(`|`);u++)o(c,t[u],`td`);c.childNodes.length&&a.appendChild(c);let d=document.createElement(`div`);return d.className=l.table,d.appendChild(a),e.appendChild(d),u}function h(e,t,r){let i=0,a=new RegExp(O.source,`g`);for(let o=a.exec(t);o;o=a.exec(t))o.index>i&&e.appendChild(document.createTextNode(n(t.slice(i,o.index)))),o[1]===void 0?o[2]===void 0?o[3]===void 0?o[5]===void 0?o[7]===void 0?e.appendChild(g(o[9],o[8],r)):e.appendChild(g(o[7],o[6],r,!0)):e.appendChild(y(o[5],n(o[4]),r)):e.appendChild(w(`code`,o[3])):e.appendChild(C(`em`,o[2],r)):e.appendChild(C(`strong`,o[1],r)),i=o.index+o[0].length;i<t.length&&e.appendChild(document.createTextNode(n(t.slice(i))))}function g(e,t,n,r=!1){let i=n.host?.link?.(e);if(i&&typeof i!=`function`)return v(t,i,n);let a=document.createElement(`a`);if(r&&(a.className=l.button),h(a,t,n),i)return _(a,i),a;let o=/^https?:/i.test(e);return a.href=e.startsWith(`#`)||o?e:`#`,o?(a.target=`_blank`,a.rel=`noopener noreferrer`):a.addEventListener(`click`,t=>{t.preventDefault(),n.onLink?.(e)}),a}function _(e,t){e.href=`#`;let n=!1,r=!1,a=()=>{n||(n=!0,t(`enter`))},s=()=>{n&&(n=!1,t(`leave`))};e.addEventListener(`pointerdown`,e=>{r=e.pointerType===`touch`}),e.addEventListener(`click`,n=>{if(n.preventDefault(),r&&t.hoverOnly){r=!1,a();let t=e.ownerDocument,n=r=>{e.contains(r.target)||(t.removeEventListener(`pointerdown`,n,!0),s())};t.addEventListener(`pointerdown`,n,!0)}else r=!1,t(`click`)}),e.addEventListener(`pointerenter`,e=>{e.pointerType!==`touch`&&a()}),e.addEventListener(`pointerleave`,e=>{e.pointerType!==`touch`&&s()}),e.addEventListener(`focus`,a),e.addEventListener(`blur`,s),o()&&i(s)}function v(e,t,n){let r=document.createElement(`span`);return r.className=l.muted,r.dataset.linkState=t.state,r.dataset.tip=t.reason,r.tabIndex=0,r.setAttribute(`aria-description`,t.reason),h(r,e,n),r}function y(e,t,n){let r=n.host?.image?.(e,t);if(r instanceof Node)return r;if(r===void 0&&!n.remoteImages&&!x(e))return S(e,t);let i=document.createElement(`img`);return i.alt=t,n.maxImageHeight&&b(i,n.maxImageHeight),typeof r==`string`?i.src=r:r?(i.hidden=!0,r.then(e=>{e&&(i.src=e,i.hidden=!1)},()=>{})):i.src=e,i}function b(e,t){e.style.setProperty(`--md-image-max`,`${t}px`),e.dataset.bounded=``,e.tabIndex=0,e.setAttribute(`role`,`button`),e.setAttribute(`aria-expanded`,`false`);let n=()=>{let t=e.getAttribute(`aria-expanded`)!==`true`;e.setAttribute(`aria-expanded`,String(t))};e.addEventListener(`click`,n),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),n())})}function x(e){if(/^data:image\//i.test(e))return!0;try{let t=new URL(e,document.baseURI);return/^(https?|blob):$/.test(t.protocol)&&t.origin===new URL(document.baseURI).origin}catch{return!1}}function S(e,t){let n=t||e;if(!/^https?:/i.test(e))return document.createTextNode(n);let r=document.createElement(`a`);return r.href=e,r.target=`_blank`,r.rel=`noopener noreferrer`,r.textContent=n,r}function C(e,t,n){let r=document.createElement(e);return h(r,t,n),r}function w(e,t){let n=document.createElement(e);return n.textContent=t,n}var T,E,D,O;function k(){return(k=e((()=>{t(),c(),u(),T=/^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/,E=/(?<!\\)\|/,D=(()=>{let e=`[^()\\s]`;for(let t=0;t<4;t++)e=`(?:[^()\\s]|\\((?:${e})*\\))`;return`(${e}+)`})(),O=new RegExp([`\\*\\*([^*]+)\\*\\*`,`\\*([^*]+)\\*`,"`([^`]+)`",`!\\[([^\\]]*)\\]\\(${D}\\)`,`\\[\\[([^\\]]+)\\]\\]\\(${D}\\)`,`\\[([^\\]]+)\\]\\(${D}\\)`].join(`|`),`g`)})))()}export{k as n,d as t};