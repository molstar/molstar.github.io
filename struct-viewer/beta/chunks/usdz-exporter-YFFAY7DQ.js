import{a as P,b as q}from"./chunk-GPLLFEJC.js";import"./chunk-IL3TY776.js";import{a as K}from"./chunk-RXLR3BK6.js";import"./chunk-NUR5P4VW.js";import"./chunk-OICERLNK.js";import"./chunk-YPX4ESRJ.js";import"./chunk-DT3IHN37.js";import"./chunk-7UTSRZNG.js";import{kc as G}from"./chunk-26XVQRY7.js";import"./chunk-MM4RKGX7.js";import"./chunk-UIUMEN7T.js";import"./chunk-Z3W6OGTK.js";import"./chunk-DOV4IORW.js";import"./chunk-TCJR6G2S.js";import"./chunk-SDPGBCOM.js";import"./chunk-KHBNYRDQ.js";import"./chunk-ZM7EYYM2.js";import"./chunk-Y4XCVQYR.js";import"./chunk-KCCHLY73.js";import"./chunk-HB5OC25T.js";import"./chunk-HW3TKN7O.js";import"./chunk-LY7M3VIQ.js";import"./chunk-THTW6L3U.js";import"./chunk-FZYZ73KX.js";import"./chunk-4FI25G36.js";import"./chunk-YDS3LXBF.js";import"./chunk-Z3I26EHM.js";import"./chunk-ZPJJHOTF.js";import"./chunk-NGXQOEQK.js";import{c as D,e as h,f as y}from"./chunk-SGZ3LKNF.js";import{b as r}from"./chunk-ILV4KC5L.js";import"./chunk-KUFGBPC7.js";import"./chunk-7T65IWHI.js";import"./chunk-YI3FAVTY.js";import"./chunk-KRJHVWVT.js";import"./chunk-XW35R67J.js";import"./chunk-UYVXM5RY.js";import"./chunk-MFSJ7OFI.js";import"./chunk-KJQ3B2YU.js";import{t as I}from"./chunk-Z5QXMEAB.js";import{o as E}from"./chunk-LTHBOSW7.js";import"./chunk-TXTUFSPV.js";import"./chunk-O7S4G7CB.js";import"./chunk-GDKFO5AO.js";import"./chunk-YJ4BGMO5.js";import"./chunk-VC46IEJQ.js";var L=y.fromArray,re=y.transformMat4,ae=y.transformMat3,ne=D.directionTransform,W=class u extends q{constructor(n,a){super();this.fileExtension="usdz";this.meshes=[];this.materials=[];this.materialMap=new Map;let t=h();h.fromUniformScaling(t,Math.min(1/(a*2),1)),h.translate(t,t,y.create(-(n.min[0]+n.max[0])/2,-n.min[1],-(n.min[2]+n.max[2])/2)),this.centerTransform=t}addMaterial(n,a,t,i){let f=`${n}|${a}|${t}|${i}`;if(this.materialMap.has(f))return this.materialMap.get(f);let s=this.materialMap.size;this.materialMap.set(f,s);let[g,p,x]=I.toRgbNormalized(n).map(o=>Math.round(o*1e3)/1e3);return this.materials.push(`
def Material "material${s}"
{
    token outputs:surface.connect = </material${s}/shader.outputs:surface>
    def Shader "shader"
    {
        uniform token info:id = "UsdPreviewSurface"
        color3f inputs:diffuseColor = (${g},${p},${x})
        float inputs:opacity = ${a}
        float inputs:metallic = ${t}
        float inputs:roughness = ${i}
        token outputs:surface
    }
}
`),s}async addMeshWithColors(n){let{mesh:a,values:t,isGeoTexture:i,mode:f,graphics:s,ctx:g}=n;if(f!=="triangles")return;let p=h(),x=D(),o=y(),S=i?4:3,T=t.colorType.ref.value,U=t.overpaintType.ref.value,B=t.transparencyType.ref.value,H=t.uAlpha.ref.value,J=G(t),k=t.uInstanceCount.ref.value,Q=t.uMetalness.ref.value,X=t.uRoughness.ref.value,j;s&&a&&(T==="volume"||T==="volumeInstance")&&(j=await u.getInterpolatedColors(s,{vertices:a.vertices,vertexCount:a.vertexCount,values:t,stride:S,colorType:T}));let F;if(s&&a&&U==="volumeInstance"){let c=i?4:3;F=await u.getInterpolatedOverpaint(s,{vertices:a.vertices,vertexCount:a.vertexCount,values:t,stride:c,colorType:U})}let R;if(s&&a&&B==="volumeInstance"){let c=i?4:3;R=await u.getInterpolatedTransparency(s,{vertices:a.vertices,vertexCount:a.vertexCount,values:t,stride:c,colorType:B})}await g.update({isIndeterminate:!1,current:0,max:k});for(let c=0;c<k;++c){g.shouldUpdate&&await g.update({current:c+1});let{vertices:Y,normals:Z,indices:O,groups:_,vertexCount:C,drawCount:w,vertexMapping:ee}=u.getInstance(n,c);h.fromArray(p,J,c*16),h.mul(p,this.centerTransform,p),ne(x,p);let l=r.create(),m=r.create(),b=r.create();for(let e=0;e<C;++e)re(o,L(o,Y,e*S),p),r.writeSafe(l,e===0?"(":",("),r.writeFloat(l,o[0],1e4),r.writeSafe(l,","),r.writeFloat(l,o[1],1e4),r.writeSafe(l,","),r.writeFloat(l,o[2],1e4),r.writeSafe(l,")");for(let e=0;e<C;++e)ae(o,L(o,Z,e*S),x),r.writeSafe(m,e===0?"(":",("),r.writeFloat(m,o[0],100),r.writeSafe(m,","),r.writeFloat(m,o[1],100),r.writeSafe(m,","),r.writeFloat(m,o[2],100),r.writeSafe(m,")");let V={values:t,groups:_,vertexCount:C,instanceIndex:c,isGeoTexture:i,mode:f,vertexMapping:ee};for(let e=0;e<w;++e){let d=i?e:O[e];e>0&&r.writeSafe(b,","),r.writeInteger(b,d)}let A=new Uint8Array(w*3);for(let e=0;e<w;e+=3){let d=i?e:O[e],v=u.getColor(d,V,j,F);I.toArray(v,A,e)}u.quantizeColors(A,C);let M=new Map;for(let e=0;e<w;e+=3){let d=I.fromArray(A,e),v=u.getTransparency(e,V,R),te=Math.round(H*(1-v)*10)/10,N=this.addMaterial(d,te,Q,X),$=M.get(N);$===void 0&&($=[],M.set(N,$)),$.push(e/3)}let z;if(M.size===1)z=`rel material:binding = </material${M.keys().next().value}>`;else{let e=[];M.forEach((d,v)=>{e.push(`
    def GeomSubset "g${v}"
    {
        uniform token elementType = "face"
        uniform token familyName = "materialBind"
        int[] indices = [${d.join(",")}]
        rel material:binding = </material${v}>
    }
`)}),z=e.join("")}this.meshes.push(`
def Mesh "mesh${this.meshes.length}"
{
    int[] faceVertexCounts = [${new Array(w/3).fill(3).join(",")}]
    int[] faceVertexIndices = [${r.getString(b)}]
    point3f[] points = [${r.getString(l)}]
    normal3f[] primvars:normals = [${r.getString(m)}] (
        interpolation = "vertex"
    )
    uniform token subdivisionScheme = "none"
    ${z}
}
`)}}async getData(n){let t=[`#usda 1.0
(
    customLayerData = {
        string creator = "Mol* ${K}"
    }
    metersPerUnit = 1
)
`,...this.materials,...this.meshes].join(""),i=new Uint8Array(t.length);return P(i,t),{usdz:await E(n,{"model.usda":i},!0)}}async getBlob(n){let{usdz:a}=await this.getData(n);return new Blob([a],{type:"model/vnd.usdz+zip"})}};export{W as UsdzExporter};
