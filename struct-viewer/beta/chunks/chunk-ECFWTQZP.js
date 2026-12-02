import{B as P,D as N,I as _,e as j,g as O,ga as R,i as K,ja as H,ka as U}from"./chunk-FDD2WAGF.js";import{i as I,l as Y}from"./chunk-NL5DRFJJ.js";var he=()=>import("./band-view-EM7WDWHW.js"),Te=()=>import("./inspectors-DBHNMQM3.js"),de=r=>r.models.sequence,ce=new I(!1).asReadonly,ee=new WeakMap;function Le(r){let e=ee.get(r);return e||(e=new I(void 0),ee.set(r,e)),e}function Fe(r){let e=de(r);return e?Y([e.style,e.source,e.structure,e.bands,e.shownChains],(t,d,o,l,n)=>{if(t==="none")return!1;if(d==="svs")return!0;if(d!=="structure"||o===void 0)return!1;let s=e.band(o).chains;return n.length>0&&(s==="all"||s.length>0)}):ce}var qe={mount(r,e){let t=!1,d;return he().then(o=>{t||(d=o.mountBand(e.plugin,r,e.viewer.stage))}),()=>{t=!0,d?.()}}};function te(r,e){let t=j("onThemeChange"),d=r.ownerDocument,o=d.defaultView,l=typeof o?.matchMedia=="function"?o.matchMedia("(prefers-color-scheme: dark)"):void 0;if(l&&typeof l.addEventListener=="function"&&P(l,"change",e),typeof MutationObserver>"u")return;let n=new MutationObserver(a=>{for(let h of a)if(h.target.contains(r)){e();return}}),s=!1;t.onActive(a=>{if(!a){s=!0,n.disconnect();return}n.observe(d.documentElement,{attributes:!0,attributeFilter:["data-msui-theme"],subtree:!0}),s&&(s=!1,e())}),t.onCleanup(()=>n.disconnect())}var D={canvas:"msui-logo-glass-mark-canvas",mark:"msui-logo-glass-mark-mark",probe:"msui-logo-glass-mark-probe"};R("components/logo/glass-mark.module.css",`@layer msui.components {
.msui-logo-glass-mark-mark {
  vertical-align: middle;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  flex: none;
  display: inline-block;
  position: relative;
}

.msui-logo-glass-mark-canvas {
  pointer-events: none;
  position: absolute;
}

.msui-logo-glass-mark-probe {
  visibility: hidden;
  pointer-events: none;
  width: 0;
  height: 0;
  position: absolute;
  overflow: hidden;

  &[data-n="1"] {
    color: var(--msui-logo-1);
  }

  &[data-n="2"] {
    color: var(--msui-logo-2);
  }

  &[data-n="3"] {
    color: var(--msui-logo-3);
  }

  &[data-n="4"] {
    color: var(--msui-logo-4);
  }

  &[data-n="0"] {
    color: var(--msui-text-subtle);
  }
}
}
`);R("components/logo/wordmark.module.css",`@layer msui.components {
.msui-logo-wordmark-wordmark {
  width: calc(57px * var(--msui-wordmark-scale, 1));
  height: calc(22px * var(--msui-wordmark-scale, 1));
  flex: none;
  display: block;
  position: relative;

  & svg {
    stroke-width: calc(1.5 / sqrt(var(--msui-wordmark-scale, 1)));
    position: absolute;
    inset: 0;
    overflow: visible;
  }
}

.msui-logo-wordmark-outline {
  color: inherit;
}

.msui-logo-wordmark-flash {
  animation: 14s ease-in-out .3s infinite both msui-logo-wordmark-flash-rare;
  mask-image: linear-gradient(100deg, #0000 0 38%, #000 47% 53%, #0000 62% 100%);
  mask-position: 100% 0;
  mask-size: 300% 100%;
  mask-repeat: no-repeat;

  [data-flash="often"] > & {
    animation: 7s ease-in-out .3s infinite both msui-logo-wordmark-flash-often;
  }

  [data-flash="reveal"] > & {
    animation: 1.4s ease-out both msui-logo-wordmark-flash-reveal;
    mask-image: linear-gradient(100deg, #000 0 42%, #0000 58% 100%);
  }

  .msui-logo-wordmark-wordmark:not([data-flash="reveal"], [data-live]):hover & {
    animation: 2.8s ease-in-out both msui-logo-wordmark-flash-hover;
  }
}

@keyframes msui-logo-wordmark-flash-rare {
  0% {
    mask-position: 100% 0;
  }

  20%, 100% {
    mask-position: 0 0;
  }
}

@keyframes msui-logo-wordmark-flash-often {
  0% {
    mask-position: 100% 0;
  }

  40%, 100% {
    mask-position: 0 0;
  }
}

@keyframes msui-logo-wordmark-flash-reveal {
  from {
    mask-position: 100% 0;
  }

  to {
    mask-position: 0 0;
  }
}

@keyframes msui-logo-wordmark-flash-hover {
  from {
    mask-position: 100% 0;
  }

  to {
    mask-position: 0 0;
  }
}

.msui-logo-wordmark-wordmark[data-live] {
  pointer-events: auto;
}

.msui-logo-wordmark-live {
  opacity: 0;
  --msui-wordmark-strip: calc(14px * var(--msui-wordmark-scale, 1));
  mask-image: linear-gradient(90deg,
    transparent calc(var(--msui-wordmark-x, 50%) - var(--msui-wordmark-strip)),
    #000 calc(var(--msui-wordmark-x, 50%) - var(--msui-wordmark-strip) / 3),
    #000 calc(var(--msui-wordmark-x, 50%) + var(--msui-wordmark-strip) / 3),
    transparent calc(var(--msui-wordmark-x, 50%) + var(--msui-wordmark-strip)));
  transition: opacity .6s var(--msui-ease);

  .msui-logo-wordmark-wordmark:hover > & {
    opacity: 1;
    transition-duration: var(--msui-motion-base);
  }
}

@media (prefers-reduced-motion: reduce) {
  .msui-logo-wordmark-flash {
    animation: none;
  }
}
}
`);var ue="M0.5 1.5 3.5 1.5 8.5 10.5 13.5 1.5 16.5 1.5 16.5 19.5 13.5 19.5 13.5 7.68 8.5 16.68 3.5 7.68 3.5 19.5 0.5 19.5Z",me="M46.5 3.5 49.5 3.5 49.5 6.38 51.54 4.34 53.66 6.46 51.62 8.5 54.5 8.5 54.5 11.5 51.62 11.5 53.66 13.54 51.54 15.66 49.5 13.62 49.5 16.5 46.5 16.5 46.5 13.62 44.46 15.66 42.34 13.54 44.38 11.5 36.5 11.5 36.5 19.5 33.5 19.5 33.5 0.5 36.5 0.5 36.5 8.5 44.38 8.5 42.34 6.46 44.46 4.34 46.5 6.38Z",fe=57,ge=22,pe=48,ve=10,ye="M24.5 6.5H25.5A5 5 0 0 1 30.5 11.5V14.5A5 5 0 0 1 25.5 19.5H24.5A5 5 0 0 1 19.5 14.5V11.5A5 5 0 0 1 24.5 6.5Z",ke="M25 9.5A2.5 2.5 0 0 1 27.5 12V14A2.5 2.5 0 0 1 25 16.5A2.5 2.5 0 0 1 22.5 14V12A2.5 2.5 0 0 1 25 9.5Z",A={paths:[ue,ye,ke,me],width:fe,height:ge,star:{x:pe,y:ve},stroke:r=>1.5/Math.sqrt(r)};var se={mark:"Mol*"};var F=11,q=4,f=F*q*2,oe={duration:2.4,stagger:.7},Q={duration:.45,stagger:.12},we=.8,be=3,re=14,ne=1.4,Me=.1,X=140,Z=11,$=11;function xe(r){let e=r>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Se(r){let t=r-1;return 1+(1.4+1)*t*t*t+1.4*t*t}var ae;function le(){return ae??=A.paths.map(r=>new Path2D(r)),ae}var ie=new Map;function Ce(r){if(typeof Path2D!="function")return{shard:[],cx:new Float32Array(0),cy:new Float32Array(0),reach:0,atlases:new Map};let e=ie.get(r);if(e)return e;let t=xe(r),d=-1,o=-1,l=A.width,n=A.height,s=[],a=[];for(let m=0;m<=q;m++)for(let v=0;v<=F;v++){let y=m>0&&m<q&&v>0&&v<F;s.push(d+v/F*l+(y?(t()-.5)*.7*(l/F):0)),a.push(o+m/q*n+(y?(t()-.5)*.7*(n/q):0))}let h=[],w=new Float32Array(f),u=new Float32Array(f),c=0,b=0,p=(m,v)=>v*(F+1)+m,i=(m,v,y)=>{let M=(s[m]+s[v]+s[y])/3,C=(a[m]+a[v]+a[y])/3,x=new Path2D;x.moveTo(s[m]-M,a[m]-C),x.lineTo(s[v]-M,a[v]-C),x.lineTo(s[y]-M,a[y]-C),x.closePath(),h.push(x);for(let T of[m,v,y])c=Math.max(c,Math.abs(s[T]-M),Math.abs(a[T]-C));w[b]=M,u[b]=C,b++};for(let m=0;m<q;m++)for(let v=0;v<F;v++){let[y,M,C,x]=[p(v,m),p(v+1,m),p(v,m+1),p(v+1,m+1)];t()<.5?(i(y,M,x),i(y,x,C)):(i(y,M,C),i(M,x,C))}return e={shard:h,cx:w,cy:u,reach:c,atlases:new Map},ie.set(r,e),e}var W=class{constructor(e=11,t=1){this.#x=new Int32Array(1);this.#t=new Float32Array(f);this.#s=new Float32Array(f);this.#n=new Float32Array(f);this.#u=new Float32Array(f);this.#m=new Float32Array(f);this.#f=new Float32Array(f);this.#g=new Float32Array(f);this.#p=new Float32Array(f);this.#v=new Float32Array(f);this.#y=new Float32Array(f);this.#a=new Float32Array(f);this.#i=new Float32Array(f);this.#l=new Float32Array(f);this.#k=new Float32Array(f);this.#w=new Float32Array(f);this.#b=new Float32Array(f);this.#d=oe;this.#r="whole";this.#e=new Float64Array(4);this.#C=!1;this.#A=!1;this.#M=!0;this.#G="#000";this.#c="";this.#F=0;this.#q="";this.count=f;this.#$=!1;this.#x[0]=e*7919+1|0||1,this.#h=Ce(e),this.#S=t}#x;#h;#S;#t;#s;#n;#u;#m;#f;#g;#p;#v;#y;#a;#i;#l;#k;#w;#b;#d;#r;#e;#C;#A;#M;#G;#c;#T;#L;#F;#q;#o(){let e=this.#x[0]+1831565813|0;this.#x[0]=e;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}get resting(){return this.#M}get phase(){return this.#r}scatter(e=oe){for(let t=0;t<f;t++){let d=this.#o()*Math.PI*2,o=(18+this.#o()*36)*this.#S;this.#g[t]=Math.cos(d)*o,this.#p[t]=Math.sin(d)*o*.7,this.#v[t]=(this.#o()*2-1)*1.6,this.#y[t]=this.#o()*e.stagger,this.#t[t]=this.#g[t],this.#s[t]=this.#p[t],this.#n[t]=this.#v[t]}this.#d=e,this.#C=!0,this.#P("assembling")}setPointer(e,t){this.#A=!0,this.#e[2]=e,this.#e[3]=t}clearPointer(){this.#A=!1}shatter(e,t){let d=this.#r==="broken"?1:0,{cx:o,cy:l}=this.#h;for(let n=0;n<f;n++){let s=o[n]+this.#t[n]-e,a=l[n]+this.#s[n]-t,h=Math.sqrt(s*s+a*a)||1,w=(26+this.#o()*34)/(1+h*.04)*this.#S;this.#u[n]=this.#u[n]*d+s/h*w+(this.#o()-.5)*6,this.#m[n]=this.#m[n]*d+a/h*w+(this.#o()-.5)*6,this.#f[n]=this.#f[n]*d+(this.#o()*2-1)*6}this.#P("broken")}#P(e){this.#r=e,this.#e[1]=this.#e[0],this.#M=!1}#E(){this.#g.set(this.#t),this.#p.set(this.#s),this.#v.set(this.#n);for(let e=0;e<f;e++)this.#y[e]=this.#o()*Q.stagger;this.#d=Q,this.#C=!1,this.#P("assembling")}step(e){this.#e[0]+=e;let t=this.#e[0]-this.#e[1],d=this.#D(e);if(this.#r==="broken"){let o=Math.exp(-be*e);for(let l=0;l<f;l++)this.#t[l]+=this.#u[l]*e,this.#s[l]+=this.#m[l]*e,this.#n[l]+=this.#f[l]*e,this.#u[l]*=o,this.#m[l]*=o,this.#f[l]*=o;t>=we&&this.#E()}else if(this.#r==="assembling"){let o=!0,l=this.#d!==Q;for(let n=0;n<f;n++){let s=Math.min(1,Math.max(0,(t-this.#y[n])/this.#d.duration));s<1&&(o=!1);let a=1-s,h=l?a*a*a*a*a:1-Se(s);this.#t[n]=this.#g[n]*h,this.#s[n]=this.#p[n]*h,this.#n[n]=this.#v[n]*h}o&&(this.#t.fill(0),this.#s.fill(0),this.#n.fill(0),this.#r="whole")}this.#M=this.#r==="whole"&&!d}#D(e){let t=Math.min(e,.03333333333333333),{cx:d,cy:o}=this.#h,l=!1,n=!1;for(let s=0;s<f;s++){let a=0,h=0,w=0;if(this.#A){let u=d[s]+this.#t[s]-this.#e[2],c=o[s]+this.#s[s]-this.#e[3],b=Math.sqrt(u*u+c*c);if(b<re){let p=1-b/re,i=p*p,m=1/(b||1);a=u*m*ne*i,h=c*m*ne*i,w=(u>=0?1:-1)*Me*i}}this.#k[s]+=(X*(a-this.#a[s])-Z*this.#k[s])*t,this.#w[s]+=(X*(h-this.#i[s])-Z*this.#w[s])*t,this.#b[s]+=(X*(w-this.#l[s])-Z*this.#b[s])*t,this.#a[s]+=this.#k[s]*t,this.#i[s]+=this.#w[s]*t,this.#l[s]+=this.#b[s]*t,(Math.abs(this.#k[s])+Math.abs(this.#w[s])>.02||Math.abs(this.#b[s])>.002||Math.abs(a-this.#a[s])+Math.abs(h-this.#i[s])>.01||Math.abs(w-this.#l[s])>.001)&&(l=!0),(Math.abs(this.#a[s])+Math.abs(this.#i[s])>.01||Math.abs(this.#l[s])>.001)&&(n=!0)}return this.#$=n,l}#$;#W(e,t){if(t===this.#T)return this.#G;this.#T=t;let d=t.logo.join(",");if(d===this.#c)return this.#G;let o=e.createLinearGradient(0,0,A.width-2,0);return o.addColorStop(0,t.logo[0]),o.addColorStop(.35,t.logo[1]),o.addColorStop(.6,t.logo[2]),o.addColorStop(1,t.logo[3]),this.#G=o,this.#c=d,o}draw(e,t,d,o,l,n=1){let s=this.#W(e,l),a=le();if(this.#M&&!this.#$){e.save(),e.translate(t,d),e.scale(o,o),e.strokeStyle=s,e.lineWidth=A.stroke(o),e.lineJoin="miter";for(let i=0;i<a.length;i++)e.stroke(a[i]);e.restore();return}let{cx:h,cy:w,shard:u}=this.#h,c=o*n;(this.#F!==c||this.#q!==this.#c)&&(this.#L=Ae(this.#h,o,n,s,this.#c),this.#F=c,this.#q=this.#c);let b=this.#L,p=this.#e[0]-this.#e[1];e.save(),e.lineWidth=.35,e.strokeStyle=l.edge;for(let i=0;i<f;i++){let m=this.#t[i]+this.#a[i],v=this.#s[i]+this.#i[i],y=this.#n[i]+this.#l[i],M=this.#r==="assembling"&&this.#C?Math.min(1,Math.max(0,(p-this.#y[i])/(this.#d.duration*.35))):1;if(M<=0)continue;let C=Math.cos(y)*c,x=Math.sin(y)*c;e.setTransform(C,x,-x,C,(t+(h[i]+m)*o)*n,(d+(w[i]+v)*o)*n);let T=Math.abs(this.#t[i])+Math.abs(this.#s[i])+Math.abs(this.#n[i])*6,E=Math.abs(this.#a[i])+Math.abs(this.#i[i])+Math.abs(this.#l[i])*6,V=Math.min(1,T/8+E/3)*.22*M;if(V>.01&&(e.globalAlpha=V,e.stroke(u[i])),e.globalAlpha=M,b){let k=b.side;e.drawImage(b.canvas,i%$*k,(i/$|0)*k,k,k,-k/(2*c),-k/(2*c),k/c,k/c)}else{e.save(),e.clip(u[i]),e.translate(-h[i],-w[i]),e.strokeStyle=s,e.lineWidth=A.stroke(o),e.lineJoin="miter";for(let k=0;k<a.length;k++)e.stroke(a[k]);e.restore()}}e.restore(),e.globalAlpha=1}};function Ae(r,e,t,d,o){let l=e*t,n=`${l}|${o}`,s=r.atlases.get(n);if(s)return s;if(typeof document>"u")return;let a=document.createElement("canvas"),h=a.getContext("2d");if(!h)return;let w=A.stroke(e)/2+.5,u=Math.ceil(2*(r.reach+w)*l);a.width=u*$,a.height=u*Math.ceil(f/$),h.strokeStyle=d,h.lineWidth=A.stroke(e),h.lineJoin="miter";let c=le();for(let p=0;p<f;p++){h.setTransform(l,0,0,l,p%$*u+u/2,(p/$|0)*u+u/2),h.save(),h.clip(r.shard[p]),h.translate(-r.cx[p],-r.cy[p]);for(let i=0;i<c.length;i++)h.stroke(c[i]);h.restore()}let b={canvas:a,side:u};return r.atlases.size>=4&&r.atlases.delete(r.atlases.keys().next().value),r.atlases.set(n,b),b}function Ge(){return typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):void 0}function _e(r){let e=Math.max(1,Math.round(r.scale)),t=A.width*e,d=A.height*e,o=r.margin*e,l=H("canvas",{class:D.canvas,"aria-hidden":"true",style:{left:`${-o}px`,top:`${-o}px`,width:`${t+2*o}px`,height:`${d+2*o}px`}}),n=[1,2,3,4,0].map(g=>H("i",{class:D.probe,"data-n":String(g)})),s=U("span",{class:r.class?`${D.mark} ${r.class}`:D.mark,style:{width:`${t}px`,height:`${d}px`},role:"img","aria-label":r.labels?.mark??se.mark,children:[l,n]}),a=l.getContext("2d"),h=typeof Path2D!="function"||!a,w=Ge(),u=h||!!w?.matches,c=new W(r.seed,r.travel),b=o+e,p=0,i={logo:["#000","#000","#000","#000"],edge:"#000"},m=()=>{if(!a)return;let g=Math.min(2,globalThis.devicePixelRatio||1);g!==p&&(p=g,l.width=Math.round((t+2*o)*p),l.height=Math.round((d+2*o)*p));let S=n.map(G=>getComputedStyle(G).color);i={logo:[S[0],S[1],S[2],S[3]],edge:S[4]}},v=()=>{a&&(a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,l.width,l.height),a.setTransform(p,0,0,p,0,0),c.draw(a,b,b,e,i,p))},y=0,M=!0,C=!0,x=!1,T=!1,E=!1,k=_(g=>{if(M){if(!C){x=!0,y=0;return}if(T?(T=!1,m(),!u&&(r.assemble?.()??!0)&&c.scatter(r.timing),y=0):E&&(E=!1,m()),!u){let S=y?Math.min(.05,(g-y)/1e3):.016666666666666666;y=g,c.step(S)}v(),!u&&!c.resting?k.request():y=0}});N(s,g=>{let S=g[g.length-1];S&&(C=S.isIntersecting,C?x&&(x=!1,k.request()):(k.cancel(),(T||!c.resting)&&(x=!0)))}),w&&typeof w.addEventListener=="function"&&P(w,"change",()=>{let g=h||w.matches;g!==u&&(u=g,u&&(c=new W(r.seed,r.travel)),y=0,k.request())});let z=()=>{E=!0,k.request()};if(!h){te(s,z);let g,S=()=>{g?.removeEventListener("change",G),g=typeof matchMedia=="function"?matchMedia(`(resolution: ${globalThis.devicePixelRatio||1}dppx)`):void 0,typeof g?.addEventListener=="function"?g.addEventListener("change",G):g=void 0},G=()=>{S(),z()};S(),O(()=>g?.removeEventListener("change",G))}if(!h){let g=0,S=0,G=!1,B=()=>{let L=s.getBoundingClientRect();g=L.left,S=L.top,G=!0},J=()=>{G=!1};P(s,"pointerenter",B),P(s.ownerDocument,"scroll",J,{capture:!0,passive:!0}),s.ownerDocument.defaultView&&P(s.ownerDocument.defaultView,"resize",J,{passive:!0}),P(s,"pointermove",L=>{u||(G||B(),c.setPointer((L.clientX-g)/e-1,(L.clientY-S)/e-1),k.request())}),P(s,"pointerleave",()=>{G=!1,!u&&(c.clearPointer(),k.request())}),P(s,"pointerdown",L=>{u||(L.preventDefault(),G||B(),c.shatter((L.clientX-g)/e-1,(L.clientY-S)/e-1),k.request())})}return K(g=>{if(M=g,!g){k.cancel(),y=0;return}T=!0,k.request()}),O(()=>{M=!1}),s}export{te as a,_e as b,Te as c,de as d,Le as e,Fe as f,qe as g};
