import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,s as n,t as r}from"./mat4-CKNr-JXi.js";import{t as i}from"./linear-algebra-B3XK0F-M.js";import{t as a}from"./task-CE9a0CKC.js";import{r as o}from"./util-CGiRYJQp.js";import{t as s}from"./string-builder-DzR4latS.js";import{a as c,t as l}from"./color-D0cyPC7Z.js";import{d as u,s as d}from"./zip-C7esGuzE.js";import{a as f}from"./boundary-helper-GGqIJp9a.js";import{g as p,y as m}from"./base-b8UTfPES.js";import{n as h,t as g}from"./version-Du71LH1F.js";import{n as _,r as v,t as y}from"./mesh-exporter-B7jXdmu2.js";var b,x,S,C,w;function T(){return(T=e((()=>{f(),i(),h(),a(),o(),c(),d(),_(),m(),b=n.fromArray,x=n.transformMat4,S=n.transformMat3,C=t.directionTransform,w=class e extends y{addMaterial(e,t,n,r){let i=`${e}|${t}|${n}|${r}`;if(this.materialMap.has(i))return this.materialMap.get(i);let a=this.materialMap.size;this.materialMap.set(i,a);let[o,s,c]=l.toRgbNormalized(e).map(e=>Math.round(e*1e3)/1e3);return this.materials.push(`
def Material "material${a}"
{
    token outputs:surface.connect = </material${a}/shader.outputs:surface>
    def Shader "shader"
    {
        uniform token info:id = "UsdPreviewSurface"
        color3f inputs:diffuseColor = (${o},${s},${c})
        float inputs:opacity = ${t}
        float inputs:metallic = ${n}
        float inputs:roughness = ${r}
        token outputs:surface
    }
}
`),a}async addMeshWithColors(i){let{mesh:a,values:o,isGeoTexture:c,mode:u,graphics:d,ctx:f}=i;if(u!==`triangles`)return;let m=r(),h=t(),g=n(),_=c?4:3,v=o.colorType.ref.value,y=o.overpaintType.ref.value,w=o.transparencyType.ref.value,T=o.uAlpha.ref.value,E=p(o),D=o.uInstanceCount.ref.value,O=o.uMetalness.ref.value,k=o.uRoughness.ref.value,A;d&&a&&(v===`volume`||v===`volumeInstance`)&&(A=await e.getInterpolatedColors(d,{vertices:a.vertices,vertexCount:a.vertexCount,values:o,stride:_,colorType:v}));let j;if(d&&a&&y===`volumeInstance`){let t=c?4:3;j=await e.getInterpolatedOverpaint(d,{vertices:a.vertices,vertexCount:a.vertexCount,values:o,stride:t,colorType:y})}let M;if(d&&a&&w===`volumeInstance`){let t=c?4:3;M=await e.getInterpolatedTransparency(d,{vertices:a.vertices,vertexCount:a.vertexCount,values:o,stride:t,colorType:w})}await f.update({isIndeterminate:!1,current:0,max:D});for(let t=0;t<D;++t){f.shouldUpdate&&await f.update({current:t+1});let{vertices:n,normals:a,indices:d,groups:p,vertexCount:v,drawCount:y,vertexMapping:w}=e.getInstance(i,t);r.fromArray(m,E,t*16),r.mul(m,this.centerTransform,m),C(h,m);let D=s.create(),N=s.create(),P=s.create();for(let e=0;e<v;++e)x(g,b(g,n,e*_),m),s.writeSafe(D,e===0?`(`:`,(`),s.writeFloat(D,g[0],1e4),s.writeSafe(D,`,`),s.writeFloat(D,g[1],1e4),s.writeSafe(D,`,`),s.writeFloat(D,g[2],1e4),s.writeSafe(D,`)`);for(let e=0;e<v;++e)S(g,b(g,a,e*_),h),s.writeSafe(N,e===0?`(`:`,(`),s.writeFloat(N,g[0],100),s.writeSafe(N,`,`),s.writeFloat(N,g[1],100),s.writeSafe(N,`,`),s.writeFloat(N,g[2],100),s.writeSafe(N,`)`);let F={values:o,groups:p,vertexCount:v,instanceIndex:t,isGeoTexture:c,mode:u,vertexMapping:w};for(let e=0;e<y;++e){let t=c?e:d[e];e>0&&s.writeSafe(P,`,`),s.writeInteger(P,t)}let I=new Uint8Array(y*3);for(let t=0;t<y;t+=3){let n=c?t:d[t],r=e.getColor(n,F,A,j);l.toArray(r,I,t)}e.quantizeColors(I,v);let L=new Map;for(let t=0;t<y;t+=3){let n=l.fromArray(I,t),r=e.getTransparency(t,F,M),i=Math.round(T*(1-r)*10)/10,a=this.addMaterial(n,i,O,k),o=L.get(a);o===void 0&&(o=[],L.set(a,o)),o.push(t/3)}let R;if(L.size===1)R=`rel material:binding = </material${L.keys().next().value}>`;else{let e=[];L.forEach((t,n)=>{e.push(`
    def GeomSubset "g${n}"
    {
        uniform token elementType = "face"
        uniform token familyName = "materialBind"
        int[] indices = [${t.join(`,`)}]
        rel material:binding = </material${n}>
    }
`)}),R=e.join(``)}this.meshes.push(`
def Mesh "mesh${this.meshes.length}"
{
    int[] faceVertexCounts = [${Array(y/3).fill(3).join(`,`)}]
    int[] faceVertexIndices = [${s.getString(P)}]
    point3f[] points = [${s.getString(D)}]
    normal3f[] primvars:normals = [${s.getString(N)}] (
        interpolation = "vertex"
    )
    uniform token subdivisionScheme = "none"
    ${R}
}
`)}}async getData(e){let t=[`#usda 1.0
(
    customLayerData = {
        string creator = "Mol* ${g}"
    }
    metersPerUnit = 1
)
`,...this.materials,...this.meshes].join(``),n=new Uint8Array(t.length);return v(n,t),{usdz:await u(e,{"model.usda":n},!0)}}async getBlob(e){let{usdz:t}=await this.getData(e);return new Blob([t],{type:`model/vnd.usdz+zip`})}constructor(e,t){super(),this.fileExtension=`usdz`,this.meshes=[],this.materials=[],this.materialMap=new Map;let i=r();r.fromUniformScaling(i,Math.min(1/(t*2),1)),r.translate(i,i,n.create(-(e.min[0]+e.max[0])/2,-e.min[1],-(e.min[2]+e.max[2])/2)),this.centerTransform=i}}})))()}T();export{w as UsdzExporter};