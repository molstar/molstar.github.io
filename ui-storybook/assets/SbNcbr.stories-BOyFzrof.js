import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./extension-entries-etXW83wg.js";import{a as r,n as i,o as a,r as o,t as s}from"./extension-story-voCz1ZuV.js";function c(){let e=[],t=[],n=0;for(let r=1;r<=10;r++)for(let[i,a,o,s]of[[`N`,`N`,0,0],[`CA`,`C`,1.3,.6],[`C`,`C`,2.5,-.2],[`O`,`O`,2.7,-1.4]]){n++,e.push(`ATOM ${n} ${a} ${i} ALA A 1 ${r} ${(r*3.8+o).toFixed(2)} ${(Math.sin(r*.9)*3+s).toFixed(2)} ${(Math.cos(r*.9)*3).toFixed(2)} A ${r} 1`);let c={N:-.4,CA:.1,C:.5,O:-.5}[i];t.push(`1 ${n} ${(c+Math.sin(r)*.15).toFixed(3)}`,`2 ${n} ${(c*.7+Math.cos(r)*.1).toFixed(3)}`)}return[`data_CHRG`,`_entry.id CHRG`,`loop_`,`_entity.id`,`_entity.type`,`1 polymer`,`loop_`,...[`group_PDB`,`id`,`type_symbol`,`label_atom_id`,`label_comp_id`,`label_asym_id`,`label_entity_id`,`label_seq_id`,`Cartn_x`,`Cartn_y`,`Cartn_z`,`auth_asym_id`,`auth_seq_id`,`pdbx_PDB_model_num`].map(e=>`_atom_site.${e}`),...e,`loop_`,`_sb_ncbr_partial_atomic_charges_meta.id`,`_sb_ncbr_partial_atomic_charges_meta.type`,`_sb_ncbr_partial_atomic_charges_meta.method`,`1 'empirical' 'SQE+qp/Schindler 2021 (CCD_gen)'`,`2 'empirical' 'EEM/Racek 2016 (ccd2016_npa)'`,`loop_`,`_sb_ncbr_partial_atomic_charges.type_id`,`_sb_ncbr_partial_atomic_charges.atom_id`,`_sb_ncbr_partial_atomic_charges.charge`,...t,``].join(`
`)}function l(){let e=(e,t,n,r)=>({Type:t,Id:e,Cavity:`1`,Auto:!0,Properties:{},Profile:m(n).map(e=>({...e,Y:r})),Layers:{}});return JSON.stringify({Channels:{ReviewedChannels_MOLE:[e(`1`,`Tunnel`,0,5),e(`2`,`Tunnel`,4,-5)],TransmembranePores_MOLE:[e(`3`,`Pore`,8,0)],CSATunnels_MOLE:[]}})}async function u(e,t){await e.viewer.run(`view.open`,{view:`core.tab.home`}),await e.tick();let n=await a(()=>[...e.host.querySelectorAll(`button`)].find(e=>e.textContent?.trim()===`Tunnels`));if(n?.getAttribute(`aria-expanded`)===`false`&&n.click(),await e.tick(),n?.scrollIntoView({block:`nearest`}),t===`section`)return;let r=await a(()=>e.host.querySelector(`[data-sb-ncbr-tunnels]`));s(r,`Load Tunnels`)?.click(),await e.tick()}var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{t(),o(),d={title:`Viewer/Extensions/SB NCBR`,parameters:{layout:`fullscreen`}},f=n.sbNcbr,p=`https://channelsdb2.biodata.ceitec.cz/api`,m=(e,t=8)=>Array.from({length:t},(n,r)=>({Radius:1.5+Math.sin(r)*.4,FreeRadius:1.3,T:r/(t-1),Distance:r*4,X:e+r*4,Y:0,Z:0,Charge:0})),h=e=>r(e,e=>e.startsWith(`${p}/channels/pdb/`)?l():void 0,[p]),g=(e,t,n,r)=>i({entry:f,assets:h(t),load:{data:c(),format:`mmcif`},...r?{width:r[0],height:r[1]}:{},steps:t=>u(t,e)},n),_=[`check: Home, after the downloads: "Tunnels" (v5's form: Source PDB, PDB Id(s) "1tqn") and Load Tunnels.`],v=g(`section`,`answers`,_),y=g(`loaded`,`answers`,[..._,`check: two tunnels and a pore drawn as tubes of varying width beside the chain; the structure line reads "CHRG · 40 atoms · 3 more"; the ran strip lists sb-ncbr.load-tunnels.`]),b=g(`loaded`,`never`,[..._,`check: the stage's status pill "Load tunnels" with a spinner while ChannelsDB is awaited; no tunnel drawn.`]),x=g(`loaded`,`fails`,[..._,`check: the stage's status pill in the danger color: "ChannelsDB has no tunnels for 1tqn: 503 Service Unavailable", with Retry and Show; no tunnel drawn.`]),S=i({entry:f,load:{data:c(),format:`mmcif`},steps:async e=>{await e.viewer.run(`view.open`,{view:`scene`}),await e.tick(),(await a(()=>e.host.querySelector(`[data-scene-key="${e.structure()}"]`)?.closest(`[role="treeitem"]`)))?.click(),await e.tick(),await e.plugin.extensions.load(`sb-ncbr`),await e.tick();let t=await a(()=>[...e.host.querySelectorAll(`button`)].find(e=>e.textContent?.trim()===`Charges`));t?.getAttribute(`aria-expanded`)===`false`&&t.click(),await e.tick(),t?.scrollIntoView({block:`nearest`})}},[`check: the structure picked in Scene: the last section of its inspector, "Charges", opened: "Charge set" with its two methods ("SQE+qp/Schindler 2021 (CCD_gen)", "EEM/Racek 2016 (ccd2016_npa)"); a structure whose file carries no charges has no such section.`]),C=i({entry:f,load:{data:c(),format:`mmcif`},steps:async e=>{await e.plugin.extensions.load(`sb-ncbr`),await e.viewer.run(`structure.apply-preset`,{preset:`ext:sb-ncbr-partial-charges`,mode:`replace`,target:{structures:[e.structure()],select:{all:!0}}}),await e.tick()}},[`check: atoms and residues colored by their partial charge (the negative ones red, the positive ones blue).`]),w=g(`section`,`answers`,[`check: at 380 px the form and its button fit; nothing overflows.`],[`380px`,`720px`]),T=[`TunnelsSection`,`TunnelsLoaded`,`TunnelsFetching`,`TunnelsFailed`,`Charges`,`ChargesColored`,`Narrow`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`tunnelStory('section', 'answers', home)`,...v.parameters?.docs?.source},description:{story:`Home's Tunnels section: v5's form.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`tunnelStory('loaded', 'answers', [...home, 'check: two tunnels and a pore drawn as tubes of varying width beside the chain; the structure line reads "CHRG · 40 atoms · 3 more"; the ran strip lists sb-ncbr.load-tunnels.'])`,...y.parameters?.docs?.source},description:{story:`The tunnels read from ChannelsDB and drawn.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`tunnelStory('loaded', 'never', [...home, 'check: the stage\\'s status pill "Load tunnels" with a spinner while ChannelsDB is awaited; no tunnel drawn.'])`,...b.parameters?.docs?.source},description:{story:`Reading: ChannelsDB never answers here.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`tunnelStory('loaded', 'fails', [...home, 'check: the stage\\'s status pill in the danger color: "ChannelsDB has no tunnels for 1tqn: 503 Service Unavailable", with Retry and Show; no tunnel drawn.'])`,...x.parameters?.docs?.source},description:{story:`ChannelsDB failing: the status pill names it.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    data: chargesCif(),
    format: 'mmcif'
  },
  steps: async c => {
    await c.viewer.run('view.open', {
      view: 'scene'
    });
    await c.tick();
    const root = await waitFor(() => c.host.querySelector(\`[data-scene-key="\${c.structure()}"]\`)?.closest<HTMLElement>('[role="treeitem"]'));
    root?.click();
    await c.tick();
    await c.plugin.extensions.load('sb-ncbr');
    await c.tick();
    const header = await waitFor(() => [...c.host.querySelectorAll<HTMLElement>('button')].find(b => b.textContent?.trim() === 'Charges'));
    if (header?.getAttribute('aria-expanded') === 'false') header.click();
    await c.tick();
    header?.scrollIntoView({
      block: 'nearest'
    });
  }
}, ['check: the structure picked in Scene: the last section of its inspector, "Charges", opened: "Charge set" with its two methods ("SQE+qp/Schindler 2021 (CCD_gen)", "EEM/Racek 2016 (ccd2016_npa)"); a structure whose file carries no charges has no such section.'])`,...S.parameters?.docs?.source},description:{story:`The inspector's Charges for a structure with partial charges: the charge set.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    data: chargesCif(),
    format: 'mmcif'
  },
  steps: async c => {
    await c.plugin.extensions.load('sb-ncbr');
    await c.viewer.run('structure.apply-preset', {
      preset: 'ext:sb-ncbr-partial-charges',
      mode: 'replace',
      target: {
        structures: [c.structure()],
        select: {
          all: true
        }
      }
    });
    await c.tick();
  }
}, ['check: atoms and residues colored by their partial charge (the negative ones red, the positive ones blue).'])`,...C.parameters?.docs?.source},description:{story:`The charges' look: the automatic look colored by the partial charges (v5's preset).`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`tunnelStory('section', 'answers', ['check: at 380 px the form and its button fit; nothing overflows.'], ['380px', '720px'])`,...w.parameters?.docs?.source},description:{story:`Narrow: the sheet.`,...w.parameters?.docs?.description}}}})))()}E();export{S as Charges,C as ChargesColored,w as Narrow,x as TunnelsFailed,b as TunnelsFetching,y as TunnelsLoaded,v as TunnelsSection,T as __namedExportsOrder,d as default};