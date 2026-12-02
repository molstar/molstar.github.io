import{b as z}from"./chunk-GDGXUTAL.js";import{b as q}from"./chunk-5QQVQ5ZU.js";import{Z as H,a as k,b as S,ba as v,c as C,g as E,ga as P,ja as t,k as M,ka as p,m as T,p as $,s as R,t as L}from"./chunk-FDD2WAGF.js";import{i as l,s as y}from"./chunk-NL5DRFJJ.js";var i={body:"msui-expandable-body",chevron:"msui-expandable-chevron",expandable:"msui-expandable-expandable",head:"msui-expandable-head",header:"msui-expandable-header",list:"msui-expandable-list",title:"msui-expandable-title",trailing:"msui-expandable-trailing"};P("components/expandable/expandable.module.css",`@layer msui.components {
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
`);function O(e){let f=e.open instanceof l?e.open:!y(e.open)&&!C(e.open)?new l(!!e.open):void 0,d=f??z(e.open,!1),s=new l(d.value),n=new l(d.value),b=new l(!!e.eager||d.value),m=!1,u=H("msui-expandable"),c,h,r,g=()=>{r?.cancel(),r=void 0};E(g);let x=a=>{let I=m;if(m=!1,a===s.value)return;if(g(),s.set(a),a){b.set(!0),n.set(!0),I&&S(c,"grow");return}let o=n.value?k.close?.(c,"grow"):void 0;if(!o){n.set(!1);return}r=o,o.finished.then(()=>{r===o&&(r=void 0,n.set(!1),o.cancel())},()=>{})};T(d,x);let A=()=>{let a=!s.value;m=!0,f?f.set(a):x(a),m=!1,e.onToggle?.(a)},w=p("section",{class:e.class?`${i.expandable} ${e.class}`:i.expandable,"data-variant":e.variant??"well","data-title-fixed":e.fixedTitle?"":void 0,children:[t("div",{class:i.head,role:"heading","aria-level":String(e.level??3),children:p("button",{type:"button",id:`${u}-header`,class:i.header,"aria-controls":`${u}-body`,ref:a=>h=a,onClick:A,children:[t("span",{class:i.title,"data-tip-overflow":"",children:e.title}),e.trailing!=null?t("span",{class:i.trailing,"data-tip-overflow":"",children:e.trailing}):null,t(q,{name:"chevron-down",class:i.chevron})]})}),t("div",{class:i.body,id:`${u}-body`,role:"region","aria-labelledby":`${u}-header`,"data-footer":e.footer?"":void 0,ref:a=>c=a,children:t(R,{when:b,children:()=>L(n.asReadonly,()=>e.footer?p($,{children:[e.children(),e.footer()]}):e.children())})})]});return M([s,n],()=>{v(h,"aria-expanded",String(s.value)),v(w,"data-open",n.value),v(c,"hidden",!n.value)}),w}function Q(e){return t("div",{class:e.class?`${i.list} ${e.class}`:i.list,children:e.children})}export{O as a,Q as b};
