import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{s as t}from"./registry-CwTs2_wf.js";import{o as n}from"./writes-DYas6y14.js";import{n as r,r as i}from"./state-C4ROSwJx.js";import{n as a,t as o}from"./icon-BU2fdh5s.js";import{n as s,r as c,t as l}from"./jsx-runtime-DeFC4CPr.js";import{r as u,t as d}from"./virtual-list-bmbM5Lxj.js";import{n as f,t as p}from"./recycled-list-DNRooL2Z.js";import{c as m,l as h,n as g,s as _}from"./support-CYVrEnc0.js";var v,y,b,x,S,C;function w(){return(w=e((()=>{_(),t(),r(),a(),f(),u(),l(),v={title:`Components/Virtual list`},y=i(Array.from({length:1e4},(e,t)=>({id:t,label:`Residue ${t+1}`}))),b=`display: flex; width: 280px; height: 360px;`,x={render:()=>h(()=>c(`div`,{style:m,children:[s(`div`,{class:`msui-surface`,style:b,children:s(d,{items:y.asReadonly,itemKey:e=>e.id,edge:!0,"aria-label":`Residues`,children:e=>c(`div`,{class:`msui-row`,children:[s(`span`,{class:`msui-slot`,children:s(o,{name:`circle`})}),s(`span`,{children:e.label}),s(`span`,{class:`msui-num`,style:`color: var(--msui-text-muted)`,children:String(e.id%97)})]})})}),s(g,{children:`Scroll fast: the skeleton's bars sit where the rows' text does.`})]}))},S={render:()=>h(()=>s(`div`,{style:m,children:s(`div`,{class:`msui-surface`,style:b,children:s(p,{items:y.asReadonly,itemKey:e=>e.id,edge:!0,"aria-label":`Residues`,slot:()=>{let e=document.createTextNode(``),t=document.createTextNode(``);return{el:c(`div`,{class:`msui-row`,children:[s(`span`,{class:`msui-slot`,children:s(o,{name:`circle`})}),s(`span`,{children:e}),s(`span`,{class:`msui-num`,style:`color: var(--msui-text-muted)`,children:t})]}),show(r){r&&(n(e,r.label),n(t,String(r.id%97)))}}}})})}))},C=[`Keyed`,`Recycled`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={page}>
        <div class="msui-surface" style={box}>
          <VirtualList items={items.asReadonly} itemKey={r => r.id} edge aria-label="Residues">
            {r => <div class="msui-row">
                <span class="msui-slot">
                  <Icon name="circle" />
                </span>
                <span>{r.label}</span>
                <span class="msui-num" style="color: var(--msui-text-muted)">
                  {String(r.id % 97)}
                </span>
              </div>}
          </VirtualList>
        </div>
        <Note>Scroll fast: the skeleton's bars sit where the rows' text does.</Note>
      </div>)
}`,...x.parameters?.docs?.source},description:{story:"10,000 keyed rows (`VirtualList`): only what shows (and a margin) is in the DOM.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => story(() => <div style={page}>
        <div class="msui-surface" style={box}>
          <RecycledList items={items.asReadonly} itemKey={r => r.id} edge aria-label="Residues" slot={() => {
        const text = document.createTextNode('');
        const count = document.createTextNode('');
        const el = <div class="msui-row">
                  <span class="msui-slot">
                    <Icon name="circle" />
                  </span>
                  <span>{text}</span>
                  <span class="msui-num" style="color: var(--msui-text-muted)">
                    {count}
                  </span>
                </div> as HTMLElement;
        return {
          el,
          show(item: Item | undefined) {
            if (!item) return;
            setText(text, item.label);
            setText(count, String(item.id % 97));
          }
        };
      }} />
        </div>
      </div>)
}`,...S.parameters?.docs?.source},description:{story:"The same with recycled rows (`RecycledList`): a pool of slots re-pointed as the window moves.",...S.parameters?.docs?.description}}}})))()}w();export{x as Keyed,S as Recycled,C as __namedExportsOrder,v as default};