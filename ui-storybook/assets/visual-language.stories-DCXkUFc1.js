import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./param-definition-BKZBiBLv.js";import{l as i,s as a}from"./model-BxDlfbum.js";import{t as o}from"./reactive-CC9dIcdU.js";import{t as s}from"./color-D0cyPC7Z.js";import{t as c}from"./color-CrphnAjI.js";import{n as ee,t as te}from"./params-form-Okq4NrQz.js";import{J as l,R as ne,c as re,lt as ie,s as ae}from"./registry-CwTs2_wf.js";import{n as oe,t as u}from"./icon-BU2fdh5s.js";import{i as se,n as d}from"./button-DQVqugRL.js";import{n as f,r as p,t as ce}from"./jsx-runtime-DeFC4CPr.js";import{i as le,r as ue}from"./params-form-Cq6WLdXL.js";import{a as de,c as fe,d as m,f as h,l as pe,m as me,o as he,s as ge}from"./view-frame-i1yurYjp.js";import{n as _e,t as g}from"./segmented-DndDAx9q.js";import{n as ve,t as ye}from"./action-footer-ZQh6Mths.js";import{n as be,t as xe}from"./ui-element-D1c3UJq1.js";import{n as Se,t as Ce}from"./toolbar-CgoaiTpV.js";import{n as we,t as Te}from"./tooltip-BbqNqSrv.js";import{n as Ee,r as De}from"./swatches-DR0uRjwx.js";import{r as Oe,t as _}from"./expandable-Bgh7zUFO.js";import{n as ke,t as Ae}from"./shell-model-hbyRJo3m.js";import{i as je,n as Me,o as Ne}from"./skeleton-CpI9MvV9.js";function Pe(e){let t=document.createElement(Re.tag);return t.style.cssText=`display: block; padding: var(--msui-space-4); background: var(--msui-bg); color: var(--msui-text); font: var(--msui-text-sm) / var(--msui-leading-sm) var(--msui-font-sans);`,t.model=()=>p(l,{children:[f(`style`,{children:ze}),e()]}),t}function v(e){let t=new Ae,n=`struct-design-view-${Be++}`,r={id:n,title:e.title,kind:e.kind,icon:`layers`,actions:e.actions?re(e.actions):void 0,render:re(e.view)};return t.registerViews([r]),f(`div`,{ref:e=>ie(we(e)),"data-tip-edge":``,"data-msui-theme":e.theme,style:`display: flex; flex-direction: column; flex: none; width: ${e.width??340}px; height: ${e.height}px; background: var(--msui-surface); color: var(--msui-text); box-shadow: -1px 0 0 var(--msui-line);`,children:f(fe,{shell:t,ref:n,def:r,placement:`docked`})})}function y(e){return p(`figure`,{style:`display: grid; gap: var(--msui-space-2); align-content: start; margin: 0;`,children:[p(`figcaption`,{style:`display: grid; gap: var(--msui-space-1);`,children:[f(`p`,{style:Ve,children:e.kind}),f(`p`,{style:He,children:e.why})]}),e.children,e.notes?.map(e=>f(`p`,{style:Ue,children:e}))]})}function b(e){return f(`div`,{style:`display: flex; flex-wrap: wrap; gap: var(--msui-space-5); align-items: start;`,children:e.children})}function Fe(e){return p(l,{children:[`Proposed `,f(`code`,{children:`@molstar/ui`}),` addition: `,e]})}function x(e){return p(l,{children:[`Hand-styled on purpose (the counter-example): `,e]})}function Ie(e){return f(`div`,{class:`msui-block`,style:`color: var(--msui-text-muted); white-space: nowrap; overflow: hidden;`,children:e.children})}function S(e){return f(`div`,{class:`msui-block`,style:`display: grid;`,children:e.children})}function Le(e){let{auto:t,box:n}=e,r=e=>`${(e*100).toFixed(2)}%`,a;return f(`div`,{class:`msui-block`,children:p(`div`,{ref:e=>{a=e},role:`img`,"aria-label":`The frame to export`,style:`position: relative; aspect-ratio: ${e.aspect}; border-radius: var(--msui-radius-md); overflow: hidden; background: radial-gradient(circle at 46% 48%, #e7298a 0 9%, transparent 9.5%), radial-gradient(circle at 54% 40%, #7570b3 0 10%, transparent 10.5%), radial-gradient(circle at 50% 60%, #1b9e77 0 12%, transparent 12.5%), radial-gradient(circle at 44% 66%, #d95f02 0 8%, transparent 8.5%), #20242b; color: #ffffff;`,children:[f(`div`,{"data-design-crop":``,style:i(n,e=>`position: absolute; left: ${r(e.x)}; top: ${r(e.y)}; width: ${r(e.w)}; height: ${r(e.h)}; outline: 1px dashed currentColor; outline-offset: -1px;`),children:f(`span`,{"aria-label":`Drag to crop`,"data-tip":`Drag to crop`,onPointerDown:e=>{let r=e.clientX,i=n.value,o=a.getBoundingClientRect().width;e.currentTarget.setPointerCapture(e.pointerId);let s=e=>{let a=Math.min(1-i.x,Math.max(.05,i.w+(e.clientX-r)/o));t.set(!1),n.set({...i,w:a})},c=()=>{window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)},style:`position: absolute; right: -4px; top: 50%; width: 8px; height: 16px; margin-top: -8px; border-radius: var(--msui-radius-sm); background: currentColor; cursor: ew-resize;`})}),f(`span`,{style:`position: absolute; right: var(--msui-space-1); top: var(--msui-space-1);`,"data-msui-theme":`dark`,children:f(d,{size:`xs`,pressed:t,onClick:()=>{let r=!t.value;t.set(r),r&&n.set(e.content)},title:`Fit the crop to the content`,children:`Auto-crop`})})]})})}var Re,ze,Be,Ve,He,Ue,C;function We(){return(We=e((()=>{o(),se(),Te(),ae(),be(),ke(),me(),ce(),Re=class extends xe{static{this.tag=`struct-design-root`}render(e){return e()}},ne([Re]),ze=`
struct-design-root [data-design-row][aria-selected="true"] { background: var(--msui-control-active); }
struct-design-root [data-design-row][data-hovered], struct-design-root [data-design-row]:hover { background: var(--msui-control-hover); }
struct-design-root [data-design-row][aria-selected="true"]:hover { background: var(--msui-control-active); }
`,Be=0,Ve=`margin: 0; font-size: var(--msui-text-md); line-height: var(--msui-leading-md); font-weight: var(--msui-weight-strong);`,He=`margin: 0; color: var(--msui-text-muted); max-width: 340px;`,Ue=`margin: 0; max-width: 340px; color: var(--msui-text-muted); font-size: var(--msui-text-xs); line-height: var(--msui-leading-xs);`,C=[{value:`chain-id`,label:`Chain ID`,colors:[`#1b9e77`,`#d95f02`,`#7570b3`,`#e7298a`]},{value:`element-symbol`,label:`Element symbol`,colors:[`#909090`,`#3050f8`,`#ff0d0d`,`#ffff30`]},{value:`secondary-structure`,label:`Secondary structure`,colors:[`#ff0080`,`#ffc800`,`#ffffff`]},{value:`hydrophobicity`,label:`Hydrophobicity`,colors:[`#2166ac`,`#f7f7f7`,`#b2182b`]},{value:`uniform`,label:`Uniform`,colors:[`#9aa3ad`],dot:!0}]})))()}var Ge=t({CanvasToolbar:()=>$,ControlsDoDont:()=>V,DensityDoDont:()=>K,EmphasisDoDont:()=>B,ExportTop:()=>Z,HierarchyDoDont:()=>z,Inspector:()=>J,LabelsDoDont:()=>L,RowsDoDont:()=>H,SceneRow:()=>Y,SelectionSummary:()=>X,SpacingDoDont:()=>R,StatesDoDont:()=>G,SurfacesDoDont:()=>U,ThemesDoDont:()=>q,WordsDoDont:()=>W,__namedExportsOrder:()=>ht,default:()=>$e});function Ke(e){switch(e){case`spacefill`:return{ignoreHydrogens:rt,quality:j,detail:r.Numeric(0,{min:0,max:3,step:1}),doubleSided:r.Boolean(!1,{label:`Double sided`})};case`cartoon`:return{tubularHelices:r.Boolean(!1,{label:`Tubular helices`}),aspectRatio:r.Numeric(5,{min:.1,max:10,step:.1},{label:`Aspect ratio`}),quality:j};case`ball-and-stick`:return{ignoreHydrogens:rt,linkScale:r.Numeric(.5,{min:0,max:1,step:.01},{label:`Link scale`}),linkSpacing:r.Numeric(1,{min:0,max:2,step:.01},{label:`Link spacing`}),quality:j};case`molecular-surface`:return{probeRadius:r.Numeric(1.4,{min:0,max:10,step:.1},{label:`Probe radius`}),ignoreHydrogens:rt,resolution:r.Numeric(.5,{min:.01,max:20,step:.01}),quality:j};default:return{quality:j}}}function qe(e){switch(e){case`uniform`:return{color:r.Color(k),...M};case`chain-id`:return{palette:r.Select(`many-distinct`,[[`many-distinct`,`Many distinct`],[`colorblind`,`Colorblind safe`],[`rainbow`,`Rainbow`]]),...M};case`element-symbol`:return{carbon:r.Select(`chain-id`,[[`chain-id`,`Chain ID`],[`element-symbol`,`Element symbol`],[`uniform`,`Uniform`]],{label:`Carbon color`}),...M};default:return M}}function Je(e){return e===`uniform`?{value:r.Numeric(1,{min:0,max:20,step:.1},{label:`Size`})}:{scale:r.Numeric(1,{min:.1,max:5,step:.1})}}function w(e=`cartoon`,t=`chain-id`){let n=new te({opacity:r.Numeric(100,{min:0,max:100,step:1}),size:r.Numeric(1,{min:0,max:3,step:.01})}),a=new te({type:it(e,et,Ke),colorTheme:it(t,tt,qe,{label:`Color theme`}),sizeTheme:it(`uniform`,nt,Je,{label:`Size theme`})}),o=(e,t)=>{let n=a.params[e].map(t);a.set(e,{name:t,params:r.getDefaultValues(n.params)})};return{quick:n,full:a,type:i(a.field(`type`),e=>e.name),theme:i(a.field(`colorTheme`),e=>e.name),setType:e=>o(`type`,e),setTheme:e=>o(`colorTheme`,e)}}function T(e){return p(`div`,{style:pt,children:[e.children,e.notes.map(e=>f(`p`,{style:mt,children:e}))]})}function Ye(){return p(`div`,{role:`listbox`,"aria-label":`Scene`,children:[f(m,{role:`option`,"aria-selected":`true`,"data-design-row":``,icon:`structure`,label:`1CBS`,description:`3,624 atoms · 2 chains · Assembly 1`,trailing:F()}),f(m,{role:`option`,"aria-selected":`false`,"data-design-row":``,"data-hovered":``,icon:`cartoon`,label:`Polymer`,description:`137 residues`,level:1,trailing:F()}),f(m,{role:`option`,"aria-selected":`false`,"data-design-row":``,icon:`ligand`,label:`Water`,description:`64 molecules`,level:1,trailing:F(!0)}),f(m,{role:`option`,"aria-selected":`false`,"data-design-row":``,icon:`structure`,label:`Cellular retinoic acid-binding protein type II in complex with all-trans retinoic acid`,description:`2,104 atoms · 1 chain`,trailing:F()}),p(`div`,{class:`msui-row`,children:[f(`span`,{class:`msui-slot`}),f(`span`,{class:`msui-label`,children:`Show all (41)`})]})]})}function Xe(e){let t={x:.29,y:.0393,w:.4335,h:1290/1400},n={x:.29,y:.0393,w:.6,h:1290/1400},o=new a(e.auto),s=new a(e.auto?t:n),c=[2e3,1400],ee=i(s,e=>`${Math.round(e.w*c[0]).toLocaleString(`en-US`)} × ${Math.round(e.h*c[1]).toLocaleString(`en-US`)} px · PNG`);return f(v,{title:`Export`,actions:()=>f(d,{variant:`ghost`,size:`sm`,icon:f(u,{name:`x`}),title:`Close`}),height:520,view:()=>p(h,{gap:`sections`,children:[f(_,{title:`Image & animation`,open:!0,footer:()=>f(ye,{label:`Download`,info:ee,onReset:()=>{},onApply:()=>{},secondary:{label:`Copy`,onClick:()=>{}}}),children:()=>p(h,{children:[f(S,{children:f(g,{options:[{value:`image`,label:`Image`,icon:`image`},{value:`animation`,label:`Animation`,icon:`clapperboard`}],value:`image`,"aria-label":`Image & animation`})}),f(Le,{aspect:c[0]/c[1],content:t,auto:o,box:s}),O({resolution:r.Select(`viewport`,I),format:r.Select(`png`,[[`png`,`PNG`],[`jpeg`,`JPEG`],[`webp`,`WebP`]]),transparent:r.Boolean(!1),axes:r.Boolean(!1)})]})}),f(_,{title:`Camera`,children:()=>O({fov:r.Numeric(45,{min:10,max:90,step:1},{label:`Field of view`})})})]})})}function Ze(e,t,n,r){return n.map(([n,a,o],s)=>({id:`${t}-${n}`,label:a,...o?{icon:o}:{},group:t,...r&&s===0?{heading:r}:{},choice:!0,pressed:i(e,e=>e===n),run:()=>e.set(n)}))}function Qe(){let e=new a(!1),t=new a(!0),n=new a(`residue`),r=new a(``);return[{id:`interact`,label:`Interaction`,items:[{id:`spin`,icon:`rotate-3d`,title:`Spin`,pressed:e,run:()=>e.set(!e.value)},{id:`mode`,icon:`mouse-pointer-click`,title:`Select: Residue`,face:i(n,e=>({icon:`mouse-pointer-click`,title:`Select: ${Q.find(t=>t[0]===e)?.[1]??e}`})),pressed:t,badge:i(n,e=>Q.find(t=>t[0]===e)?.[2]),run:()=>t.set(!t.value),menu:[...Ze(n,`level`,Q),...Ze(r,`instances`,[[`atom`,`Atom`],[`residue`,`Residue`],[`chain`,`Chain`]],`All instances`)]}]},{id:`camera`,label:`Camera`,items:[{id:`camera`,icon:`focus`,title:`Reset the camera`,run:()=>{},menu:[{id:`reset`,label:`Reset`,run:()=>{}},{id:`orient`,label:`Orient`,run:()=>{}},{id:`align`,label:`Align axes`,run:()=>{}}]},{id:`expand`,icon:`maximize-2`,title:`Expand the viewport`,run:()=>{},menu:[{id:`expand`,label:`Expand viewport`,run:()=>{}},{id:`fullscreen`,label:`Fullscreen`,icon:`fullscreen`,run:()=>{}}]}]},{id:`look`,label:`Look`,items:[{id:`illumination`,icon:`sun`,title:`Illumination and look`,run:()=>{}}]},{id:`more`,label:`More`,items:[{id:`more`,icon:`ellipsis`,title:`More`,menu:[{id:`export`,label:`Export`,icon:`image`,hint:`⌘E`,group:`out`,run:()=>{}},{id:`measure`,label:`Measure`,icon:`ruler`,hint:`M`,group:`tools`,run:()=>{}},{id:`canvas`,label:`Canvas settings`,icon:`settings`,group:`tools`,run:()=>{}},{id:`xr`,label:`Enter XR`,icon:`glasses`,group:`tools`,disabled:`No XR device`,run:()=>{}}]}]}]}var $e,E,D,et,tt,nt,O,k,A,j,rt,M,it,at,N,ot,st,ct,lt,P,ut,F,I,dt,L,R,z,B,V,H,U,W,G,K,ft,q,pt,mt,J,Y,X,Z,Q,$,ht;function gt(){return(gt=e((()=>{o(),c(),n(),ve(),se(),Oe(),oe(),le(),_e(),De(),Se(),Te(),Ne(),ae(),ee(),me(),We(),ce(),$e={title:`Viewer/Design/Visual language/Examples`,tags:[`!dev`]},E=e=>({render:()=>Pe(e)}),D=[{value:`cartoon`,label:`Cartoon`,icon:`cartoon`},{value:`ball-and-stick`,label:`Ball & stick`,icon:`ball-and-stick`},{value:`spacefill`,label:`Spacefill`,icon:`spacefill`},{value:`molecular-surface`,label:`Molecular surface`,icon:`surface`},{value:`putty`,label:`Putty`,icon:`worm`}],et=[[`cartoon`,`Cartoon`],[`backbone`,`Backbone`],[`ball-and-stick`,`Ball & stick`],[`carbohydrate`,`Carbohydrate`],[`ellipsoid`,`Ellipsoid`],[`gaussian-surface`,`Gaussian surface`],[`gaussian-volume`,`Gaussian volume`],[`label`,`Label`],[`line`,`Line`],[`molecular-surface`,`Molecular surface`],[`orientation`,`Orientation`],[`point`,`Point`],[`putty`,`Putty`],[`spacefill`,`Spacefill`]],tt=[[`atom-id`,`Atom ID`],[`carbohydrate-symbol`,`Carbohydrate symbol`],[`chain-id`,`Chain ID`],[`element-index`,`Element index`],[`element-symbol`,`Element symbol`],[`entity-id`,`Entity ID`],[`hydrophobicity`,`Hydrophobicity`],[`illustrative`,`Illustrative`],[`model-index`,`Model index`],[`molecule-type`,`Molecule type`],[`occupancy`,`Occupancy`],[`partial-charge`,`Partial charge`],[`polymer-id`,`Polymer ID`],[`residue-name`,`Residue name`],[`secondary-structure`,`Secondary structure`],[`sequence-id`,`Sequence ID`],[`uncertainty`,`B-factor`],[`uniform`,`Uniform`]],nt=[[`physical`,`Physical`],[`shape`,`Shape`],[`uncertainty`,`B-factor`],[`uniform`,`Uniform`]],O=e=>f(ue,{form:new te(e)}),k=s(10134445),A={color:r.Color(k),opacity:r.Numeric(1,{min:0,max:1,step:.01})},j=r.Select(`auto`,[[`auto`,`Auto`],[`high`,`High`],[`medium`,`Medium`],[`low`,`Low`]]),rt=r.Boolean(!1,{label:`Ignore hydrogens`}),M={saturation:r.Numeric(0,{min:-6,max:6,step:.1}),lightness:r.Numeric(0,{min:-6,max:6,step:.1})},it=(e,t,n,i)=>r.MappedStatic(e,Object.fromEntries(t.map(([e])=>[e,r.Group(n(e))])),{...i,options:t}),at=(e,t)=>e.find(e=>e[0]===t)?.[1]??``,N=()=>f(d,{variant:`ghost`,size:`sm`,icon:f(u,{name:`eye`}),title:`Hide`}),ot={opacity:`%`,size:`×`},st=e=>f(S,{children:f(g,{label:`Type`,valueLabel:i(e.m.type,e=>at(et,e)),options:D,value:e.m.type,onChange:e.m.setType,iconOnly:!0,size:e.narrow?`md`:`lg`})}),ct=e=>f(S,{children:f(Ee,{label:`Color`,valueLabel:i(e.m.theme,e=>at(tt,e)),options:C,value:e.m.theme,onChange:e.m.setTheme})}),lt=e=>p(h,{children:[f(st,{m:e.m,narrow:e.narrow}),f(ct,{m:e.m}),f(ue,{form:e.m.quick,units:ot})]}),P=e=>p(h,{children:[f(lt,{m:e.m,narrow:e.narrow}),f(ue,{form:e.m.full})]}),ut=e=>f(S,{children:f(g,{options:D,value:e.value??`cartoon`,iconOnly:!0,size:`lg`,"aria-label":`Type`})}),F=(e=!1)=>p(l,{children:[f(d,{variant:`ghost`,size:`sm`,icon:f(u,{name:e?`eye-off`:`eye`}),title:e?`Show`:`Hide`}),f(d,{variant:`ghost`,size:`sm`,icon:f(u,{name:`ellipsis`}),title:`More`})]}),I=[[`viewport`,`Viewport`],[`hd`,`HD`],[`full-hd`,`Full HD`],[`4k`,`4K`],[`custom`,`Custom`],[`print`,`Print`]],dt=`color: var(--msui-accent);`,L=E(()=>p(b,{children:[f(y,{kind:`Do`,why:`The title names the node; a strip's caption names its current value ("Type Cartoon"): a label that says something. The icons and swatches carry none of their own; the sliders and the full form's selects have their labels.`,children:(()=>{let e=w();return f(v,{title:`Polymer`,kind:`Representation`,actions:N,height:320,view:()=>f(P,{m:e})})})()}),f(y,{kind:`Don't`,why:`A label on every row: "Show as" and "Color" repeat what the icons and swatches show, "Value" names nothing; the icons are the only way to the type, so the other ten types have none.`,children:f(v,{title:`Polymer`,height:320,view:()=>p(h,{children:[p(`div`,{class:`msui-form`,children:[f(`span`,{class:`msui-label`,children:`Show as`}),f(g,{options:D,value:`cartoon`,iconOnly:!0,size:`sm`,"aria-label":`Show as`})]}),p(`div`,{class:`msui-form`,children:[f(`span`,{class:`msui-label`,children:`Color`}),f(`span`,{style:`color: var(--msui-text-muted);`,children:C.map(e=>f(`span`,{style:`display: inline-block; width: 18px; height: 16px; margin-inline-end: 2px; background: ${e.colors[0]};`}))})]}),O({value:r.Color(k),opacity:A.opacity})]})})})]})),R=E(()=>p(b,{children:[f(y,{kind:`Do`,why:`A caption and its strip a unit apart; two units between the strips and to the sliders; the sliders a row apart.`,children:f(v,{title:`Polymer`,height:260,view:()=>f(lt,{m:w()})})}),f(y,{kind:`Don't`,why:`The strip's tiles touch the swatches, rows sit 12 and 20 apart, the fold sits on the last row.`,notes:[x(`margins and tile sizes set in place, off the rhythm.`)],children:f(v,{title:`Polymer`,height:260,view:()=>p(`div`,{children:[f(ut,{}),f(`div`,{class:`msui-block`,style:`display: flex; gap: 2px;`,children:C.map(e=>f(`span`,{style:`width: 40px; height: 30px; background: ${e.colors[0]};`}))}),f(`div`,{style:`margin-top: 12px;`,children:O({color:A.color})}),f(`div`,{style:`margin-top: 20px;`,children:O({opacity:A.opacity})}),f(_,{title:`Spacefill options`,children:()=>O({sizeFactor:r.Numeric(1,{min:.1,max:3,step:.1},{label:`Size factor`})})})]})})})]})),z=E(()=>p(b,{children:[f(y,{kind:`Do`,why:`The title names the node (the component), its kind muted beside the eye; each value once, in its caption; the quick section, then every param as the regular form: a select per choice, its params button opening that choice's own params in place. Nothing hidden behind a fold of its own.`,children:(()=>{let e=w();return f(v,{title:`Polymer`,kind:`Representation`,actions:N,height:360,view:()=>f(P,{m:e})})})()}),f(y,{kind:`Don't`,why:`A title "Cartoon" over a Spacefill: the value told twice, once stale; the params hidden behind folds of their own ("Spacefill options"), in the accent, counting what did not change.`,notes:[x(`the fold headings colored with the accent.`)],children:f(v,{title:`Cartoon`,kind:`Representation`,actions:N,height:360,view:()=>p(h,{children:[f(lt,{m:w(`spacefill`,`uniform`)}),p(h,{gap:`sections`,children:[f(_,{title:f(`span`,{style:dt,children:`Spacefill options (3 at default)`}),children:()=>O(Ke(`spacefill`))}),f(_,{title:f(`span`,{style:dt,children:`Uniform options (12 at default)`}),children:()=>O(M)})]})]})})})]})),B=E(()=>p(b,{children:[f(y,{kind:`Do`,why:`The picked swatch has a thin ring, concentric with it; Apply is the only other accent.`,children:f(v,{title:`Color by`,height:240,view:()=>p(l,{children:[p(h,{children:[f(ct,{m:w(`cartoon`,`uniform`)}),O(A)]}),f(ge,{children:f(ye,{label:`Apply`,onApply:()=>{}})})]})})}),f(y,{kind:`Don't`,why:`A heavy accent box outweighs the swatches it marks; a count and a second button take the accent too.`,notes:[x(`the box around the picked swatch, the accent count, two primary buttons.`)],children:f(v,{title:`Color by`,height:240,view:()=>p(l,{children:[p(h,{children:[f(ut,{}),f(S,{children:p(`span`,{style:`display: flex; gap: var(--msui-space-1); align-items: center; min-height: var(--msui-header);`,children:[C.map(e=>f(`span`,{style:`width: 36px; height: var(--msui-row); border-radius: var(--msui-radius-sm); background: linear-gradient(90deg, ${e.colors.join(`, `)}, ${e.colors[0]}); ${e.value===`uniform`?`box-shadow: 0 0 0 2px var(--msui-surface), 0 0 0 5px var(--msui-accent);`:``}`})),f(`span`,{style:dt,children:`3 changed`})]})}),O(A)]}),f(ge,{children:p(`div`,{style:`display: flex; justify-content: end; gap: var(--msui-space-1); padding: var(--msui-space-1) var(--msui-inner);`,children:[f(d,{variant:`primary`,children:`Reset`}),f(d,{variant:`primary`,children:`Apply`})]})})]})})})]})),V=E(()=>p(b,{children:[f(y,{kind:`Do`,why:`Two words: a segmented picker; six sizes: a select; a range: slider and number; on/off: a labelled switch; a name: a text field.`,children:f(v,{title:`Export`,height:220,view:()=>p(h,{children:[f(S,{children:f(g,{options:[{value:`image`,label:`Image`},{value:`animation`,label:`Animation`}],value:`image`,"aria-label":`Export kind`})}),O({name:r.Text(`1cbs-polymer`),size:r.Select(`full-hd`,I),quality:r.Numeric(.9,{min:0,max:1,step:.01}),transparentBackground:r.Boolean(!1,{label:`Transparent background`})})]})})}),f(y,{kind:`Don't`,why:`Raw browser controls, unstyled and off the columns; six sizes crammed into a segmented picker that wants a select.`,notes:[x(`raw HTML input, select and checkbox, as a view would get them without the components.`)],children:f(v,{title:`Export`,height:220,view:()=>p(h,{children:[f(S,{children:f(g,{options:I.map(([e,t])=>({value:e,label:t})),value:`full-hd`,"aria-label":`Size`})}),p(`div`,{class:`msui-form`,children:[f(`span`,{class:`msui-label`,children:`Name`}),f(`input`,{type:`text`,value:`1cbs-polymer`}),f(`span`,{class:`msui-label`,children:`Size`}),f(`select`,{children:I.map(([e,t])=>f(`option`,{value:e,children:t}))}),f(`span`,{class:`msui-label`,children:`Transparent`}),f(`input`,{type:`checkbox`})]})]})})})]})),H=E(()=>p(b,{children:[f(y,{kind:`Do`,why:`The picked row is the selected state, nothing else; "Show all (41)" is a muted row like the others.`,notes:[Fe(`a picked and a hovered state on ViewRow (aria-selected), as the select's and the command menu's rows have.`)],children:f(v,{title:`Scene`,height:200,view:()=>f(Ye,{})})}),f(y,{kind:`Don't`,why:`An accent edge and a rounded box around the picked row: a second highlight; Show all as a boxed button.`,notes:[x(`the edge and the box around the row, the bordered button.`)],children:f(v,{title:`Scene`,height:200,view:()=>p(`div`,{role:`list`,"aria-label":`Scene`,children:[f(`div`,{style:`border: 1px solid var(--msui-accent); border-radius: var(--msui-radius-lg); box-shadow: inset 3px 0 0 var(--msui-accent);`,children:f(m,{icon:`structure`,label:`1CBS`,description:`3,624 atoms · 2 chains`,trailing:F()})}),f(m,{icon:`cartoon`,label:`Polymer`,description:`137 residues`,level:1,trailing:F()}),f(m,{icon:`ligand`,label:`Ligand`,description:`REA 200 | A`,level:1,trailing:F()}),f(`div`,{style:`padding: var(--msui-space-2) var(--msui-inner);`,children:f(`span`,{style:`display: inline-block; padding: 2px 8px; border: 1px solid var(--msui-line-strong); border-radius: var(--msui-radius-lg);`,children:`Show all (41)`})})]})})})]})),U=E(()=>p(b,{children:[f(y,{kind:`Do`,why:`Sections as wells (the default Expandable): a quiet surface each, a unit apart, nothing else boxed.`,children:f(v,{title:`Lighting`,height:240,view:()=>p(h,{gap:`sections`,children:[f(_,{title:`Light`,open:!0,children:()=>O({ambient:r.Numeric(.4,{min:0,max:1,step:.01}),key:r.Numeric(.6,{min:0,max:1,step:.01})})}),f(_,{title:`Shadows`,children:()=>O({shadows:r.Boolean(!1)})}),f(_,{title:`Outline`,children:()=>O({outline:r.Boolean(!0)})})]})})}),f(y,{kind:`Don't`,why:`Invented boxes: each section a bordered, filled card of its own making, one with a shadow as if it floated.`,notes:[x(`the borders, fills, radii and the shadow.`)],children:f(v,{title:`Lighting`,height:240,view:()=>p(h,{children:[p(`div`,{style:`padding: var(--msui-space-2) 0; border: 1px solid var(--msui-line-strong); border-radius: var(--msui-radius-lg); background: var(--msui-surface-raised); box-shadow: var(--msui-shadow-float);`,children:[f(pe,{children:`Light`}),O({ambient:r.Numeric(.4,{min:0,max:1,step:.01}),key:r.Numeric(.6,{min:0,max:1,step:.01})})]}),f(`div`,{style:`padding: var(--msui-space-2) 0; border: 1px solid var(--msui-line-strong); border-radius: var(--msui-radius-lg); background: var(--msui-surface-raised);`,children:O({shadows:r.Boolean(!1),outline:r.Boolean(!0)})})]})})})]})),W=E(()=>p(b,{children:[f(y,{kind:`Do`,why:`16 px object icons; "8 residues", "3,624 atoms"; a verb on the button; Mol* words.`,children:f(v,{title:`Selection`,height:180,view:()=>p(h,{children:[p(`div`,{role:`list`,"aria-label":`Selected`,children:[f(m,{icon:`structure`,label:`1CBS`,description:`3,624 atoms · 2 chains`}),f(m,{icon:`cartoon`,label:`A 12–19`,description:`8 residues · 64 atoms`,level:1}),f(m,{icon:`ligand`,label:`REA 200 | A`,description:`1 residue · 22 atoms`,level:1})]}),f(de,{action:f(d,{children:`Make a component`}),children:`Keep these atoms as a component of 1CBS.`})]})})}),f(y,{kind:`Don't`,why:`Icons at three sizes, Title Case, no separators, implementation words, a button that says nothing.`,notes:[`Built from the same components, given the wrong sizes and words.`],children:f(v,{title:`Selection Summary`,height:180,view:()=>p(h,{children:[p(`div`,{role:`list`,"aria-label":`Selected`,children:[f(m,{icon:f(u,{name:`structure`,size:20}),label:`1CBS`,description:`3624 Atoms, 2 Chains`}),f(m,{icon:f(u,{name:`cartoon`,size:12}),label:`Cell 3 (Transform)`,description:`8 Residues`,level:1}),f(m,{icon:`ligand`,label:`REA/200/A`,description:`1 Residue`,level:1})]}),f(de,{action:f(d,{children:`Submit`}),children:`Create Component From Selection.`})]})})})]})),G=E(()=>p(b,{children:[f(y,{kind:`Do`,why:`Empty says what goes here and how; loading is a skeleton in place; an error is a line with what to do.`,children:f(v,{title:`Selection`,height:300,view:()=>p(h,{children:[f(pe,{children:`Empty`}),f(de,{action:f(d,{children:`Turn on Select mode`}),children:`Nothing selected. Turn on Select mode or type a target.`}),f(pe,{children:`Loading`}),f(Me,{label:`Loading the entities`,children:f(je,{count:2})}),f(pe,{children:`Error`}),f(he,{action:f(d,{variant:`ghost`,size:`xs`,children:`Open the Log`}),children:`1abc.cif: line 12 is not mmCIF.`})]})})}),f(y,{kind:`Don't`,why:`A centred line in a void, a spinner without words, an error box that says nothing to do.`,notes:[x(`the void, the spinner and the boxed error.`)],children:f(v,{title:`Selection`,height:300,view:()=>p(`div`,{style:`display: grid; grid-template-rows: 1fr auto auto; height: 250px; justify-items: center; align-items: center; gap: var(--msui-space-2);`,children:[f(`span`,{style:`color: var(--msui-text-subtle);`,children:`No data`}),f(u,{name:`loader-circle`,size:20}),f(`div`,{style:`padding: var(--msui-space-2); border-radius: var(--msui-radius-lg); background: var(--msui-danger); color: white;`,children:`Error: undefined`})]})})})]})),K=E(()=>p(b,{children:[f(y,{kind:`Do`,why:`At 180 px, a docked group's least: the title keeps its room and the kind word goes; labels take at most 40% and fade; the type strip steps down to md (five lg segments do not fit); the swatches wrap by whole tiles; a long name fades.`,notes:[`The narrow form: under about 120 px of value column the labels go over their values (a switch stays beside its label), and a slider narrower than about 120 px drops its track and keeps the number.`],children:(()=>{let e=w();return f(v,{title:`Polymer`,actions:()=>f(d,{variant:`ghost`,size:`sm`,icon:f(u,{name:`eye`}),title:`Hide`}),width:180,height:440,view:()=>p(h,{children:[f(P,{m:e,narrow:!0}),f(`div`,{role:`list`,"aria-label":`Scene`,children:f(m,{icon:`structure`,label:`Cellular retinoic acid-binding protein`,description:`3,624 atoms`})})]})})})()}),f(y,{kind:`Don't`,why:`Text scaled down to fit, a strip of fixed width running past the edge.`,notes:[x(`the 9 px type and the fixed-width strip.`)],children:f(v,{title:`Polymer`,width:180,height:280,view:()=>p(`div`,{style:`font-size: 9px; line-height: 12px;`,children:[f(`div`,{class:`msui-block`,style:`display: flex; gap: 2px; width: 240px;`,children:C.map(e=>f(`span`,{style:`flex: none; width: 44px; height: 24px; background: ${e.colors[0]};`}))}),f(`div`,{style:`padding: var(--msui-space-1) var(--msui-inner); white-space: nowrap;`,children:`Cellular retinoic acid-binding protein · 3,624 atoms`})]})})})]})),ft=()=>p(h,{children:[f(S,{children:f(Ee,{options:C,value:`secondary-structure`,"aria-label":`Color theme`})}),f(`div`,{role:`list`,"aria-label":`Scene`,children:f(m,{icon:`structure`,label:`1CBS`,description:`3,624 atoms`,trailing:F()})})]}),q=E(()=>p(b,{children:[f(y,{kind:`Do`,why:`The same panel in light and dark from the tokens alone; the swatches keep their colors, a thin edge on each.`,children:p(`div`,{style:`display: flex; gap: var(--msui-space-1);`,children:[f(v,{title:`Light`,theme:`light`,width:168,height:140,view:ft}),f(v,{title:`Dark`,theme:`dark`,width:168,height:140,view:ft})]})}),f(y,{kind:`Don't`,why:`Hard-coded white and grey: a glaring block in dark, and the white swatch vanishes on the white surface.`,notes:[x(`a hex background and text color, swatches without an edge.`)],children:f(v,{title:`Colors`,height:140,view:()=>p(`div`,{style:`display: grid; gap: var(--msui-space-2); padding: var(--msui-space-2) var(--msui-inner); background: #ffffff; color: #333333;`,children:[f(`div`,{style:`display: flex; gap: var(--msui-space-1);`,children:C.map(e=>f(`span`,{style:`width: 36px; height: 24px; background: ${e.colors[e.colors.length-1]};`}))}),f(`span`,{children:`1CBS · 3,624 atoms`})]})})})]})),pt=`display: grid; gap: var(--msui-space-2); align-content: start;`,mt=`margin: 0; max-width: 340px; color: var(--msui-text-muted); font-size: var(--msui-text-xs); line-height: var(--msui-leading-xs);`,J=E(()=>{let e=w();return f(T,{notes:[`The title is the node the inspector is for (the component), its kind muted beside the eye; each value shows once, in its caption. Pick a shortcut or open a select: both set the same field, and the caption follows. A select lists every choice; the shortcuts are the common ones. The params button beside a select opens that choice's params in place.`,"Opacity and size show their number with its unit (the form's `units`)."],children:f(v,{title:`Polymer`,kind:`Representation`,actions:N,height:420,view:()=>f(P,{m:e})})})}),Y=E(()=>f(T,{notes:[`From the top: picked (the selected state), hovered (the hover step), hidden (the eye off), a long name fading (hover it for the whole name).`,Fe(`a picked and a hovered state on ViewRow, as the select's and the command menu's rows have.`)],children:f(v,{title:`Scene`,height:200,view:Ye})})),X=E(()=>f(T,{notes:[`The title is the selection in Mol* words; Focus and the menu are the header's actions; one muted line per structure.`,Fe(`a subtitle under the view's title.`)],children:f(v,{title:`8 residues · 64 atoms`,actions:()=>p(l,{children:[f(d,{variant:`ghost`,size:`sm`,icon:f(u,{name:`locate`}),title:`Focus`}),f(d,{variant:`ghost`,size:`sm`,icon:f(u,{name:`ellipsis`}),title:`More`})]}),height:380,view:()=>p(l,{children:[p(h,{children:[f(Ie,{children:`1CBS A 12–19`}),p(h,{gap:`sections`,children:[f(_,{title:`Color, transparency, glow`,open:!0,children:()=>O({color:r.Color(s(15149450)),transparency:r.Numeric(0,{min:0,max:1,step:.01}),glow:r.Boolean(!1)})}),f(_,{title:`Show as`,children:()=>f(ut,{value:`ball-and-stick`})}),f(_,{title:`Make a component`,children:()=>O({name:r.Text(`A 12–19`)})}),f(_,{title:`Measure and label`,children:()=>O({label:r.Boolean(!0)})}),f(_,{title:`Clipping`,children:()=>O({clip:r.Boolean(!1)})}),f(_,{title:`Superpose`,children:()=>O({onto:r.Select(`1cbs`,[[`1cbs`,`1CBS`]])})})]})]}),f(ge,{children:f(ye,{label:`Apply`,onApply:()=>{}})})]})})})),Z=E(()=>f(T,{notes:[`Left: Auto-crop on (the default for Image): the dashed box fitted to the content with a small margin once the preview settles; the footer reads the cropped size. Right: after a drag of the box's edge: a manual crop, Auto-crop off; a press puts the box back on the content.`,`Drag the handle on the box's right edge, or press Auto-crop. The canvas draws the frame's outline meanwhile (not shown here).`,`The section is a well with its footer inside (Expandable's footer: set defaults, the size, Copy, Download). The preview (the frame, the crop box, Auto-crop) is the export view's own, drawn here by the page.`],children:p(`div`,{style:`display: flex; flex-wrap: wrap; gap: var(--msui-space-5);`,children:[f(Xe,{auto:!0}),f(Xe,{auto:!1})]})})),Q=[[`atom`,`Atom`,`pick-atom`],[`residue`,`Residue`,`pick-residue`],[`chain`,`Chain`,`pick-chain`],[`entity`,`Entity`,`pick-entity`],[`model`,`Model`,`pick-model`],[`operator`,`Operator`,`layers`],[`structure`,`Structure`,`structure`]],$=E(()=>f(T,{notes:[`One pill at the canvas's bottom right: icon buttons (32 px, 16 px icons), groups told apart by hairlines, raised and shadowed because it floats over the canvas. A corner mark: a press runs the button, hover (or ↑) opens its menu.`,`The picking level: seven levels with their icons, the current one in the picked state, then "All instances". Hover the select button to open it again.`,"The picking level is a badge on the select button's corner (Toolbar's `badge`); a press held, or on the badge or a corner mark, opens a button's menu."],children:f(`div`,{ref:e=>ie(we(e)),style:`display: flex; align-items: flex-end; justify-content: flex-end; width: 560px; max-width: 100%; height: 400px; padding: var(--msui-space-3); border-radius: var(--msui-radius-lg); background: radial-gradient(circle at 40% 40%, #7570b3 0 10%, transparent 10.5%), radial-gradient(circle at 48% 50%, #1b9e77 0 14%, transparent 14.5%), #20242b;`,"data-msui-theme":`dark`,children:f(`div`,{ref:e=>{setTimeout(()=>{let t=e.querySelector(`[data-tip^="Select"], [aria-label^="Select"]`);t?.focus(),t?.dispatchEvent(new KeyboardEvent(`keydown`,{key:`ArrowUp`,bubbles:!0}))},300)},children:f(Ce,{groups:Qe(),grouping:`separators`,elevated:!0,menuSide:`above`,"aria-label":`Canvas tools`})})})})),ht=[`LabelsDoDont`,`SpacingDoDont`,`HierarchyDoDont`,`EmphasisDoDont`,`ControlsDoDont`,`RowsDoDont`,`SurfacesDoDont`,`WordsDoDont`,`StatesDoDont`,`DensityDoDont`,`ThemesDoDont`,`Inspector`,`SceneRow`,`SelectionSummary`,`ExportTop`,`CanvasToolbar`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`live(() => <Pair>
    <Side kind="Do" why={'The title names the node; a strip\\'s caption names its current value ("Type Cartoon"): a label that says something. The icons and swatches carry none of their own; the sliders and the full form\\'s selects have their labels.'}>
      {(() => {
      const m = inspectorModel();
      return <Panel title="Polymer" kind="Representation" actions={eye} height={320} view={() => <InspectorBody m={m} />} />;
    })()}
    </Side>
    <Side kind="Don't" why={'A label on every row: "Show as" and "Color" repeat what the icons and swatches show, "Value" names nothing; the icons are the only way to the type, so the other ten types have none.'}>
      <Panel title="Polymer" height={320} view={() => <ViewStack>
            <div class="msui-form">
              <span class="msui-label">Show as</span>
              <Segmented options={reprTypes} value="cartoon" iconOnly size="sm" aria-label="Show as" />
            </div>
            <div class="msui-form">
              <span class="msui-label">Color</span>
              <span style="color: var(--msui-text-muted);">
                {Themes.map(t => <span style={\`display: inline-block; width: 18px; height: 16px; margin-inline-end: 2px; background: \${t.colors[0]};\`} />)}
              </span>
            </div>
            {form({
        value: PD.Color(grey),
        opacity: colorAndOpacity.opacity
      })}
          </ViewStack>} />
    </Side>
  </Pair>)`,...L.parameters?.docs?.source},description:{story:`B1: a label only where the control's content does not say what it is.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`live(() => <Pair>
    <Side kind="Do" why="A caption and its strip a unit apart; two units between the strips and to the sliders; the sliders a row apart.">
      <Panel title="Polymer" height={260} view={() => <QuickSection m={inspectorModel()} />} />
    </Side>
    <Side kind="Don't" why="The strip's tiles touch the swatches, rows sit 12 and 20 apart, the fold sits on the last row." notes={[handStyled('margins and tile sizes set in place, off the rhythm.')]}>
      <Panel title="Polymer" height={260} view={() => <div>
            <TypeStrip />
            <div class="msui-block" style="display: flex; gap: 2px;">
              {Themes.map(t => <span style={\`width: 40px; height: 30px; background: \${t.colors[0]};\`} />)}
            </div>
            <div style="margin-top: 12px;">{form({
          color: colorAndOpacity.color
        })}</div>
            <div style="margin-top: 20px;">{form({
          opacity: colorAndOpacity.opacity
        })}</div>
            <Expandable title="Spacefill options">
              {() => form({
          sizeFactor: PD.Numeric(1, {
            min: 0.1,
            max: 3,
            step: 0.1
          }, {
            label: 'Size factor'
          })
        })}
            </Expandable>
          </div>} />
    </Side>
  </Pair>)`,...R.parameters?.docs?.source},description:{story:`B2: the grid, the rhythm, and nothing touching.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`live(() => <Pair>
    <Side kind="Do" why="The title names the node (the component), its kind muted beside the eye; each value once, in its caption; the quick section, then every param as the regular form: a select per choice, its params button opening that choice's own params in place. Nothing hidden behind a fold of its own.">
      {(() => {
      const m = inspectorModel();
      return <Panel title="Polymer" kind="Representation" actions={eye} height={360} view={() => <InspectorBody m={m} />} />;
    })()}
    </Side>
    <Side kind="Don't" why={'A title "Cartoon" over a Spacefill: the value told twice, once stale; the params hidden behind folds of their own ("Spacefill options"), in the accent, counting what did not change.'} notes={[handStyled('the fold headings colored with the accent.')]}>
      <Panel title="Cartoon" kind="Representation" actions={eye} height={360} view={() => <ViewStack>
            <QuickSection m={inspectorModel('spacefill', 'uniform')} />
            <ViewStack gap="sections">
              <Expandable title={<span style={accentText}>Spacefill options (3 at default)</span>}>
                {() => form(typeParams('spacefill'))}
              </Expandable>
              <Expandable title={<span style={accentText}>Uniform options (12 at default)</span>}>
                {() => form(tone)}
              </Expandable>
            </ViewStack>
          </ViewStack>} />
    </Side>
  </Pair>)`,...z.parameters?.docs?.source},description:{story:`B3: the title says what the thing is now; the params as the default form draws them; folds neutral.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`live(() => <Pair>
    <Side kind="Do" why="The picked swatch has a thin ring, concentric with it; Apply is the only other accent.">
      <Panel title="Color by" height={240} view={() => <>
            <ViewStack>
              <ThemeQuick m={inspectorModel('cartoon', 'uniform')} />
              {form(colorAndOpacity)}
            </ViewStack>
            <ViewFooter>
              <ActionFooter label="Apply" onApply={() => {}} />
            </ViewFooter>
          </>} />
    </Side>
    <Side kind="Don't" why="A heavy accent box outweighs the swatches it marks; a count and a second button take the accent too." notes={[handStyled('the box around the picked swatch, the accent count, two primary buttons.')]}>
      <Panel title="Color by" height={240} view={() => <>
            <ViewStack>
              <TypeStrip />
              <FullRow>
                <span style="display: flex; gap: var(--msui-space-1); align-items: center; min-height: var(--msui-header);">
                  {Themes.map(t => <span style={\`width: 36px; height: var(--msui-row); border-radius: var(--msui-radius-sm); background: linear-gradient(90deg, \${t.colors.join(', ')}, \${t.colors[0]}); \${t.value === 'uniform' ? 'box-shadow: 0 0 0 2px var(--msui-surface), 0 0 0 5px var(--msui-accent);' : ''}\`} />)}
                  <span style={accentText}>3 changed</span>
                </span>
              </FullRow>
              {form(colorAndOpacity)}
            </ViewStack>
            <ViewFooter>
              <div style="display: flex; justify-content: end; gap: var(--msui-space-1); padding: var(--msui-space-1) var(--msui-inner);">
                <Button variant="primary">Reset</Button>
                <Button variant="primary">Apply</Button>
              </div>
            </ViewFooter>
          </>} />
    </Side>
  </Pair>)`,...B.parameters?.docs?.source},description:{story:`B4: one accent per surface, for the primary action and the picked thing.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`live(() => <Pair>
    <Side kind="Do" why="Two words: a segmented picker; six sizes: a select; a range: slider and number; on/off: a labelled switch; a name: a text field.">
      <Panel title="Export" height={220} view={() => <ViewStack>
            <FullRow>
              <Segmented options={[{
          value: 'image',
          label: 'Image'
        }, {
          value: 'animation',
          label: 'Animation'
        }]} value="image" aria-label="Export kind" />
            </FullRow>
            {form({
        name: PD.Text('1cbs-polymer'),
        size: PD.Select('full-hd', sizes),
        quality: PD.Numeric(0.9, {
          min: 0,
          max: 1,
          step: 0.01
        }),
        transparentBackground: PD.Boolean(false, {
          label: 'Transparent background'
        })
      })}
          </ViewStack>} />
    </Side>
    <Side kind="Don't" why="Raw browser controls, unstyled and off the columns; six sizes crammed into a segmented picker that wants a select." notes={[handStyled('raw HTML input, select and checkbox, as a view would get them without the components.')]}>
      <Panel title="Export" height={220} view={() => <ViewStack>
            <FullRow>
              <Segmented options={sizes.map(([value, label]) => ({
          value,
          label
        }))} value="full-hd" aria-label="Size" />
            </FullRow>
            <div class="msui-form">
              <span class="msui-label">Name</span>
              <input type="text" value="1cbs-polymer" />
              <span class="msui-label">Size</span>
              <select>
                {sizes.map(([v, l]) => <option value={v}>{l}</option>)}
              </select>
              <span class="msui-label">Transparent</span>
              <input type="checkbox" />
            </div>
          </ViewStack>} />
    </Side>
  </Pair>)`,...V.parameters?.docs?.source},description:{story:"B5: only `@molstar/ui`'s controls, the one that fits the param.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`live(() => <Pair>
    <Side kind="Do" why={'The picked row is the selected state, nothing else; "Show all (41)" is a muted row like the others.'} notes={[proposed("a picked and a hovered state on ViewRow (aria-selected), as the select's and the command menu's rows have.")]}>
      <Panel title="Scene" height={200} view={() => <SceneRows />} />
    </Side>
    <Side kind="Don't" why="An accent edge and a rounded box around the picked row: a second highlight; Show all as a boxed button." notes={[handStyled('the edge and the box around the row, the bordered button.')]}>
      <Panel title="Scene" height={200} view={() => <div role="list" aria-label="Scene">
            <div style="border: 1px solid var(--msui-accent); border-radius: var(--msui-radius-lg); box-shadow: inset 3px 0 0 var(--msui-accent);">
              <ViewRow icon="structure" label="1CBS" description="3,624 atoms · 2 chains" trailing={rowActions()} />
            </div>
            <ViewRow icon="cartoon" label="Polymer" description="137 residues" level={1} trailing={rowActions()} />
            <ViewRow icon="ligand" label="Ligand" description="REA 200 | A" level={1} trailing={rowActions()} />
            <div style="padding: var(--msui-space-2) var(--msui-inner);">
              <span style="display: inline-block; padding: 2px 8px; border: 1px solid var(--msui-line-strong); border-radius: var(--msui-radius-lg);">
                Show all (41)
              </span>
            </div>
          </div>} />
    </Side>
  </Pair>)`,...H.parameters?.docs?.source},description:{story:"B6: rows are `@molstar/ui`'s rows, picked by the selected state alone.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`live(() => <Pair>
    <Side kind="Do" why="Sections as wells (the default Expandable): a quiet surface each, a unit apart, nothing else boxed.">
      <Panel title="Lighting" height={240} view={() => <ViewStack gap="sections">
            <Expandable title="Light" open>
              {() => form({
          ambient: PD.Numeric(0.4, {
            min: 0,
            max: 1,
            step: 0.01
          }),
          key: PD.Numeric(0.6, {
            min: 0,
            max: 1,
            step: 0.01
          })
        })}
            </Expandable>
            <Expandable title="Shadows">{() => form({
          shadows: PD.Boolean(false)
        })}</Expandable>
            <Expandable title="Outline">{() => form({
          outline: PD.Boolean(true)
        })}</Expandable>
          </ViewStack>} />
    </Side>
    <Side kind="Don't" why="Invented boxes: each section a bordered, filled card of its own making, one with a shadow as if it floated." notes={[handStyled('the borders, fills, radii and the shadow.')]}>
      <Panel title="Lighting" height={240} view={() => <ViewStack>
            <div style="padding: var(--msui-space-2) 0; border: 1px solid var(--msui-line-strong); border-radius: var(--msui-radius-lg); background: var(--msui-surface-raised); box-shadow: var(--msui-shadow-float);">
              <ViewHeading>Light</ViewHeading>
              {form({
          ambient: PD.Numeric(0.4, {
            min: 0,
            max: 1,
            step: 0.01
          }),
          key: PD.Numeric(0.6, {
            min: 0,
            max: 1,
            step: 0.01
          })
        })}
            </div>
            <div style="padding: var(--msui-space-2) 0; border: 1px solid var(--msui-line-strong); border-radius: var(--msui-radius-lg); background: var(--msui-surface-raised);">
              {form({
          shadows: PD.Boolean(false),
          outline: PD.Boolean(true)
        })}
            </div>
          </ViewStack>} />
    </Side>
  </Pair>)`,...U.parameters?.docs?.source},description:{story:`B7: docked panels are flat; only what floats is rounded and elevated.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`live(() => <Pair>
    <Side kind="Do" why={'16 px object icons; "8 residues", "3,624 atoms"; a verb on the button; Mol* words.'}>
      <Panel title="Selection" height={180} view={() => <ViewStack>
            <div role="list" aria-label="Selected">
              <ViewRow icon="structure" label="1CBS" description="3,624 atoms · 2 chains" />
              <ViewRow icon="cartoon" label="A 12–19" description="8 residues · 64 atoms" level={1} />
              <ViewRow icon="ligand" label="REA 200 | A" description="1 residue · 22 atoms" level={1} />
            </div>
            <ViewEmpty action={<Button>Make a component</Button>}>Keep these atoms as a component of 1CBS.</ViewEmpty>
          </ViewStack>} />
    </Side>
    <Side kind="Don't" why="Icons at three sizes, Title Case, no separators, implementation words, a button that says nothing." notes={['Built from the same components, given the wrong sizes and words.']}>
      <Panel title="Selection Summary" height={180} view={() => <ViewStack>
            <div role="list" aria-label="Selected">
              <ViewRow icon={<Icon name="structure" size={20} />} label="1CBS" description="3624 Atoms, 2 Chains" />
              <ViewRow icon={<Icon name="cartoon" size={12} />} label="Cell 3 (Transform)" description="8 Residues" level={1} />
              <ViewRow icon="ligand" label="REA/200/A" description="1 Residue" level={1} />
            </div>
            <ViewEmpty action={<Button>Submit</Button>}>Create Component From Selection.</ViewEmpty>
          </ViewStack>} />
    </Side>
  </Pair>)`,...W.parameters?.docs?.source},description:{story:`B8: one icon set at its role's size; sentence case, verbs on buttons, numbers with units and separators.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`live(() => <Pair>
    <Side kind="Do" why="Empty says what goes here and how; loading is a skeleton in place; an error is a line with what to do.">
      <Panel title="Selection" height={300} view={() => <ViewStack>
            <ViewHeading>Empty</ViewHeading>
            <ViewEmpty action={<Button>Turn on Select mode</Button>}>
              Nothing selected. Turn on Select mode or type a target.
            </ViewEmpty>
            <ViewHeading>Loading</ViewHeading>
            <Loading label="Loading the entities">
              <SkeletonRows count={2} />
            </Loading>
            <ViewHeading>Error</ViewHeading>
            <ViewError action={<Button variant="ghost" size="xs">
                  Open the Log
                </Button>}>
              1abc.cif: line 12 is not mmCIF.
            </ViewError>
          </ViewStack>} />
    </Side>
    <Side kind="Don't" why="A centred line in a void, a spinner without words, an error box that says nothing to do." notes={[handStyled('the void, the spinner and the boxed error.')]}>
      <Panel title="Selection" height={300} view={() => <div style="display: grid; grid-template-rows: 1fr auto auto; height: 250px; justify-items: center; align-items: center; gap: var(--msui-space-2);">
            <span style="color: var(--msui-text-subtle);">No data</span>
            <Icon name="loader-circle" size={20} />
            <div style="padding: var(--msui-space-2); border-radius: var(--msui-radius-lg); background: var(--msui-danger); color: white;">
              Error: undefined
            </div>
          </div>} />
    </Side>
  </Pair>)`,...G.parameters?.docs?.source},description:{story:`B9: empty, loading and error, each drawn.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`live(() => <Pair>
    <Side kind="Do" why="At 180 px, a docked group's least: the title keeps its room and the kind word goes; labels take at most 40% and fade; the type strip steps down to md (five lg segments do not fit); the swatches wrap by whole tiles; a long name fades." notes={['The narrow form: under about 120 px of value column the labels go over their values (a switch stays beside its label), and a slider narrower than about 120 px drops its track and keeps the number.']}>
      {(() => {
      const m = inspectorModel();
      return <Panel title="Polymer" actions={() => <Button variant="ghost" size="sm" icon={<Icon name="eye" />} title="Hide" />} width={180} height={440} view={() => <ViewStack>
                <InspectorBody m={m} narrow />
                <div role="list" aria-label="Scene">
                  <ViewRow icon="structure" label="Cellular retinoic acid-binding protein" description="3,624 atoms" />
                </div>
              </ViewStack>} />;
    })()}
    </Side>
    <Side kind="Don't" why="Text scaled down to fit, a strip of fixed width running past the edge." notes={[handStyled('the 9 px type and the fixed-width strip.')]}>
      <Panel title="Polymer" width={180} height={280} view={() => <div style="font-size: 9px; line-height: 12px;">
            <div class="msui-block" style="display: flex; gap: 2px; width: 240px;">
              {Themes.map(t => <span style={\`flex: none; width: 44px; height: 24px; background: \${t.colors[0]};\`} />)}
            </div>
            <div style="padding: var(--msui-space-1) var(--msui-inner); white-space: nowrap;">
              Cellular retinoic acid-binding protein · 3,624 atoms
            </div>
          </div>} />
    </Side>
  </Pair>)`,...K.parameters?.docs?.source},description:{story:`B10: one density; the narrowest width keeps every rule.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`live(() => <Pair>
    <Side kind="Do" why="The same panel in light and dark from the tokens alone; the swatches keep their colors, a thin edge on each.">
      <div style="display: flex; gap: var(--msui-space-1);">
        <Panel title="Light" theme="light" width={168} height={140} view={ThemedContent} />
        <Panel title="Dark" theme="dark" width={168} height={140} view={ThemedContent} />
      </div>
    </Side>
    <Side kind="Don't" why="Hard-coded white and grey: a glaring block in dark, and the white swatch vanishes on the white surface." notes={[handStyled('a hex background and text color, swatches without an edge.')]}>
      <Panel title="Colors" height={140} view={() => <div style="display: grid; gap: var(--msui-space-2); padding: var(--msui-space-2) var(--msui-inner); background: #ffffff; color: #333333;">
            <div style="display: flex; gap: var(--msui-space-1);">
              {Themes.map(t => <span style={\`width: 36px; height: 24px; background: \${t.colors[t.colors.length - 1]};\`} />)}
            </div>
            <span>1CBS · 3,624 atoms</span>
          </div>} />
    </Side>
  </Pair>)`,...q.parameters?.docs?.source},description:{story:`B11: light, dark and contrast from the tokens; data colors unchanged.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`live(() => {
  const m = inspectorModel();
  return <Example notes={["The title is the node the inspector is for (the component), its kind muted beside the eye; each value shows once, in its caption. Pick a shortcut or open a select: both set the same field, and the caption follows. A select lists every choice; the shortcuts are the common ones. The params button beside a select opens that choice's params in place.", "Opacity and size show their number with its unit (the form's \`units\`)."]}>
      <Panel title="Polymer" kind="Representation" actions={eye} height={420} view={() => <InspectorBody m={m} />} />
    </Example>;
})`,...J.parameters?.docs?.source},description:{story:`The inspector, redone: the representation's title and kind, the quick section, every param as the regular form.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`live(() => <Example notes={['From the top: picked (the selected state), hovered (the hover step), hidden (the eye off), a long name fading (hover it for the whole name).', proposed("a picked and a hovered state on ViewRow, as the select's and the command menu's rows have.")]}>
    <Panel title="Scene" height={200} view={SceneRows} />
  </Example>)`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`live(() => <Example notes={["The title is the selection in Mol* words; Focus and the menu are the header's actions; one muted line per structure.", proposed("a subtitle under the view's title.")]}>
    <Panel title="8 residues · 64 atoms" actions={() => <>
          <Button variant="ghost" size="sm" icon={<Icon name="locate" />} title="Focus" />
          <Button variant="ghost" size="sm" icon={<Icon name="ellipsis" />} title="More" />
        </>} height={380} view={() => <>
          <ViewStack>
            <Subtitle>1CBS A 12–19</Subtitle>
            <ViewStack gap="sections">
              <Expandable title="Color, transparency, glow" open>
                {() => form({
            color: PD.Color(Color(0xe7298a)),
            transparency: PD.Numeric(0, {
              min: 0,
              max: 1,
              step: 0.01
            }),
            glow: PD.Boolean(false)
          })}
              </Expandable>
              <Expandable title="Show as">{() => <TypeStrip value="ball-and-stick" />}</Expandable>
              <Expandable title="Make a component">{() => form({
            name: PD.Text('A 12–19')
          })}</Expandable>
              <Expandable title="Measure and label">{() => form({
            label: PD.Boolean(true)
          })}</Expandable>
              <Expandable title="Clipping">{() => form({
            clip: PD.Boolean(false)
          })}</Expandable>
              <Expandable title="Superpose">{() => form({
            onto: PD.Select('1cbs', [['1cbs', '1CBS']])
          })}</Expandable>
            </ViewStack>
          </ViewStack>
          <ViewFooter>
            <ActionFooter label="Apply" onApply={() => {}} />
          </ViewFooter>
        </>} />
  </Example>)`,...X.parameters?.docs?.source},description:{story:`The selection summary with its folded action sections; one open, its Apply the only accent.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`live(() => <Example notes={["Left: Auto-crop on (the default for Image): the dashed box fitted to the content with a small margin once the preview settles; the footer reads the cropped size. Right: after a drag of the box's edge: a manual crop, Auto-crop off; a press puts the box back on the content.", "Drag the handle on the box's right edge, or press Auto-crop. The canvas draws the frame's outline meanwhile (not shown here).", "The section is a well with its footer inside (Expandable's footer: set defaults, the size, Copy, Download). The preview (the frame, the crop box, Auto-crop) is the export view's own, drawn here by the page."]}>
    <div style="display: flex; flex-wrap: wrap; gap: var(--msui-space-5);">
      <ExportCard auto />
      <ExportCard auto={false} />
    </div>
  </Example>)`,...Z.parameters?.docs?.source},description:{story:`The export card: Image | Animation at full width, the frame previewed with Auto-crop on, and after a drag.`,...Z.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`live(() => <Example notes={["One pill at the canvas's bottom right: icon buttons (32 px, 16 px icons), groups told apart by hairlines, raised and shadowed because it floats over the canvas. A corner mark: a press runs the button, hover (or ↑) opens its menu.", 'The picking level: seven levels with their icons, the current one in the picked state, then "All instances". Hover the select button to open it again.', "The picking level is a badge on the select button's corner (Toolbar's \`badge\`); a press held, or on the badge or a corner mark, opens a button's menu."]}>
    <div ref={(el: HTMLElement) => onCleanup(installTooltips(el))} style="display: flex; align-items: flex-end; justify-content: flex-end; width: 560px; max-width: 100%; height: 400px; padding: var(--msui-space-3); border-radius: var(--msui-radius-lg); background: radial-gradient(circle at 40% 40%, #7570b3 0 10%, transparent 10.5%), radial-gradient(circle at 48% 50%, #1b9e77 0 14%, transparent 14.5%), #20242b;" data-msui-theme="dark">
      <div ref={(el: HTMLElement) => {
      // The picking level's menu, open as the page loads (the example's point); it closes on a pointer leave.
      setTimeout(() => {
        const button = el.querySelector<HTMLElement>('[data-tip^="Select"], [aria-label^="Select"]');
        button?.focus();
        button?.dispatchEvent(new KeyboardEvent('keydown', {
          key: 'ArrowUp',
          bubbles: true
        }));
      }, 300);
    }}>
        <Toolbar groups={canvasToolbar()} grouping="separators" elevated menuSide="above" aria-label="Canvas tools" />
      </div>
    </div>
  </Example>)`,...$.parameters?.docs?.source},description:{story:`The canvas toolbar: one compact floating pill, hairlines between its groups, the picking level's menu open.`,...$.parameters?.docs?.description}}}})))()}export{gt as _,Z as a,L as c,X as d,R as f,W as g,q as h,B as i,H as l,U as m,V as n,z as o,G as p,K as r,J as s,$ as t,Y as u,Ge as v};