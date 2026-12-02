import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,t as n}from"./src-D4D9o02-.js";import{B as r,J as i}from"./structure-CYwi8Ps3.js";import{n as a,t as o}from"./story-id-D89GxEXc.js";function s(e,t,n){let r=document.createElement(`a`);return r.href=`?path=/story/${a(e,t)}`,r.target=`_top`,r.textContent=n,r}var c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o(),c={title:`Examples/Complex/Index`},l={blocks:[`Examples/Complex/Blocks`,`Row`],"blocks-split":[`Examples/Complex/Blocks`,`Split`],"blocks-stacked":[`Examples/Complex/Blocks`,`Stacked`],"blocks-stacked-split":[`Examples/Complex/Blocks`,`StackedSplit`],"blocks-ring":[`Examples/Complex/Blocks`,`OnARing`],contacts:[`Examples/Complex/PAE and contacts`,`Contacts`],pae:[`Examples/Complex/PAE and contacts`,`Pae`],"complex-grid":[`Examples/Complex/PAE and contacts`,`OverTheComplex`],confidence:[`Examples/Complex/Views`,`Confidence`],ligands:[`Examples/Complex/Views`,`Ligands`],"ligands-atoms":[`Examples/Complex/Views`,`AtpPerAtom`],text:[`Examples/Complex/Views`,`Text`],units:[`Examples/Complex/Views`,`AsAComplex`],"units-atoms":[`Examples/Complex/Views`,`AsAComplexAtpAtoms`]},u=[[`Examples/Complex/Blocks`,`Editing`,`Editing`,`Bookmark the interface; merge and split the copies; undo, redo.`],[`Examples/Complex/Views`,`Copies`,`Copies at scale`,`200 copies of CDK2 merged into one block, split by a patch.`],[`Examples/Complex/Views`,`Confidence`,`Themes`,`The confidence’s bins changed by one theme patch.`],[`Examples/Complex/Views`,`Ligands`,`Filters`,`The ligands of entries past 2 Å hidden by a filter in each layer’s data.`]],d={render:()=>{let e=document.createElement(`div`);e.style.cssText=`font: var(--msui-text-sm, 14px) / 1.5 var(--msui-font-sans, system-ui, sans-serif); padding: 24px; max-width: 80ch; color: var(--msui-text, inherit); background: var(--msui-bg, transparent); min-height: 100vh;`;let n=(e,t)=>{let n=document.createElement(e);return n.textContent=t,n},i=e=>{let t=document.createElement(`p`);return t.textContent=e,t},a=document.createElement(`ul`);for(let e of t){let t=l[e.id],n=document.createElement(`li`);n.append(t?s(t[0],t[1],e.title):e.title,` ${e.summary}`),a.append(n)}let o=document.createElement(`ul`);for(let[e,t,n,r]of u){let i=document.createElement(`li`);i.append(s(e,t,n),` ${r}`),o.append(i)}let c=document.createElement(`ul`);return e.append(n(`h2`,`Complex: CDK2 with cyclin A`),i(`The crystal PDB 1FIN (two copies of the complex, an ATP on each CDK2) and the ligands of six CC0 entries of CDK2; the prediction of each chain from AlphaFold DB, their UniProt entries. Each view is one spec over this data.`),a,n(`h3`,`Features shown on this data`),o,n(`h3`,`Sources, licences and attributions`),c,n(`h3`,`Generated and derived`),i(`Derived at recording, from the coordinates: the contacts within 4 Å between heavy atoms across each copy’s chains, and each ligand’s contacting residues. Generated in code: the PAE over the complex (synthetic: no permissive prediction of the complex was found; low across 1FIN’s interface, from a seed), and the 200 copies of the scale view. Curated in code: the PSTAIRE helix, the activation loop and the cyclin box folds (UniProt has no feature of them). AlphaFill’s transplants are not taken: its usage policy (${r.url}, checked ${r.checked}) states no CC BY 4.0 or looser licence.`)),fetch(`fixtures/complex/sources.json`).then(e=>e.ok?e.json():Promise.reject(Error(`${e.status}`))).then(e=>{for(let t of e){let e=document.createElement(`li`);e.textContent=`${t.file}: ${t.entry}. ${t.licence.join(`, `)}; ${t.attribution}. Changed: ${t.trimmed}.${t.derived===`none`?``:` Derived: ${t.derived}.`}`,c.append(e)}}).catch(e=>{c.append(i(`The sources could not be read: ${e instanceof Error?e.message:String(e)}`))}),e}},f=[`Views`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => {
    const root = document.createElement('div');
    root.style.cssText = 'font: var(--msui-text-sm, 14px) / 1.5 var(--msui-font-sans, system-ui, sans-serif); padding: 24px; max-width: 80ch; color: var(--msui-text, inherit); background: var(--msui-bg, transparent); min-height: 100vh;';
    const h = (level: 'h2' | 'h3', text: string) => {
      const el = document.createElement(level);
      el.textContent = text;
      return el;
    };
    const p = (text: string) => {
      const el = document.createElement('p');
      el.textContent = text;
      return el;
    };
    const views = document.createElement('ul');
    for (const v of ComplexViews) {
      const where = ComplexStories[v.id];
      const li = document.createElement('li');
      li.append(where ? link(where[0], where[1], v.title) : v.title, \` \${v.summary}\`);
      views.append(li);
    }
    const features = document.createElement('ul');
    for (const [title, name, label, summary] of Features) {
      const li = document.createElement('li');
      li.append(link(title, name, label), \` \${summary}\`);
      features.append(li);
    }
    const sources = document.createElement('ul');
    root.append(h('h2', 'Complex: CDK2 with cyclin A'), p('The crystal PDB 1FIN (two copies of the complex, an ATP on each CDK2) and the ligands of six CC0 entries of CDK2; the prediction of each chain from AlphaFold DB, their UniProt entries. Each view is one spec over this data.'), views, h('h3', 'Features shown on this data'), features, h('h3', 'Sources, licences and attributions'), sources, h('h3', 'Generated and derived'), p(\`Derived at recording, from the coordinates: the contacts within 4 Å between heavy atoms across each copy’s chains, and each ligand’s contacting residues. Generated in code: the PAE over the complex (synthetic: no permissive prediction of the complex was found; low across 1FIN’s interface, from a seed), and the 200 copies of the scale view. Curated in code: the PSTAIRE helix, the activation loop and the cyclin box folds (UniProt has no feature of them). AlphaFill’s transplants are not taken: its usage policy (\${AlphaFillPolicy.url}, checked \${AlphaFillPolicy.checked}) states no CC BY 4.0 or looser licence.\`));
    // the provenance as recorded, read the way the views read the fixtures
    void fetch('fixtures/complex/sources.json').then(r => r.ok ? r.json() : Promise.reject(new Error(\`\${r.status}\`))).then((rows: SourceRow[]) => {
      for (const r of rows) {
        const li = document.createElement('li');
        // a CC BY source's changes stated (its \`trimmed\`), as the licence asks
        li.textContent = \`\${r.file}: \${r.entry}. \${r.licence.join(', ')}; \${r.attribution}. Changed: \${r.trimmed}.\${r.derived !== 'none' ? \` Derived: \${r.derived}.\` : ''}\`;
        sources.append(li);
      }
    }).catch((e: unknown) => {
      sources.append(p(\`The sources could not be read: \${e instanceof Error ? e.message : String(e)}\`));
    });
    return root;
  }
}`,...d.parameters?.docs?.source},description:{story:`The views of the Complex dataset, its sources, licences and attributions, and what is derived or generated.`,...d.parameters?.docs?.description}}}})))()}p();export{d as Views,f as __namedExportsOrder,c as default};