import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{A as t,J as n,M as r,P as i,ct as a,lt as o,n as s,r as c,s as l}from"./registry-CwTs2_wf.js";import{n as u,r as d,t as f}from"./jsx-runtime-DeFC4CPr.js";import{n as p,t as m}from"./theme-change-CnpEsVLz.js";var h;function g(){return(g=e((()=>{c(),h={canvas:`msui-logo-glass-mark-canvas`,mark:`msui-logo-glass-mark-mark`,probe:`msui-logo-glass-mark-probe`},s(`components/logo/glass-mark.module.css`,`@layer msui.components {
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
`)})))()}var _;function v(){return(v=e((()=>{c(),_={flash:`msui-logo-wordmark-flash`,"flash-hover":`msui-logo-wordmark-flash-hover`,"flash-often":`msui-logo-wordmark-flash-often`,"flash-rare":`msui-logo-wordmark-flash-rare`,"flash-reveal":`msui-logo-wordmark-flash-reveal`,live:`msui-logo-wordmark-live`,outline:`msui-logo-wordmark-outline`,wordmark:`msui-logo-wordmark-wordmark`},s(`components/logo/wordmark.module.css`,`@layer msui.components {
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
`)})))()}function y(){return d(n,{children:[u(`path`,{d:C}),u(`rect`,{x:`19.5`,y:`6.5`,width:`11`,height:`13`,rx:`5`}),u(`rect`,{x:`22.5`,y:`9.5`,width:`5`,height:`7`,rx:`2.5`}),u(`path`,{d:w})]})}function b(e){return u(`stop`,{offset:e.offset,style:{"stop-color":`var(--msui-logo-${e.color})`}})}function x(e){let t=`msui-wordmark-${++M}`,n=Math.max(1,Math.round(e.scale??1)),r=e=>d(`svg`,{class:e.class,viewBox:`-1 -1 ${T} ${E}`,width:T*n,height:E*n,fill:`none`,stroke:e.stroke,"stroke-linejoin":`miter`,"aria-hidden":e.hidden?`true`:void 0,children:[e.hidden?u(`defs`,{children:d(`linearGradient`,{id:t,gradientUnits:`userSpaceOnUse`,x1:`0`,y1:`0`,x2:`55`,y2:`0`,children:[u(b,{offset:`0`,color:1}),u(b,{offset:`0.35`,color:2}),u(b,{offset:`0.6`,color:3}),u(b,{offset:`1`,color:4})]})}):null,u(y,{}),e.hidden?null:u(`rect`,{"data-part":`star`,x:47.5,y:9.5,width:`1`,height:`1`,stroke:`none`,visibility:`hidden`})]}),a=e.live?S(t,n):void 0,o=d(`span`,{class:`${_.wordmark} ${e.class??``}`,style:{"--msui-wordmark-scale":n},"data-flash":e.flash??`rare`,"data-live":e.live?``:void 0,role:`img`,"aria-label":e.labels?.mark??N.mark,children:[r({class:_.outline,stroke:`currentColor`}),r({class:_.flash,stroke:`url(#${t})`,hidden:!0}),a?.svg]});return a&&i(o,`pointermove`,e=>{let t=o.getBoundingClientRect(),r=e.clientX-t.left,i=r/n-1;a.gradient.setAttribute(`x1`,String(i-14)),a.gradient.setAttribute(`x2`,String(i+14)),o.style.setProperty(`--msui-wordmark-x`,`${r}px`)}),o}function S(e,t){let n=d(`linearGradient`,{id:`${e}-live`,gradientUnits:`userSpaceOnUse`,x1:`13`,y1:`0`,x2:`41`,y2:`0`,children:[u(b,{offset:`0`,color:1}),u(b,{offset:`0.3`,color:3}),u(b,{offset:`0.5`,color:2}),u(b,{offset:`0.7`,color:3}),u(b,{offset:`1`,color:4})]});return{svg:d(`svg`,{class:_.live,viewBox:`-1 -1 ${T} ${E}`,width:T*t,height:E*t,fill:`none`,stroke:`url(#${e}-live)`,"stroke-linejoin":`miter`,"aria-hidden":`true`,children:[u(`defs`,{children:n}),u(y,{})]}),gradient:n}}var C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{l(),v(),f(),C=`M0.5 1.5 3.5 1.5 8.5 10.5 13.5 1.5 16.5 1.5 16.5 19.5 13.5 19.5 13.5 7.68 8.5 16.68 3.5 7.68 3.5 19.5 0.5 19.5Z`,w=`M46.5 3.5 49.5 3.5 49.5 6.38 51.54 4.34 53.66 6.46 51.62 8.5 54.5 8.5 54.5 11.5 51.62 11.5 53.66 13.54 51.54 15.66 49.5 13.62 49.5 16.5 46.5 16.5 46.5 13.62 44.46 15.66 42.34 13.54 44.38 11.5 36.5 11.5 36.5 19.5 33.5 19.5 33.5 0.5 36.5 0.5 36.5 8.5 44.38 8.5 42.34 6.46 44.46 4.34 46.5 6.38Z`,T=57,E=22,D=48,O=10,k=`M24.5 6.5H25.5A5 5 0 0 1 30.5 11.5V14.5A5 5 0 0 1 25.5 19.5H24.5A5 5 0 0 1 19.5 14.5V11.5A5 5 0 0 1 24.5 6.5Z`,A=`M25 9.5A2.5 2.5 0 0 1 27.5 12V14A2.5 2.5 0 0 1 25 16.5A2.5 2.5 0 0 1 22.5 14V12A2.5 2.5 0 0 1 25 9.5Z`,j={paths:[C,k,A,w],width:T,height:E,star:{x:D,y:O},stroke:e=>1.5/Math.sqrt(e)},M=0,N={mark:`Mol*`}})))()}function F(e){let t=e>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function I(e){let t=e-1;return 1+2.4*t*t*t+1.4*t*t}function L(){return X??=j.paths.map(e=>new Path2D(e)),X}function ee(e){if(typeof Path2D!=`function`)return{shard:[],cx:new Float32Array,cy:new Float32Array,reach:0,atlases:new Map};let t=Z.get(e);if(t)return t;let n=F(e),r=j.width,i=j.height,a=[],o=[];for(let e=0;e<=z;e++)for(let t=0;t<=R;t++){let s=e>0&&e<z&&t>0&&t<R;a.push(-1+t/R*r+(s?(n()-.5)*.7*(r/R):0)),o.push(-1+e/z*i+(s?(n()-.5)*.7*(i/z):0))}let s=[],c=new Float32Array(B),l=new Float32Array(B),u=0,d=0,f=(e,t)=>t*12+e,p=(e,t,n)=>{let r=(a[e]+a[t]+a[n])/3,i=(o[e]+o[t]+o[n])/3,f=new Path2D;f.moveTo(a[e]-r,o[e]-i),f.lineTo(a[t]-r,o[t]-i),f.lineTo(a[n]-r,o[n]-i),f.closePath(),s.push(f);for(let s of[e,t,n])u=Math.max(u,Math.abs(a[s]-r),Math.abs(o[s]-i));c[d]=r,l[d]=i,d++};for(let e=0;e<z;e++)for(let t=0;t<R;t++){let[r,i,a,o]=[f(t,e),f(t+1,e),f(t,e+1),f(t+1,e+1)];n()<.5?(p(r,i,o),p(r,o,a)):(p(r,i,a),p(i,o,a))}return t={shard:s,cx:c,cy:l,reach:u,atlases:new Map},Z.set(e,t),t}function te(e,t,n,r,i){let a=t*n,o=`${a}|${i}`,s=e.atlases.get(o);if(s)return s;if(typeof document>`u`)return;let c=document.createElement(`canvas`),l=c.getContext(`2d`);if(!l)return;let u=j.stroke(t)/2+.5,d=Math.ceil(2*(e.reach+u)*a);c.width=d*Y,c.height=d*Math.ceil(B/Y),l.strokeStyle=r,l.lineWidth=j.stroke(t),l.lineJoin=`miter`;let f=L();for(let t=0;t<B;t++){l.setTransform(a,0,0,a,t%Y*d+d/2,(t/Y|0)*d+d/2),l.save(),l.clip(e.shard[t]),l.translate(-e.cx[t],-e.cy[t]);for(let e=0;e<f.length;e++)l.stroke(f[e]);l.restore()}let p={canvas:c,side:d};return e.atlases.size>=4&&e.atlases.delete(e.atlases.keys().next().value),e.atlases.set(o,p),p}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{P(),R=11,z=4,B=88,V={duration:2.4,stagger:.7},H={duration:.45,stagger:.12},U=.8,W=14,G=1.4,K=.1,q=140,J=11,Y=11,Z=new Map,Q=class{#e;#t;#n;#r;#i;#a;#o;#s;#c;#l;#u;#d;#f;#p;#m;#h;#g;#_;#v;#y;#b;#x;#S;#C;#w;#T;#E;#D;#O;#k;#A;constructor(e=11,t=1){this.#e=new Int32Array(1),this.#r=new Float32Array(B),this.#i=new Float32Array(B),this.#a=new Float32Array(B),this.#o=new Float32Array(B),this.#s=new Float32Array(B),this.#c=new Float32Array(B),this.#l=new Float32Array(B),this.#u=new Float32Array(B),this.#d=new Float32Array(B),this.#f=new Float32Array(B),this.#p=new Float32Array(B),this.#m=new Float32Array(B),this.#h=new Float32Array(B),this.#g=new Float32Array(B),this.#_=new Float32Array(B),this.#v=new Float32Array(B),this.#y=V,this.#b=`whole`,this.#x=new Float64Array(4),this.#S=!1,this.#C=!1,this.#w=!0,this.#T=`#000`,this.#E=``,this.#k=0,this.#A=``,this.count=B,this.#F=!1,this.#e[0]=e*7919+1|0||1,this.#t=ee(e),this.#n=t}#j(){let e=this.#e[0]+1831565813|0;this.#e[0]=e;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}get resting(){return this.#w}get phase(){return this.#b}scatter(e=V){for(let t=0;t<B;t++){let n=this.#j()*Math.PI*2,r=(18+this.#j()*36)*this.#n;this.#l[t]=Math.cos(n)*r,this.#u[t]=Math.sin(n)*r*.7,this.#d[t]=(this.#j()*2-1)*1.6,this.#f[t]=this.#j()*e.stagger,this.#r[t]=this.#l[t],this.#i[t]=this.#u[t],this.#a[t]=this.#d[t]}this.#y=e,this.#S=!0,this.#M(`assembling`)}setPointer(e,t){this.#C=!0,this.#x[2]=e,this.#x[3]=t}clearPointer(){this.#C=!1}shatter(e,t){let n=+(this.#b===`broken`),{cx:r,cy:i}=this.#t;for(let a=0;a<B;a++){let o=r[a]+this.#r[a]-e,s=i[a]+this.#i[a]-t,c=Math.sqrt(o*o+s*s)||1,l=(26+this.#j()*34)/(1+c*.04)*this.#n;this.#o[a]=this.#o[a]*n+o/c*l+(this.#j()-.5)*6,this.#s[a]=this.#s[a]*n+s/c*l+(this.#j()-.5)*6,this.#c[a]=this.#c[a]*n+(this.#j()*2-1)*6}this.#M(`broken`)}#M(e){this.#b=e,this.#x[1]=this.#x[0],this.#w=!1}#N(){this.#l.set(this.#r),this.#u.set(this.#i),this.#d.set(this.#a);for(let e=0;e<B;e++)this.#f[e]=this.#j()*H.stagger;this.#y=H,this.#S=!1,this.#M(`assembling`)}step(e){this.#x[0]+=e;let t=this.#x[0]-this.#x[1],n=this.#P(e);if(this.#b===`broken`){let n=Math.exp(-3*e);for(let t=0;t<B;t++)this.#r[t]+=this.#o[t]*e,this.#i[t]+=this.#s[t]*e,this.#a[t]+=this.#c[t]*e,this.#o[t]*=n,this.#s[t]*=n,this.#c[t]*=n;t>=U&&this.#N()}else if(this.#b===`assembling`){let e=!0,n=this.#y!==H;for(let r=0;r<B;r++){let i=Math.min(1,Math.max(0,(t-this.#f[r])/this.#y.duration));i<1&&(e=!1);let a=1-i,o=n?a*a*a*a*a:1-I(i);this.#r[r]=this.#l[r]*o,this.#i[r]=this.#u[r]*o,this.#a[r]=this.#d[r]*o}e&&(this.#r.fill(0),this.#i.fill(0),this.#a.fill(0),this.#b=`whole`)}this.#w=this.#b===`whole`&&!n}#P(e){let t=Math.min(e,1/30),{cx:n,cy:r}=this.#t,i=!1,a=!1;for(let e=0;e<B;e++){let o=0,s=0,c=0;if(this.#C){let t=n[e]+this.#r[e]-this.#x[2],i=r[e]+this.#i[e]-this.#x[3],a=Math.sqrt(t*t+i*i);if(a<W){let e=1-a/W,n=e*e,r=1/(a||1);o=t*r*G*n,s=i*r*G*n,c=(t>=0?1:-1)*K*n}}this.#g[e]+=(q*(o-this.#p[e])-J*this.#g[e])*t,this.#_[e]+=(q*(s-this.#m[e])-J*this.#_[e])*t,this.#v[e]+=(q*(c-this.#h[e])-J*this.#v[e])*t,this.#p[e]+=this.#g[e]*t,this.#m[e]+=this.#_[e]*t,this.#h[e]+=this.#v[e]*t,(Math.abs(this.#g[e])+Math.abs(this.#_[e])>.02||Math.abs(this.#v[e])>.002||Math.abs(o-this.#p[e])+Math.abs(s-this.#m[e])>.01||Math.abs(c-this.#h[e])>.001)&&(i=!0),(Math.abs(this.#p[e])+Math.abs(this.#m[e])>.01||Math.abs(this.#h[e])>.001)&&(a=!0)}return this.#F=a,i}#F;#I(e,t){if(t===this.#D)return this.#T;this.#D=t;let n=t.logo.join(`,`);if(n===this.#E)return this.#T;let r=e.createLinearGradient(0,0,j.width-2,0);return r.addColorStop(0,t.logo[0]),r.addColorStop(.35,t.logo[1]),r.addColorStop(.6,t.logo[2]),r.addColorStop(1,t.logo[3]),this.#T=r,this.#E=n,r}draw(e,t,n,r,i,a=1){let o=this.#I(e,i),s=L();if(this.#w&&!this.#F){e.save(),e.translate(t,n),e.scale(r,r),e.strokeStyle=o,e.lineWidth=j.stroke(r),e.lineJoin=`miter`;for(let t=0;t<s.length;t++)e.stroke(s[t]);e.restore();return}let{cx:c,cy:l,shard:u}=this.#t,d=r*a;(this.#k!==d||this.#A!==this.#E)&&(this.#O=te(this.#t,r,a,o,this.#E),this.#k=d,this.#A=this.#E);let f=this.#O,p=this.#x[0]-this.#x[1];e.save(),e.lineWidth=.35,e.strokeStyle=i.edge;for(let i=0;i<B;i++){let m=this.#r[i]+this.#p[i],h=this.#i[i]+this.#m[i],g=this.#a[i]+this.#h[i],_=this.#b===`assembling`&&this.#S?Math.min(1,Math.max(0,(p-this.#f[i])/(this.#y.duration*.35))):1;if(_<=0)continue;let v=Math.cos(g)*d,y=Math.sin(g)*d;e.setTransform(v,y,-y,v,(t+(c[i]+m)*r)*a,(n+(l[i]+h)*r)*a);let b=Math.abs(this.#r[i])+Math.abs(this.#i[i])+Math.abs(this.#a[i])*6,x=Math.abs(this.#p[i])+Math.abs(this.#m[i])+Math.abs(this.#h[i])*6,S=Math.min(1,b/8+x/3)*.22*_;if(S>.01&&(e.globalAlpha=S,e.stroke(u[i])),e.globalAlpha=_,f){let t=f.side;e.drawImage(f.canvas,i%Y*t,(i/Y|0)*t,t,t,-t/(2*d),-t/(2*d),t/d,t/d)}else{e.save(),e.clip(u[i]),e.translate(-c[i],-l[i]),e.strokeStyle=o,e.lineWidth=j.stroke(r),e.lineJoin=`miter`;for(let t=0;t<s.length;t++)e.stroke(s[t]);e.restore()}}e.restore(),e.globalAlpha=1}}})))()}function ne(){return typeof matchMedia==`function`?matchMedia(`(prefers-reduced-motion: reduce)`):void 0}function re(e){let n=Math.max(1,Math.round(e.scale)),s=j.width*n,c=j.height*n,l=e.margin*n,f=u(`canvas`,{class:h.canvas,"aria-hidden":`true`,style:{left:`${-l}px`,top:`${-l}px`,width:`${s+2*l}px`,height:`${c+2*l}px`}}),m=[1,2,3,4,0].map(e=>u(`i`,{class:h.probe,"data-n":String(e)})),g=d(`span`,{class:e.class?`${h.mark} ${e.class}`:h.mark,style:{width:`${s}px`,height:`${c}px`},role:`img`,"aria-label":e.labels?.mark??N.mark,children:[f,m]}),_=f.getContext(`2d`),v=typeof Path2D!=`function`||!_,y=ne(),b=v||!!y?.matches,x=new Q(e.seed,e.travel),S=l+n,C=0,w={logo:[`#000`,`#000`,`#000`,`#000`],edge:`#000`},T=()=>{if(!_)return;let e=Math.min(2,globalThis.devicePixelRatio||1);e!==C&&(C=e,f.width=Math.round((s+2*l)*C),f.height=Math.round((c+2*l)*C));let t=m.map(e=>getComputedStyle(e).color);w={logo:[t[0],t[1],t[2],t[3]],edge:t[4]}},E=()=>{_&&(_.setTransform(1,0,0,1,0,0),_.clearRect(0,0,f.width,f.height),_.setTransform(C,0,0,C,0,0),x.draw(_,S,S,n,w,C))},D=0,O=!0,k=!0,A=!1,M=!1,P=!1,F=t(t=>{if(O){if(!k)A=!0,D=0;else{if(M?(M=!1,T(),!b&&(e.assemble?.()??!0)&&x.scatter(e.timing),D=0):P&&(P=!1,T()),!b){let e=D?Math.min(.05,(t-D)/1e3):1/60;D=t,x.step(e)}E(),!b&&!x.resting?F.request():D=0}}});r(g,e=>{let t=e[e.length-1];t&&(k=t.isIntersecting,k?A&&(A=!1,F.request()):(F.cancel(),(M||!x.resting)&&(A=!0)))}),y&&typeof y.addEventListener==`function`&&i(y,`change`,()=>{let t=v||y.matches;t!==b&&(b=t,b&&(x=new Q(e.seed,e.travel)),D=0,F.request())});let I=()=>{P=!0,F.request()};if(!v){p(g,I);let e,t=()=>{e?.removeEventListener(`change`,n),e=typeof matchMedia==`function`?matchMedia(`(resolution: ${globalThis.devicePixelRatio||1}dppx)`):void 0,typeof e?.addEventListener==`function`?e.addEventListener(`change`,n):e=void 0},n=()=>{t(),I()};t(),o(()=>e?.removeEventListener(`change`,n))}if(!v){let e=0,t=0,r=!1,a=()=>{let n=g.getBoundingClientRect();e=n.left,t=n.top,r=!0},o=()=>{r=!1};i(g,`pointerenter`,a),i(g.ownerDocument,`scroll`,o,{capture:!0,passive:!0}),g.ownerDocument.defaultView&&i(g.ownerDocument.defaultView,`resize`,o,{passive:!0}),i(g,`pointermove`,i=>{b||(r||a(),x.setPointer((i.clientX-e)/n-1,(i.clientY-t)/n-1),F.request())}),i(g,`pointerleave`,()=>{r=!1,b||(x.clearPointer(),F.request())}),i(g,`pointerdown`,i=>{b||(i.preventDefault(),r||a(),x.shatter((i.clientX-e)/n-1,(i.clientY-t)/n-1),F.request())})}return a(e=>{O=e,e?(M=!0,F.request()):(F.cancel(),D=0)}),o(()=>{O=!1}),g}function ie(){return(ie=e((()=>{l(),g(),$(),m(),P(),f()})))()}export{P as i,ie as n,x as r,re as t};