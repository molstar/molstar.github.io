import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t}from"./model-BxDlfbum.js";import{t as n}from"./reactive-CC9dIcdU.js";import{H as r,n as i,r as a,s as o}from"./registry-CwTs2_wf.js";import{n as s,t as c}from"./state-C4ROSwJx.js";import{n as l,r as u,t as d}from"./jsx-runtime-DeFC4CPr.js";var f;function p(){return(p=e((()=>{a(),f={icon:`msui-skeleton-icon`,in:`msui-skeleton-in`,label:`msui-skeleton-label`,layer:`msui-skeleton-layer`,line:`msui-skeleton-line`,loading:`msui-skeleton-loading`,pulse:`msui-skeleton-pulse`,round:`msui-skeleton-round`,shape:`msui-skeleton-shape`,swap:`msui-skeleton-swap`,text:`msui-skeleton-text`},i(`components/skeleton/skeleton.module.css`,`@layer msui.components {
.msui-skeleton-loading {
  min-width: 0;
  animation: msui-skeleton-in var(--msui-motion-base) var(--msui-ease) var(--msui-skeleton-delay, .3s) backwards;
  display: grid;
}

@keyframes msui-skeleton-in {
  from {
    opacity: 0;
  }
}

.msui-skeleton-label {
  clip-path: inset(50%);
  white-space: nowrap;
  width: 1px;
  height: 1px;
  position: absolute;
  overflow: hidden;
}

.msui-skeleton-swap {
  min-width: 0;
  display: grid;

  & > * {
    grid-area: 1 / 1;
    min-width: 0;
  }
}

.msui-skeleton-layer {
  min-width: 0;
  display: grid;
}

.msui-skeleton-shape {
  border-radius: var(--msui-radius-sm);
  background: color-mix(in oklab, currentColor, transparent 90%);
  min-width: 0;
  animation: msui-skeleton-pulse 1.6s var(--msui-ease-in-out) var(--msui-skeleton-delay, .3s) infinite;
  display: block;
}

@keyframes msui-skeleton-pulse {
  50% {
    opacity: .5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .msui-skeleton-shape {
    animation: none;
  }
}

.msui-skeleton-line {
  height: var(--msui-leading-sm);
  align-items: center;
  display: flex;

  & > .msui-skeleton-shape {
    height: var(--msui-space-2);
  }

  &[data-size="xs"] {
    height: var(--msui-leading-xs);
  }

  &[data-size="md"] {
    height: var(--msui-leading-md);

    & > .msui-skeleton-shape {
      height: var(--msui-space-3);
    }
  }
}

.msui-skeleton-icon {
  width: var(--msui-icon);
  height: var(--msui-icon);
  border-radius: var(--msui-radius-sm);
}

.msui-skeleton-text {
  height: var(--msui-space-2);
}

.msui-skeleton-round {
  border-radius: 50%;
}
}
`)})))()}function m(e){return u(`div`,{class:e.class?`${f.loading} ${e.class}`:f.loading,role:`status`,children:[l(`span`,{class:f.label,children:e.label??`Loading`}),e.children]})}function h(e){let n=c(e.when,void 0);return u(`div`,{class:e.class?`${f.swap} ${e.class}`:f.swap,"aria-busy":t(n,e=>e?void 0:`true`),children:[l(r,{when:t(n,e=>!e),reveal:`fade`,children:()=>l(m,{label:e.label,children:e.placeholder()})}),l(r,{when:n,reveal:`fade`,children:t=>l(`div`,{class:f.layer,children:e.children(t)})})]})}function g(e){let t=e.round?`50%`:`var(--msui-radius-${e.radius??`md`})`;return l(`span`,{class:f.shape,"aria-hidden":`true`,style:{width:e.width??`100%`,height:e.height??`var(--msui-row)`,borderRadius:t}})}function _(e){let t=Math.max(1,e.lines??1),n=[];for(let r=0;r<t;r++){let i=t>1&&r===t-1?`40%`:e.width??(t>1?`100%`:y[0]);n.push(l(`span`,{class:f.line,"data-size":e.size??`sm`,"aria-hidden":`true`,children:l(`span`,{class:f.shape,style:{width:i}})}))}return n}function v(e){let t=Math.max(1,e.count??3),n=e.icon??!0,r=[];for(let i=0;i<t;i++)r.push(u(`div`,{class:n?`msui-row`:`msui-row msui-row-plain`,"aria-hidden":`true`,children:[n?l(`span`,{class:`msui-slot`,children:l(`span`,{class:`${f.shape} ${f.icon}${e.round?` ${f.round}`:``}`})}):null,l(`span`,{class:`${f.shape} ${f.text}`,style:{width:y[i%y.length]}}),l(`span`,{})]}));return r}var y;function b(){return(b=e((()=>{n(),o(),s(),p(),d(),y=[`72%`,`56%`,`84%`,`64%`,`48%`,`76%`]})))()}export{_ as a,v as i,m as n,b as o,g as r,h as t};