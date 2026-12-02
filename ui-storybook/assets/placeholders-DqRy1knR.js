import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{A as t,P as n,S as r,n as i,r as a,s as o}from"./registry-CwTs2_wf.js";import{n as s,r as c,t as l}from"./jsx-runtime-DeFC4CPr.js";var u;function d(){return(d=e((()=>{a(),u={band:`msui-stage-placeholders-band`,boxes:`msui-stage-placeholders-boxes`,canvas:`msui-stage-placeholders-canvas`,column:`msui-stage-placeholders-column`,letters:`msui-stage-placeholders-letters`,residues:`msui-stage-placeholders-residues`,ruler:`msui-stage-placeholders-ruler`,selection:`msui-stage-placeholders-selection`,structure:`msui-stage-placeholders-structure`},i(`stage/placeholders.module.css`,`@layer msui.components {
.msui-stage-placeholders-canvas {
  position: absolute;
  inset: 0;
}

.msui-stage-placeholders-structure {
  width: 100%;
  height: 100%;
  display: block;
}

.msui-stage-placeholders-band {
  padding: var(--msui-space-1) var(--msui-space-2) 0;
  scrollbar-width: thin;
  overflow: auto hidden;
}

.msui-stage-placeholders-residues {
  font-family: var(--msui-font-mono);
  font-size: var(--msui-text-xs);
  display: block;
}

.msui-stage-placeholders-ruler {
  fill: var(--msui-text-subtle);
  stroke: var(--msui-line-strong);
  text-anchor: middle;

  & text {
    stroke: none;
  }
}

.msui-stage-placeholders-boxes rect {
  fill: color-mix(in oklab, var(--msui-text) 8%, transparent);

  &[data-kind="hydrophobic"] {
    fill: color-mix(in oklab, var(--msui-warning) 22%, transparent);
  }

  &[data-kind="positive"] {
    fill: color-mix(in oklab, var(--msui-info) 26%, transparent);
  }

  &[data-kind="negative"] {
    fill: color-mix(in oklab, var(--msui-danger) 24%, transparent);
  }

  &[data-kind="polar"] {
    fill: color-mix(in oklab, var(--msui-success) 22%, transparent);
  }
}

.msui-stage-placeholders-letters {
  fill: var(--msui-text);
  dominant-baseline: central;
  text-anchor: middle;
  pointer-events: none;
}

.msui-stage-placeholders-selection {
  fill: none;
  stroke: var(--msui-accent);
  stroke-width: 2px;
}

.msui-stage-placeholders-column {
  fill: color-mix(in oklab, var(--msui-text) 12%, transparent);
  pointer-events: none;
  visibility: hidden;

  &[data-shown] {
    visibility: visible;
  }
}
}
`)})))()}function f(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function p(){if(T)return T;let e=f(1),t=[],n=[[-9,3,0],[9,5,-2],[1,-11,3]];for(let r=0;r<b;r++){let[i,a,o]=n[r],s=i+(e()-.5)*6,c=a+(e()-.5)*6,l=o+(e()-.5)*6,u=e()-.5,d=e()-.5,f=e()-.5;for(let n=0;n<x;n++){u+=(e()-.5)*1.2,d+=(e()-.5)*1.2,f+=(e()-.5)*1.2;let p=s-i,m=c-a,h=l-o,g=Math.sqrt(p*p+m*m+h*h);g>9&&(u-=p/g,d-=m/g,f-=h/g);let _=Math.sqrt(u*u+d*d+f*f)||1;u/=_,d/=_,f/=_,s+=u*3.8,c+=d*3.8,l+=f*3.8;let v=r*x+n;for(let n=0;n<S;n++)t.push({x:s+(e()-.5)*3.2,y:c+(e()-.5)*3.2,z:l+(e()-.5)*3.2,r:2+e()*.4,chain:r,residue:v})}}let r=.6,i=-.35,a=t.map(e=>{let t=e.x*Math.cos(r)+e.z*Math.sin(r),n=-e.x*Math.sin(r)+e.z*Math.cos(r),a=e.y*Math.cos(i)-n*Math.sin(i),o=e.y*Math.sin(i)+n*Math.cos(i);return{...e,x:t,y:a,z:o}});a.sort((e,t)=>e.z-t.z);let o=1/0,s=1/0,c=-1/0,l=-1/0;for(let e of a)o=Math.min(o,e.x-e.r),c=Math.max(c,e.x+e.r),s=Math.min(s,e.y-e.r),l=Math.max(l,e.y+e.r);return T={atoms:a,box:[o,s,c-o,l-s]},T}function m(e,t){let n=Number.parseInt(e.slice(1),16),r=1-t,i=e=>Math.round(e*r).toString(16).padStart(2,`0`);return`#${i(n>>16&255)}${i(n>>8&255)}${i(n&255)}`}function h(e){let t=Math.floor(e/x),n=E[e*7%E.length];return[{runs:[{text:`${n} ${e%x+1}`,bold:!0}]},{runs:[{text:`Chain `},{text:String.fromCharCode(65+t),code:!0},{text:` · ${_(n)}`}]}]}function g(e){let t=e.background?{background:e.background}:void 0;if(e.empty)return s(`div`,{class:u.canvas,style:t});let{atoms:i,box:a}=p(),o=r(`msui-atom`),l=[];for(let t=0;t<b;t++)for(let n=0;n<w;n++){let r=m((e.colors??C)[t%b],.45*(1-n/4));l.push(c(`radialGradient`,{id:`${o}-${t}-${n}`,cx:`38%`,cy:`35%`,r:`70%`,children:[s(`stop`,{offset:`0%`,"stop-color":`#fff`,"stop-opacity":`0.6`}),s(`stop`,{offset:`35%`,"stop-color":r}),s(`stop`,{offset:`100%`,"stop-color":m(r,.45)})]}))}let d=i[0].z,f=i[i.length-1].z-d||1,h=i.map(e=>{let t=Math.min(4,Math.floor((e.z-d)/f*w));return s(`circle`,{cx:e.x.toFixed(2),cy:e.y.toFixed(2),r:e.r.toFixed(2),fill:`url(#${o}-${e.chain}-${t})`,"data-index":e.residue})}),[g,_,v,y]=a,x=`${(g-v*.1).toFixed(1)} ${(_-y*.1).toFixed(1)} ${(v*1.2).toFixed(1)} ${(y*1.2).toFixed(1)}`,S,T=t=>{t!==S&&(S=t,e.onHover?.(t))},E=s(`div`,{class:u.canvas,style:t,children:c(`svg`,{class:u.structure,viewBox:x,preserveAspectRatio:`xMidYMid meet`,"aria-hidden":`true`,children:[s(`defs`,{children:l}),s(`g`,{children:h})]})});return e.onHover&&(n(E,`pointerover`,e=>{let t=e.target.getAttribute?.(`data-index`);T(t==null?void 0:Number(t))}),n(E,`pointerleave`,()=>T(void 0))),E}function _(e){return`AVLIMFWC`.includes(e)?`hydrophobic`:`KRH`.includes(e)?`positive`:`DE`.includes(e)?`negative`:`STNQ`.includes(e)?`polar`:`other`}function v(e,t){let n=E[(t+e*37)%373];return[{runs:[{text:`${n} ${t+1}`,bold:!0}]},{runs:[{text:`Chain ${String.fromCharCode(65+e)} · ${_(n)}`}]}]}function y(e){let r=Math.max(1,e.rows??2),i=Math.max(1,e.length??120),a=i*D,o=k+r*O,l=Array.from({length:i},(e,t)=>String(t*D+D/2)).join(` `),d=[];for(let e=9;e<i;e+=10){let t=e*D+D/2;d.push(s(`line`,{x1:t,x2:t,y1:12,y2:k})),d.push(s(`text`,{x:t,y:10,children:String(e+1)}))}let f=[],p=[];for(let e=0;e<r;e++){let t=``;for(let n=0;n<i;n++){let r=E[(n+e*37)%373];t+=r,f.push(s(`rect`,{x:n*D+1,y:k+e*O+2,width:10,height:12,rx:`2`,"data-kind":_(r)}))}p.push(s(`text`,{x:l,y:k+e*O+O/2,children:t}))}let m=e.selection,h=s(`rect`,{class:u.column,x:`0`,y:`0`,width:D,height:o}),g=c(`svg`,{class:u.residues,width:a,height:o,viewBox:`0 0 ${a} ${o}`,"aria-hidden":`true`,children:[s(`g`,{class:u.ruler,children:d}),m?s(`rect`,{class:u.selection,x:m[0]*D,y:k,width:(m[1]-m[0]+1)*D,height:O,rx:`3`}):null,s(`g`,{class:u.boxes,children:f}),s(`g`,{class:u.letters,children:p}),h]}),v=s(`div`,{class:u.band,"data-msui-hover-source":``,role:`img`,"aria-label":`A sequence band: ${r} rows of ${i} residues`,children:g}),y=0,b=0,x=!1,S=-1,C=-1,w=t(()=>{let t=x?Math.floor(y/D):-1,n=x?Math.floor((b-k)/O):-1,a=t>=0&&t<i&&n>=0&&n<r,o=a?t:-1,s=a?n:-1;(o!==S||s!==C)&&(o!==S&&h.setAttribute(`transform`,`translate(${Math.max(0,o)*D} 0)`),S=o,C=s,h.toggleAttribute(`data-shown`,a),e.onHover?.(a?{row:s,index:o}:void 0))}),T=0,A=0,j=!0;return n(g,`pointermove`,e=>{if(j){j=!1;let e=g.getBoundingClientRect();T=e.left,A=e.top}y=e.clientX-T,b=e.clientY-A,x=!0,w.request()}),n(g,`pointerenter`,()=>{j=!0}),n(v,`scroll`,()=>{j=!0}),n(g,`pointerleave`,()=>{x=!1,w.request()}),v}var b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{o(),d(),l(),b=3,x=70,S=4,C=[`#5b8fd6`,`#e3b04b`,`#d4667f`],w=5,E=`MKTAYIAKQRQISFVKSHFSRQLEERLGLIEVQAPILSRVGDGTQDNLSGAEKAVQVKVKALPDAQFEVVHSLAKWKRQTLGQHDFSAGEGLYTHMKALRPDEDRLSPLHSVYVDQWDWERVMGDGERQFSTLKSTVEAIWAGIKATEAAVSEEFGLAPFLPDQIHFVHSQELLSRYPDLDAKGRERAIAKDLGAVFLVGIGGKLSDGHRHDVRAPDYDDWSTPSELGHAGLNGDILVWNPVLEDAFELSSMGIRVDADTLKHQLALTGDEDRLELEWHQALLRGEMPQTIGGGIGQSRLTMLLLQLPHIGQVQAGVWPAACRESEHAKAMLCLLLAGTDVNLRDLRTGLTPLHLAARVGHRDAAEALLSAGA`,D=12,O=16,k=16})))()}export{h as a,v as i,g as n,A as r,y as t};