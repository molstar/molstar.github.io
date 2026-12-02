import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{I as t,t as n}from"./src-D4D9o02-.js";import{n as r,t as i}from"./story-id-D89GxEXc.js";function a(e,t,n){let i=document.createElement(`li`),a=document.createElement(`a`);return a.href=`?path=/story/${r(`Examples/Genomes/Views`,s[e])}`,a.target=`_top`,a.textContent=t,i.append(a,` ${n}`),i}var o,s,c,l,u;function d(){return(d=e((()=>{n(),i(),o={title:`Examples/Genomes/Index`},s={synteny:`Synteny`,"dot-plot":`DotPlot`,signal:`Signal`,samples:`Samples`,methylation:`Methylation`,transcripts:`Transcripts`,"by-name":`ByName`,names:`NamesAliased`,"contact-map":`ContactMap`,manhattan:`Manhattan`,liftover:`Liftover`},c=[[`Generated (LicenseRef-seq-generated)`,"two toy genomes (A prefixed, B unprefixed), A′ (A revised), their alignment and map in the seq format, 150 genes as GFF3 and GTF, a bedGraph, a VCF of 40 samples (the four bgzipped with their tabix indexes), methylation, the dot plot’s and the Hi-C’s grid tiles: made by `generateGenomes` from one seed (core’s PCG and hash3), byte-identical to the committed files; the letters of both toys from an in-memory adapter, never stored."],[`Recorded (the formats’ stories)`,"UCSC hg38 cytoBandIdeo, Ensembl 116’s GFF3 and GENCODE 50’s GTF around TP53, NCBI ClinVar of 2024-01-07 with its index: their licences and attributions in `fixtures/genomes/sources.json`."]],l={render:()=>{let e=document.createElement(`div`);e.style.cssText=`font: 14px/1.5 system-ui, sans-serif; padding: 24px; max-width: 72ch;`;let n=document.createElement(`h2`);n.textContent=`Genomes`;let r=document.createElement(`ul`);r.append(...t.map(e=>a(e.id,e.title,e.summary)));let i=document.createElement(`h3`);i.textContent=`Sources`;let o=document.createElement(`ul`);for(let[e,t]of c){let n=document.createElement(`li`);n.append(`${e}: ${t}`),o.append(n)}let s=document.createElement(`p`);return s.textContent=`The genome ring and both genomes on one ring are the ring extension’s stories.`,e.append(n,r,i,o,s),e}},u=[`Views`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => {
    const root = document.createElement('div');
    root.style.cssText = 'font: 14px/1.5 system-ui, sans-serif; padding: 24px; max-width: 72ch;';
    const h = document.createElement('h2');
    h.textContent = 'Genomes';
    const ul = document.createElement('ul');
    ul.append(...GenomesViews.map(v => item(v.id, v.title, v.summary)));
    const h2 = document.createElement('h3');
    h2.textContent = 'Sources';
    const sources = document.createElement('ul');
    for (const [title, summary] of Sources) {
      const li = document.createElement('li');
      li.append(\`\${title}: \${summary}\`);
      sources.append(li);
    }
    const ring = document.createElement('p');
    ring.textContent = 'The genome ring and both genomes on one ring are the ring extension’s stories.';
    root.append(h, ul, h2, sources, ring);
    return root;
  }
}`,...l.parameters?.docs?.source},description:{story:`The views of the Genomes dataset, and its sources.`,...l.parameters?.docs?.description}}}})))()}d();export{l as Views,u as __namedExportsOrder,o as default};