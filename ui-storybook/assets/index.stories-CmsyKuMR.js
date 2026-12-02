import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{S as t,t as n,x as r}from"./src-D4D9o02-.js";import{n as i,t as a}from"./story-id-D89GxEXc.js";function o(e,t,n){let r=document.createElement(`li`),a=document.createElement(`a`);return a.href=`?path=/story/${i(`Examples/tRNA/Views`,c[e])}`,a.target=`_top`,a.textContent=t,r.append(a,` ${n}`),r}var s,c,l,u,d;function f(){return(f=e((()=>{n(),a(),s={title:`Examples/tRNA/Index`},c={arcs:`Arcs`,split:`SplitCrossing`,ring:`Chords`,"dot-plot":`DotPlot`,"seed-row":`SeedRow`,seed:`Seed`,"seed-chain":`SeedAndChain`,"dot-plot-scale":`DotPlotScale`},l=[[`Pairs`,`arcs nested and crossing on one system (1EHZ), chords on a ring, dots on a grid.`],[`Grid and dot plots`,`the covariation above the diagonal and the structure’s pairs below, a crosshair, a rectangle.`],[`Rows and the logo`,`the seed’s 954 rows under their conservation logo.`],[`Editing`,"the tertiary pairs hidden by a filter in the arcs’ `data`; the covariation’s palette changed; each a patch, undone."]],u={render:()=>{let e=document.createElement(`div`);e.style.cssText=`font: 14px/1.5 system-ui, sans-serif; padding: 24px; max-width: 72ch;`;let n=document.createElement(`h2`);n.textContent=`tRNA`;let i=document.createElement(`p`);i.textContent="Yeast tRNA-Phe (PDB 1EHZ, chain A: 76 nucleotides, 14 modified residues, 27 base pairs of the entry’s own table) and the Rfam RF00005 seed (954 rows). Each view is one spec over this data; 1EHZ’s place in the seed and the covariation of its positions are computed from the two recorded files by code in the dataset (`derive.ts`) and committed as generated data (`derived-data.ts`, regenerated and checked by a test), so a view builds without reading the seed.";let a=document.createElement(`ul`);a.append(...[...t,r].map(e=>o(e.id,e.title,e.summary)));let s=document.createElement(`h3`);s.textContent=`Features shown on this data`;let c=document.createElement(`ul`);for(let[e,t]of l){let n=document.createElement(`li`);n.append(`${e}: ${t}`),c.append(n)}return e.append(n,i,a,s,c),e}},d=[`Views`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => {
    const root = document.createElement('div');
    root.style.cssText = 'font: 14px/1.5 system-ui, sans-serif; padding: 24px; max-width: 72ch;';
    const h = document.createElement('h2');
    h.textContent = 'tRNA';
    const intro = document.createElement('p');
    intro.textContent = 'Yeast tRNA-Phe (PDB 1EHZ, chain A: 76 nucleotides, 14 modified residues, 27 base pairs of the entry’s own table) and the Rfam RF00005 seed (954 rows). Each view is one spec over this data; 1EHZ’s place in the seed and the covariation of its positions are computed from the two recorded files by code in the dataset (\`derive.ts\`) and committed as generated data (\`derived-data.ts\`, regenerated and checked by a test), so a view builds without reading the seed.';
    const ul = document.createElement('ul');
    ul.append(...[...TrnaViews, TrnaScaleView].map(v => item(v.id, v.title, v.summary)));
    const h2 = document.createElement('h3');
    h2.textContent = 'Features shown on this data';
    const features = document.createElement('ul');
    for (const [title, summary] of Features) {
      const li = document.createElement('li');
      li.append(\`\${title}: \${summary}\`);
      features.append(li);
    }
    root.append(h, intro, ul, h2, features);
    return root;
  }
}`,...u.parameters?.docs?.source},description:{story:`The views of the tRNA dataset, and the features its data shows.`,...u.parameters?.docs?.description}}}})))()}f();export{u as Views,d as __namedExportsOrder,s as default};