import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./param-definition-BKZBiBLv.js";import{l as r,s as i}from"./model-BxDlfbum.js";import{t as a}from"./reactive-CC9dIcdU.js";import{n as o,t as ee}from"./params-form-Okq4NrQz.js";import{B as te,J as s,c,lt as ne,s as re}from"./registry-CwTs2_wf.js";import{n as ie,t as l}from"./icon-BU2fdh5s.js";import{i as ae,n as u}from"./button-DQVqugRL.js";import{n as d,r as f,t as oe}from"./jsx-runtime-DeFC4CPr.js";import{i as se,r as ce}from"./params-form-Cq6WLdXL.js";import{n as le,t as p}from"./text-input-Bi_7FU7a.js";import{a as m,c as ue,d as h,f as g,l as _,m as de,o as fe,p as pe,s as v}from"./view-frame-i1yurYjp.js";import{n as me,t as y}from"./action-footer-ZQh6Mths.js";import{n as he,t as ge}from"./tooltip-BbqNqSrv.js";import{n as b,r as _e,t as x}from"./expandable-Bgh7zUFO.js";import{n as ve,t as ye}from"./shell-model-hbyRJo3m.js";import{i as be,t as xe}from"./view-menu-BQ_NK8b8.js";import{i as Se,o as Ce}from"./skeleton-CpI9MvV9.js";import{c as we,l as Te,n as Ee,s as De,t as Oe}from"./support-CYVrEnc0.js";function S(){return f(g,{children:[d(_,{children:`About`}),d(m,{children:`A view with one line of content: the header above it, the body padded a unit at top and bottom.`})]})}function C(){return f(b,{children:[d(x,{title:`Appearance`,open:!0,children:()=>N(P)}),d(x,{title:`Lighting`,open:!0,children:()=>N(F)}),d(x,{title:`Advanced`,children:()=>N({fog:n.Boolean(!1),depth:n.Numeric(3)})})]})}function w(){return d(g,{children:N(P)})}function T(){let e=new i(``),t=r(e,e=>L.filter(t=>t.toLowerCase().includes(e.toLowerCase())));return f(g,{children:[f(pe,{label:`Layers`,children:[d(p,{value:e,onInput:t=>e.set(t),placeholder:`Filter`,"aria-label":`Filter`}),d(u,{variant:`ghost`,size:`sm`,icon:d(l,{name:`plus`}),title:`Add a layer`})]}),d(`div`,{class:`msui-list`,role:`list`,children:d(te,{each:t,by:e=>e,children:e=>f(`div`,{class:`msui-row`,role:`listitem`,children:[d(`span`,{class:`msui-slot`,children:d(l,{name:`layers`})}),d(`span`,{children:e}),d(u,{variant:`ghost`,size:`xs`,icon:d(l,{name:`eye`}),title:`Hide ${e}`})]})})})]})}function ke(){return d(g,{children:d(m,{action:d(u,{variant:`primary`,children:`Open a file…`}),children:`No layers yet. Open a file, or drop one anywhere, and its layers show here.`})})}function Ae(){return f(g,{children:[d(_,{children:`Layers`}),d(Se,{count:6,icon:!0})]})}function je(){return f(g,{children:[d(fe,{action:d(u,{size:`xs`,children:`Retry`}),children:`Could not load the layers.`}),d(_,{children:`Kept from before`}),d(`div`,{class:`msui-list`,children:L.slice(0,3).map(e=>f(`div`,{class:`msui-row`,children:[d(`span`,{class:`msui-slot`,children:d(l,{name:`layers`})}),d(`span`,{children:e})]}))})]})}function E(){return[d(g,{children:f(b,{children:[d(x,{title:`Image`,open:!0,children:()=>N(I)}),d(x,{title:`Lighting`,open:!0,children:()=>N(F)})]})}),d(v,{children:d(y,{label:`Download`,onApply:()=>{},onReset:()=>{},info:`1920 × 1080, about 2 MB`})})]}function D(){return[f(g,{children:[f(pe,{label:`Measurements`,children:[d(p,{value:``,placeholder:`Search`,"aria-label":`Search`}),d(u,{variant:`ghost`,size:`sm`,icon:d(l,{name:`plus`}),title:`Add`})]}),d(`div`,{class:`msui-list`,children:[[`Distance`,`12.40 Å`],[`Angle`,`104.5°`]].map(([e,t])=>f(`div`,{class:`msui-row`,children:[d(`span`,{class:`msui-slot`,children:d(l,{name:`ruler`})}),d(`span`,{children:e}),d(`span`,{class:`msui-num`,children:t})]}))}),d(b,{children:d(x,{title:`Options`,open:!0,children:()=>N(P)})})]}),d(v,{children:d(y,{label:`Apply`,onApply:()=>{},onReset:()=>{}})})]}function O(e){let t=e.options??{},n=t.placement??`docked`,r=new ye,i=`story-view-${z++}`,a={id:i,title:t.title??`Layers`,heading:t.heading,kind:t.kind,icon:`layers`,fill:t.fill,actions:t.actions?R:void 0,render:c(e.view)};r.registerViews([a]);let o=t.width??(n===`window`?360:340),ee=t.height??(n===`window`?320:420);return d(`div`,{ref:e=>ne(he(e)),"data-tip-edge":``,style:`display: flex; flex-direction: column; width: ${o}px; height: ${ee}px; ${n===`window`?`background: var(--msui-surface); border-radius: var(--msui-radius-lg); box-shadow: var(--msui-edge), var(--msui-shadow-float); overflow: hidden;`:`background: var(--msui-surface); box-shadow: -1px 0 0 var(--msui-line);`}`,children:d(ue,{shell:r,ref:i,def:a,placement:n,menu:t.menu?()=>be(r,i):void 0,onClose:t.close?()=>{}:void 0})})}function k(e){return f(`div`,{style:`display: grid; gap: var(--msui-space-2); align-content: start;`,children:[d(Oe,{children:e.label}),e.children]})}function A(){return d(g,{children:d(`div`,{class:`msui-list`,role:`tree`,"aria-label":`Layers`,children:Pe.map(e=>d(h,{role:`treeitem`,tabIndex:0,"aria-level":String(e.level+1),level:e.level,icon:e.icon,label:e.name,description:e.description,trailing:d(u,{variant:`ghost`,size:`xs`,icon:d(l,{name:`eye`}),title:`Hide ${e.name}`})}))})})}function Me(e){let t=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 44"><rect width="64" height="44" fill="hsl(${e.hue} 40% 92%)"/><path d="M6 34 C 16 6, 30 6, 34 24 S 52 40, 58 12" stroke="hsl(${e.hue} 55% 42%)" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`)}`;return d(`img`,{alt:``,src:t})}function j(e){let t=new i(`2. The binding site`);return d(`div`,{class:`msui-list`,role:`listbox`,"aria-label":`Snapshots`,children:Fe.map(n=>d(h,{role:`option`,tabIndex:0,size:e.size,"aria-selected":r(t,e=>String(e===n.name)),onClick:()=>t.set(n.name),icon:e.size===`lg`&&n.hue!==void 0?d(Me,{hue:n.hue}):void 0,label:n.name,description:n.description,trailing:d(u,{variant:`ghost`,size:`xs`,icon:d(l,{name:`ellipsis`}),title:`More for ${n.name}`})}))})}function Ne(e){return d(`div`,{style:`position: absolute; inset: 0; pointer-events: none;`,children:Z.map(([t,n,i,a])=>d(`div`,{title:t,style:{position:`absolute`,top:`0`,bottom:`0`,[n]:i,width:`1px`,background:a,opacity:`0.8`,display:r(e.show,e=>e?`block`:`none`)}}))})}var M,N,P,F,I,L,R,z,B,V,H,U,W,G,Pe,K,Fe,q,J,Y,X,Z,Q,Ie;function $(){return($=e((()=>{a(),t(),De(),me(),ae(),_e(),ie(),se(),Ce(),le(),ge(),re(),o(),ve(),de(),xe(),oe(),M={title:`Shell/View`,parameters:{docs:{description:{component:"The view frame on its own (shell foundations, styles §8): the header and the body every view is shown in, at a\ndocked group's width and as a window. The views are written as an extension would write them: only the view\nprimitives (`ViewStack`, `ViewToolbar`, `ViewEmpty`, `ViewError`, `ViewFooter`, `ViewHeading`), the components and\nthe row classes, with no padding, gaps or type of their own. The boxes around them are the story's."}}}},N=e=>d(ce,{form:new ee(e,n.getDefaultValues(e))}),P={quality:n.Select(`auto`,[[`auto`,`Auto`],[`high`,`High`],[`low`,`Low`]]),outline:n.Boolean(!0),opacity:n.Numeric(1,{min:0,max:1,step:.01})},F={ambient:n.Numeric(.4,{min:0,max:1,step:.01}),key:n.Numeric(.6,{min:0,max:1,step:.01}),shadows:n.Boolean(!0)},I={format:n.Select(`png`,[[`png`,`PNG`],[`jpeg`,`JPEG`],[`webp`,`WebP`]]),width:n.Numeric(1920,{min:16,max:8192,step:1}),height:n.Numeric(1080,{min:16,max:8192,step:1}),transparent:n.Boolean(!1),axes:n.Boolean(!1),scale:n.Numeric(1,{min:.25,max:4,step:.25}),quality:n.Numeric(.9,{min:0,max:1,step:.01}),label:n.Text(`figure-1`)},L=[`Background`,`Grid`,`Annotations`,`Selection`,`Measurements`,`Labels`,`Overlay`],R=c(()=>f(s,{children:[d(u,{variant:`ghost`,size:`sm`,icon:d(l,{name:`refresh-cw`}),title:`Refresh`}),d(u,{variant:`ghost`,size:`sm`,icon:d(l,{name:`plus`}),title:`Add`})]})),z=0,B=`display: flex; flex-wrap: wrap; gap: var(--msui-space-5); align-items: start;`,V=e=>({render:()=>Te(()=>d(`div`,{style:we.replace(`max-width: 960px;`,``),children:e()}))}),H=V(()=>f(`div`,{style:B,children:[d(k,{label:`Title only`,children:d(O,{view:S,options:{height:120}})}),d(k,{label:`With actions`,children:d(O,{view:S,options:{height:120,actions:!0}})}),d(k,{label:`With the menu`,children:d(O,{view:S,options:{height:120,menu:!0}})}),d(k,{label:`With ✕`,children:d(O,{view:S,options:{height:120,close:!0}})}),d(k,{label:`Everything`,children:d(O,{view:S,options:{height:120,actions:!0,menu:!0,close:!0}})}),d(k,{label:`A long title fades`,children:d(O,{view:S,options:{height:120,title:`Measurements, labels and annotations of the selection`,menu:!0}})}),d(k,{label:`Its kind (muted, before the actions)`,children:d(O,{view:S,options:{height:120,title:`Polymer`,kind:`Representation`,actions:!0}})}),d(k,{label:`Narrow: the kind goes first`,children:d(O,{view:S,options:{height:120,width:200,title:`Polymer of chain A`,kind:`Representation`,actions:!0}})}),d(k,{label:`A heading other than the title`,children:d(O,{view:S,options:{height:120,title:`PyMOL / VMD console`,heading:`Console`,menu:!0}})})]})),U=V(()=>f(`div`,{style:B,children:[d(k,{label:`Docked`,children:d(O,{view:C,options:{title:`Inspect`,menu:!0}})}),d(k,{label:`Window`,children:d(O,{view:C,options:{title:`Inspect`,placement:`window`,menu:!0,close:!0}})})]})),W=V(()=>f(`div`,{style:B,children:[d(k,{label:`Docked`,children:d(O,{view:w,options:{title:`Appearance`,height:200}})}),d(k,{label:`Window`,children:d(O,{view:w,options:{title:`Appearance`,placement:`window`,height:200,close:!0}})})]})),G=V(()=>f(`div`,{style:B,children:[d(k,{label:`Docked`,children:d(O,{view:T,options:{actions:!0,menu:!0}})}),d(k,{label:`Window`,children:d(O,{view:T,options:{placement:`window`,menu:!0,close:!0}})})]})),Pe=[{name:`Annotations of the selected region`,description:`128 items, 4 hidden`,level:0,icon:`tag`},{name:`Labels`,description:`Names and identifiers, shown on hover`,level:1,icon:`tag`},{name:`Measurements`,description:`Distances and angles`,level:1,icon:`ruler`},{name:`Overlay with a very long name that does not fit`,description:`Drawn last`,level:0,icon:`layers`},{name:`Grid`,description:`Every 10 units`,level:0,icon:`layers`}],K=V(()=>f(`div`,{style:`display: grid; gap: var(--msui-space-5); justify-items: start;`,children:[d(k,{label:`Wide (420)`,children:d(O,{view:A,options:{width:420,height:240}})}),d(k,{label:`Narrow (280)`,children:d(O,{view:A,options:{width:280,height:240}})})]})),Fe=[{name:`1. Overview`,description:`#overview · The whole complex, colored by chain`,hue:210},{name:`2. The binding site`,description:`#binding-site · The ligand in its pocket`,hue:140},{name:`3. Without a picture`,description:`#bare · Its slot is kept: the names stay on one column`},{name:`4. A step with a very long name that does not fit`,description:`#long · Both lines fade`,hue:20}],q=V(()=>f(`div`,{style:B,children:[d(k,{label:`Compact (md)`,children:d(O,{view:()=>d(j,{size:`md`}),options:{title:`Snapshots`,width:300,height:200}})}),d(k,{label:`Expanded (lg)`,children:d(O,{view:()=>d(j,{size:`lg`}),options:{title:`Snapshots`,width:300,height:280}})})]})),J=V(()=>f(`div`,{style:B,children:[d(k,{label:`Empty`,children:d(O,{view:ke,options:{height:240}})}),d(k,{label:`Loading`,children:d(O,{view:Ae,options:{height:240}})}),d(k,{label:`Error`,children:d(O,{view:je,options:{height:240}})})]})),Y=V(()=>f(`div`,{style:B,children:[d(k,{label:`Docked`,children:d(O,{view:E,options:{title:`Export`,height:360,menu:!0}})}),d(k,{label:`Window`,children:d(O,{view:E,options:{title:`Export`,placement:`window`,menu:!0,close:!0}})}),d(k,{label:`Short content: the footer at the bottom`,children:d(O,{view:()=>[d(g,{children:N({animations:n.Boolean(!0)})}),d(v,{children:d(y,{label:`Apply`,onApply:()=>{}})})],options:{title:`Settings`,height:240}})}),d(k,{label:`The footer written inside a ViewStack: still at the bottom`,children:d(O,{view:()=>f(g,{children:[N({animations:n.Boolean(!0)}),d(v,{children:d(y,{label:`Apply`,onApply:()=>{}})})]}),options:{title:`Settings`,height:240}})})]})),X=V(()=>f(`div`,{style:B,children:[d(k,{label:`Narrow (280)`,children:d(O,{view:D,options:{title:`Measurements`,width:280,menu:!0,actions:!0}})}),d(k,{label:`Docked (340)`,children:d(O,{view:D,options:{title:`Measurements`,menu:!0,actions:!0}})}),d(k,{label:`Wide (560)`,children:d(O,{view:D,options:{title:`Measurements`,width:560,menu:!0,actions:!0}})})]})),Z=[[`text column (inset)`,`left`,`var(--msui-inset)`,`var(--msui-accent)`],[`text after an icon slot`,`left`,`calc(var(--msui-inset) + var(--msui-indent))`,`var(--msui-info)`],[`trailing column (inset from the right)`,`right`,`var(--msui-inset)`,`var(--msui-danger)`]],Q=V(()=>{let e=new i(!0),t=t=>f(`div`,{style:`position: relative;`,children:[t,d(Ne,{show:e})]});return f(s,{children:[f(`label`,{style:`display: flex; gap: var(--msui-space-2); align-items: center;`,children:[d(`input`,{type:`checkbox`,checked:e,onChange:t=>e.set(t.currentTarget.checked)}),`Column guides`]}),f(`div`,{style:B,children:[d(k,{label:`Docked`,children:t(d(O,{view:D,options:{title:`Measurements`,menu:!0,actions:!0}}))}),d(k,{label:`Window`,children:t(d(O,{view:C,options:{title:`Inspect`,placement:`window`,height:420,menu:!0,close:!0}}))}),d(`dl`,{style:`display: grid; gap: var(--msui-space-2); margin: 0; align-content: start;`,children:Z.map(([e,,,t])=>f(`div`,{style:`display: flex; gap: var(--msui-space-2); align-items: center;`,children:[d(`span`,{style:{width:`12px`,height:`2px`,background:t}}),d(`span`,{children:e})]}))})]}),d(Ee,{children:`A view never sets its own padding: the body pads the surface's padding, and each primitive pads the rest of the inset.`})]})}),Ie=[`Headers`,`Sections`,`Form`,`ListWithToolbar`,`Rows`,`CompactAndExpandedRows`,`EmptyLoadingError`,`Footer`,`NarrowAndWide`,`Columns`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`stage(() => <div style={row}>
    <Labelled label="Title only">
      <Framed view={Paragraph} options={{
      height: 120
    }} />
    </Labelled>
    <Labelled label="With actions">
      <Framed view={Paragraph} options={{
      height: 120,
      actions: true
    }} />
    </Labelled>
    <Labelled label="With the menu">
      <Framed view={Paragraph} options={{
      height: 120,
      menu: true
    }} />
    </Labelled>
    <Labelled label="With ✕">
      <Framed view={Paragraph} options={{
      height: 120,
      close: true
    }} />
    </Labelled>
    <Labelled label="Everything">
      <Framed view={Paragraph} options={{
      height: 120,
      actions: true,
      menu: true,
      close: true
    }} />
    </Labelled>
    <Labelled label="A long title fades">
      <Framed view={Paragraph} options={{
      height: 120,
      title: 'Measurements, labels and annotations of the selection',
      menu: true
    }} />
    </Labelled>
    <Labelled label="Its kind (muted, before the actions)">
      <Framed view={Paragraph} options={{
      height: 120,
      title: 'Polymer',
      kind: 'Representation',
      actions: true
    }} />
    </Labelled>
    <Labelled label="Narrow: the kind goes first">
      <Framed view={Paragraph} options={{
      height: 120,
      width: 200,
      title: 'Polymer of chain A',
      kind: 'Representation',
      actions: true
    }} />
    </Labelled>
    <Labelled label="A heading other than the title">
      <Framed view={Paragraph} options={{
      height: 120,
      title: 'PyMOL / VMD console',
      heading: 'Console',
      menu: true
    }} />
    </Labelled>
  </div>)`,...H.parameters?.docs?.source},description:{story:`The header's variants: the title alone; the view's own actions after it (ghost \`sm\` icon buttons); the layout menu
(⋯: Float, Hide, Reset layout); ✕ (a card, a window); a long title that fades; a heading that differs from the title
(the rail's tooltip and a tab say the title, the header the heading).`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`stage(() => <div style={row}>
    <Labelled label="Docked">
      <Framed view={SectionsView} options={{
      title: 'Inspect',
      menu: true
    }} />
    </Labelled>
    <Labelled label="Window">
      <Framed view={SectionsView} options={{
      title: 'Inspect',
      placement: 'window',
      menu: true,
      close: true
    }} />
    </Labelled>
  </div>)`,...U.parameters?.docs?.source},description:{story:"Sections: an `ExpandableList` of forms, docked and in a window.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`stage(() => <div style={row}>
    <Labelled label="Docked">
      <Framed view={FormView} options={{
      title: 'Appearance',
      height: 200
    }} />
    </Labelled>
    <Labelled label="Window">
      <Framed view={FormView} options={{
      title: 'Appearance',
      placement: 'window',
      height: 200,
      close: true
    }} />
    </Labelled>
  </div>)`,...W.parameters?.docs?.source},description:{story:`A form: labels on the inset, values from the label column.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`stage(() => <div style={row}>
    <Labelled label="Docked">
      <Framed view={ListView} options={{
      actions: true,
      menu: true
    }} />
    </Labelled>
    <Labelled label="Window">
      <Framed view={ListView} options={{
      placement: 'window',
      menu: true,
      close: true
    }} />
    </Labelled>
  </div>)`,...G.parameters?.docs?.source},description:{story:`A list with a toolbar above it (a filter and Add): the toolbar and the rows' text on the inset.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`stage(() =>
// One above the other: each view's cards go to its open side (beside each other, one's cards would cover the other).
<div style="display: grid; gap: var(--msui-space-5); justify-items: start;">
    <Labelled label="Wide (420)">
      <Framed view={RowsView} options={{
      width: 420,
      height: 240
    }} />
    </Labelled>
    <Labelled label="Narrow (280)">
      <Framed view={RowsView} options={{
      width: 280,
      height: 240
    }} />
    </Labelled>
  </div>)`,...K.parameters?.docs?.source},description:{story:`Rows (\`ViewRow\`): a slot, the label, a muted description, what trails; a level indents a slot (a tree). Cut off, a
row's name and description fade, and a card beside the view shows them whole: hover a row's text, or Tab into the
list and move with the arrows. The card goes outside the view, on the side with room (in the shell: toward the main
area).`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`stage(() => <div style={row}>
    <Labelled label="Compact (md)">
      <Framed view={() => <MediaRowsView size="md" />} options={{
      title: 'Snapshots',
      width: 300,
      height: 200
    }} />
    </Labelled>
    <Labelled label="Expanded (lg)">
      <Framed view={() => <MediaRowsView size="lg" />} options={{
      title: 'Snapshots',
      width: 300,
      height: 280
    }} />
    </Labelled>
  </div>)`,...q.parameters?.docs?.source},description:{story:"Compact and expanded rows (`ViewRow` `size`, styles §8.5): a list of pictures offers both. Compact (`md`, the\ndefault) is one line a thing, its slot kept empty; expanded (`lg`) is two rows high, a 64 × 44 picture in a media\nslot (kept when a thing has none), the label over the muted description, the actions centred and on hover as in\ncompact.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`stage(() => <div style={row}>
    <Labelled label="Empty">
      <Framed view={EmptyView} options={{
      height: 240
    }} />
    </Labelled>
    <Labelled label="Loading">
      <Framed view={LoadingView} options={{
      height: 240
    }} />
    </Labelled>
    <Labelled label="Error">
      <Framed view={ErrorView} options={{
      height: 240
    }} />
    </Labelled>
  </div>)`,...J.parameters?.docs?.source},description:{story:`Empty, loading and error: what goes here and how (one line, an action), a skeleton in place, an error line.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`stage(() => <div style={row}>
    <Labelled label="Docked">
      <Framed view={FooterView} options={{
      title: 'Export',
      height: 360,
      menu: true
    }} />
    </Labelled>
    <Labelled label="Window">
      <Framed view={FooterView} options={{
      title: 'Export',
      placement: 'window',
      menu: true,
      close: true
    }} />
    </Labelled>
    <Labelled label="Short content: the footer at the bottom">
      <Framed view={() => [<ViewStack>{form({
        animations: PD.Boolean(true)
      })}</ViewStack>, <ViewFooter>
            <ActionFooter label="Apply" onApply={() => {}} />
          </ViewFooter>]} options={{
      title: 'Settings',
      height: 240
    }} />
    </Labelled>
    <Labelled label="The footer written inside a ViewStack: still at the bottom">
      <Framed view={() => <ViewStack>
            {form({
        animations: PD.Boolean(true)
      })}
            <ViewFooter>
              <ActionFooter label="Apply" onApply={() => {}} />
            </ViewFooter>
          </ViewStack>} options={{
      title: 'Settings',
      height: 240
    }} />
    </Labelled>
  </div>)`,...Y.parameters?.docs?.source},description:{story:"A footer of actions under the body's scroll, at the view's bottom, docked and in a window: wherever the view writes\nits `ViewFooter` (after its `ViewStack` or inside it), it moves into the body's footer slot.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`stage(() => <div style={row}>
    <Labelled label="Narrow (280)">
      <Framed view={ComposedView} options={{
      title: 'Measurements',
      width: 280,
      menu: true,
      actions: true
    }} />
    </Labelled>
    <Labelled label="Docked (340)">
      <Framed view={ComposedView} options={{
      title: 'Measurements',
      menu: true,
      actions: true
    }} />
    </Labelled>
    <Labelled label="Wide (560)">
      <Framed view={ComposedView} options={{
      title: 'Measurements',
      width: 560,
      menu: true,
      actions: true
    }} />
    </Labelled>
  </div>)`,...X.parameters?.docs?.source},description:{story:`The same view at its narrowest (280) and wide (560): labels never cut, names fade.`,...X.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`stage(() => {
  const show = new State(true);
  const guided = (content: Child) => <div style="position: relative;">
      {content}
      <GuideLines show={show} />
    </div>;
  return <>
      <label style="display: flex; gap: var(--msui-space-2); align-items: center;">
        <input type="checkbox" checked={show} onChange={e => show.set(e.currentTarget.checked)} />
        Column guides
      </label>
      <div style={row}>
        <Labelled label="Docked">
          {guided(<Framed view={ComposedView} options={{
          title: 'Measurements',
          menu: true,
          actions: true
        }} />)}
        </Labelled>
        <Labelled label="Window">
          {guided(<Framed view={SectionsView} options={{
          title: 'Inspect',
          placement: 'window',
          height: 420,
          menu: true,
          close: true
        }} />)}
        </Labelled>
        <dl style="display: grid; gap: var(--msui-space-2); margin: 0; align-content: start;">
          {Guides.map(([label,,, color]) => <div style="display: flex; gap: var(--msui-space-2); align-items: center;">
              <span style={{
            width: '12px',
            height: '2px',
            background: color
          }} />
              <span>{label}</span>
            </div>)}
        </dl>
      </div>
      <Note>
        A view never sets its own padding: the body pads the surface's padding, and each primitive pads the rest of the
        inset.
      </Note>
    </>;
})`,...Q.parameters?.docs?.source},description:{story:`Columns (shell foundations, as \`Foundations/Alignment\` does for panels): the inset text column and the trailing
column drawn over views. The header's title, a section's header, a form's labels, the toolbar and the rows' text
start on the inset; the header's actions, a section's chevron and a row's trailing button end on the trailing
column.`,...Q.parameters?.docs?.description}}}})))()}$();export{Q as Columns,q as CompactAndExpandedRows,J as EmptyLoadingError,Y as Footer,W as Form,H as Headers,G as ListWithToolbar,X as NarrowAndWide,K as Rows,U as Sections,Ie as __namedExportsOrder,M as default};