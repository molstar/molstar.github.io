import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,s as n}from"./model-BxDlfbum.js";import{t as r}from"./reactive-CC9dIcdU.js";import{H as i,J as a,S as o,W as s,et as c,ft as l,ht as u,it as d,lt as f,n as p,pt as m,r as h,s as g}from"./registry-CwTs2_wf.js";import{n as _}from"./writes-DYas6y14.js";import{n as v,t as y}from"./state-C4ROSwJx.js";import{n as b,t as x}from"./icon-BU2fdh5s.js";import{n as S,r as C,t as w}from"./jsx-runtime-DeFC4CPr.js";var T;function E(){return(E=e((()=>{h(),T={body:`msui-expandable-body`,chevron:`msui-expandable-chevron`,expandable:`msui-expandable-expandable`,head:`msui-expandable-head`,header:`msui-expandable-header`,list:`msui-expandable-list`,title:`msui-expandable-title`,trailing:`msui-expandable-trailing`},p(`components/expandable/expandable.module.css`,`@layer msui.components {
.msui-expandable-list {
  gap: var(--msui-space-1);
  min-width: 0;
  display: grid;
}

.msui-expandable-expandable {
  border-radius: var(--msui-radius-md);
  min-width: 0;
  display: grid;

  &[data-variant="well"][data-open] {
    background: var(--msui-surface-sunken);
  }
}

.msui-expandable-head {
  display: contents;
}

.msui-expandable-header {
  --msui-icon-size: var(--msui-icon-sm);
  align-items: center;
  gap: var(--msui-space-2);
  width: 100%;
  min-width: 0;
  height: var(--msui-header);
  padding-inline: var(--msui-inner) calc(var(--msui-inner) + var(--msui-space-1));
  border-radius: var(--msui-radius-md);
  color: var(--msui-text);
  font-size: var(--msui-text-sm);
  font-weight: var(--msui-weight-strong);
  line-height: var(--msui-leading-sm);
  text-align: start;
  transition: background-color var(--msui-motion-fast) var(--msui-ease);
  display: flex;

  &:hover {
    background: var(--msui-control-hover);
  }

  [data-open] > .msui-expandable-head > & {
    border-end-end-radius: 0;
    border-end-start-radius: 0;
  }
}

.msui-expandable-title {
  white-space: nowrap;
  min-width: 0;
  mask-image: linear-gradient(to right, #000 calc(100% - var(--msui-fade)), transparent);
  flex: auto;
  animation-name: msui-fade-overflow;
  animation-fill-mode: both;
  animation-timeline: scroll(self inline);
  overflow: hidden;
}

.msui-expandable-expandable[data-dragging] {
  outline: 1px dashed var(--msui-line-strong);
  outline-offset: -1px;
}

[data-title-fixed] .msui-expandable-title {
  text-overflow: ellipsis;
  flex: 0 auto;
  animation: none;
  mask-image: none;
}

[data-title-fixed] .msui-expandable-trailing {
  text-align: end;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1 1 0;
  margin-inline-start: var(--msui-space-2);
  overflow: hidden;
}

.msui-expandable-trailing {
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  color: var(--msui-text-muted);
  font-size: var(--msui-text-sm);
  font-weight: var(--msui-weight-regular);
  line-height: var(--msui-leading-sm);
  flex: 0 1000 auto;
  overflow: hidden;
}

.msui-expandable-chevron {
  color: var(--msui-text-subtle);
  transition: transform var(--msui-motion-fast) var(--msui-ease);
  flex: none;
  margin-inline-start: auto;

  [aria-expanded="false"] > & {
    transform: rotate(-90deg);
  }

  [dir="rtl"] [aria-expanded="false"] > & {
    transform: rotate(90deg);
  }
}

.msui-expandable-body {
  min-width: 0;
  padding-block: var(--msui-space-1) var(--msui-space-2);

  &[hidden] {
    display: none;
  }

  & > [data-strip] {
    padding-inline: var(--msui-inner);
  }

  & > :is(input, textarea) {
    margin-inline: var(--msui-inner);
  }

  &[data-footer] {
    padding-block-end: var(--msui-space-1);

    & > :last-child {
      margin-block-start: var(--msui-space-2);
    }
  }
}

.msui-expandable-expandable[data-variant="flat"] {
  & .msui-expandable-header {
    height: var(--msui-row);
    font-size: var(--msui-text-sm);
    line-height: var(--msui-leading-sm);

    &:hover {
      color: var(--msui-accent);
      background: none;
    }
  }

  & .msui-expandable-body {
    padding-block: 0 var(--msui-space-2);
  }
}

.msui-expandable-expandable[data-variant="concise"] {
  & .msui-expandable-header {
    gap: var(--msui-space-1);
    height: var(--msui-row);
    color: var(--msui-text-muted);
    font-weight: var(--msui-weight-regular);

    &:hover {
      color: var(--msui-text);
      background: none;
    }
  }

  & .msui-expandable-title {
    flex: 0 auto;
  }

  & .msui-expandable-chevron {
    order: 1;
    margin-inline-start: 0;
  }

  & .msui-expandable-trailing {
    color: var(--msui-text-subtle);
    order: 2;
  }

  & .msui-expandable-body {
    padding-block: 0 var(--msui-space-1);
    padding-inline-start: var(--msui-form-indent);

    & > :where(.msui-params-params-form-form, .msui-params-params-form-group), & > :where(div:not([class])) > .msui-params-params-form-form {
      --msui-params-level: 1;
      --msui-params-label-cap: max(min(var(--msui-label), 40cqi), calc(3 * var(--msui-form-indent)));
      margin-inline-start: calc(-1 * var(--msui-form-indent));
    }

    & > :where(.msui-params-params-form-group) > * {
      --msui-params-level: 1;
    }
  }
}
}
`)})))()}function D(e){let r=e.open instanceof n?e.open:!t(e.open)&&!l(e.open)?new n(!!e.open):void 0,p=r??y(e.open,!1),h=new n(p.value),g=new n(p.value),v=new n(!!e.eager||p.value),b=!1,w=o(`msui-expandable`),E,D,O,k=()=>{O?.cancel(),O=void 0};f(k);let A=e=>{let t=b;if(b=!1,e===h.value)return;if(k(),h.set(e),e){v.set(!0),g.set(!0),t&&u(E,`grow`);return}let n=g.value?m.close?.(E,`grow`):void 0;n?(O=n,n.finished.then(()=>{O===n&&(O=void 0,g.set(!1),n.cancel())},()=>{})):g.set(!1)};c(p,A);let j=C(`section`,{class:e.class?`${T.expandable} ${e.class}`:T.expandable,"data-variant":e.variant??`well`,"data-title-fixed":e.fixedTitle?``:void 0,children:[S(`div`,{class:T.head,role:`heading`,"aria-level":String(e.level??3),children:C(`button`,{type:`button`,id:`${w}-header`,class:T.header,"aria-controls":`${w}-body`,ref:e=>D=e,onClick:()=>{let t=!h.value;b=!0,r?r.set(t):A(t),b=!1,e.onToggle?.(t)},children:[S(`span`,{class:T.title,"data-tip-overflow":``,children:e.title}),e.trailing==null?null:S(`span`,{class:T.trailing,"data-tip-overflow":``,children:e.trailing}),S(x,{name:`chevron-down`,class:T.chevron})]})}),S(`div`,{class:T.body,id:`${w}-body`,role:`region`,"aria-labelledby":`${w}-header`,"data-footer":e.footer?``:void 0,ref:e=>E=e,children:S(i,{when:v,children:()=>s(g.asReadonly,()=>e.footer?C(a,{children:[e.children(),e.footer()]}):e.children())})})]});return d([h,g],()=>{_(D,`aria-expanded`,String(h.value)),_(j,`data-open`,g.value),_(E,`hidden`,!g.value)}),j}function O(e){return S(`div`,{class:e.class?`${T.list} ${e.class}`:T.list,children:e.children})}function k(){return(k=e((()=>{r(),g(),v(),b(),E(),w()})))()}export{O as n,k as r,D as t};