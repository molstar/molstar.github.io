import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,m as n,t as r,vt as i,yt as a}from"./src-D4D9o02-.js";import{n as o,t as s}from"./story-id-D89GxEXc.js";function c(e,t,n,r){let i=document.createElement(`li`),a=document.createElement(`a`);return a.href=`?path=/story/${o(e,t)}`,a.target=`_top`,a.textContent=n,i.append(a,` ${r}`),i}function l(e){let t=document.createElement(`ul`);return t.append(...e),t}function u(e){let t=document.createElement(`h3`);return t.textContent=e,t}var d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),i(),s(),d={title:`Examples/Globins/Index`},f={family:[`Examples/Globins/Rows`,`Family`],folded:[`Examples/Globins/Rows`,`Folded`],figure:[`Examples/Globins/Rows`,`Figure`],hemoglobin:[`Examples/Globins/Hemoglobin`,`Hemoglobin`],"hemoglobin-split":[`Examples/Globins/Hemoglobin`,`CopiesSplit`],scale:[`Examples/Globins/Rows`,`Scale`],"scale-navigators":[`Examples/Globins/Rows`,`ScaleWithNavigators`],lazy:[`Examples/Globins/Rows`,`Lazy`]},p=[[`Features/Rows`,`Columns`,`columns`],[`Features/Query`,`AlignmentRowsAndColumns`,`query-alignment`]],m=[[`Family`,`The residue scheme changed (a theme patch) and the logo hidden; Undo and Redo.`],[`Folded`,"The folds shown kept (`clades.keep`, one patch), a row pinned above the tree’s order."],[`Hemoglobin`,`The copies split into a block a chain and merged again into ×2.`]],h=[`Pfam PF00042 (Globin) seed, Pfam 39.0, from InterPro: CC0 1.0, cut to the 60 rows nearest human hemoglobin (HBA_HUMAN and HBB_HUMAN are not rows of this seed).`,`The organism and class of each row: ${a}.`,`PDB 4HHB, human deoxyhaemoglobin (Fermi, Perutz, Shaanan, Fourme 1984), wwPDB: CC0 1.0.`,`The tree (neighbor joining on identity), the heme contacts and the 10,000- and 10,000,000-row variants are computed here.`],g={render:()=>{let e=document.createElement(`div`);e.style.cssText=`font: 14px/1.5 system-ui, sans-serif; padding: 24px; max-width: 72ch;`;let r=document.createElement(`h2`);r.textContent=`Globins`;let i=document.createElement(`p`);i.textContent=`The globin family as Pfam’s seed alignment publishes it, its tree, and human hemoglobin (4HHB) with its hemes; generated variants for scale. Each view is one spec over this data.`;let a=l(t.filter(e=>f[e.id]).map(e=>c(...f[e.id],e.title,e.summary))),o=l(p.map(([e,t,r])=>{let i=n.find(e=>e.id===r);return c(e,t,i.title,i.summary)})),s=l(m.map(([e,t])=>c(`Examples/Globins/Editing`,e,e,t))),d=l(h.map(e=>{let t=document.createElement(`li`);return t.textContent=e,t}));return e.append(r,i,a,u(`Editing`),s,u(`Features shown on this data`),o,u(`Sources`),d),e}},_=[`Views`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => {
    const root = document.createElement('div');
    root.style.cssText = 'font: 14px/1.5 system-ui, sans-serif; padding: 24px; max-width: 72ch;';
    const h = document.createElement('h2');
    h.textContent = 'Globins';
    const intro = document.createElement('p');
    intro.textContent = 'The globin family as Pfam’s seed alignment publishes it, its tree, and human hemoglobin (4HHB) with its hemes; generated variants for scale. Each view is one spec over this data.';
    const views = list(GlobinsViews.filter(v => Where[v.id]).map(v => item(...Where[v.id], v.title, v.summary)));
    const features = list(Features.map(([title, exp, id]) => {
      const v = FeatureViews.find(x => x.id === id)!;
      return item(title, exp, v.title, v.summary);
    }));
    const editing = list(Editing.map(([exp, summary]) => item('Examples/Globins/Editing', exp, exp, summary)));
    const sources = list(Sources.map(t => {
      const li = document.createElement('li');
      li.textContent = t;
      return li;
    }));
    root.append(h, intro, views, heading('Editing'), editing, heading('Features shown on this data'), features, heading('Sources'), sources);
    return root;
  }
}`,...g.parameters?.docs?.source},description:{story:`The Globins views, the features its data shows, its editing views and its sources.`,...g.parameters?.docs?.description}}}})))()}v();export{g as Views,_ as __namedExportsOrder,d as default};