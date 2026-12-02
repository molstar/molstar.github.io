import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./extension-entries-etXW83wg.js";import{n as r,r as i}from"./extension-story-voCz1ZuV.js";import{n as a}from"./testing-cifs-BwwSDnK0.js";var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{t(),i(),o={title:`Viewer/Extensions/wwPDB`,parameters:{layout:`fullscreen`}},s=n.wwpdb,c=`data_ACT
_chem_comp.id ACT
_chem_comp.name 'ACETATE ION'
_chem_comp.type NON-POLYMER
_chem_comp.pdbx_formal_charge -1
loop_
_chem_comp_atom.comp_id
_chem_comp_atom.atom_id
_chem_comp_atom.type_symbol
_chem_comp_atom.charge
_chem_comp_atom.pdbx_aromatic_flag
_chem_comp_atom.model_Cartn_x
_chem_comp_atom.model_Cartn_y
_chem_comp_atom.model_Cartn_z
_chem_comp_atom.pdbx_model_Cartn_x_ideal
_chem_comp_atom.pdbx_model_Cartn_y_ideal
_chem_comp_atom.pdbx_model_Cartn_z_ideal
_chem_comp_atom.pdbx_ordinal
ACT C  C 0  N 10.0 10.0 10.0 0.0 0.0 0.0 1
ACT O1 O 0  N 11.2 10.0 10.0 1.2 0.0 0.0 2
ACT O2 O -1 N 9.4 11.0 10.0 -0.6 1.0 0.0 3
ACT CH3 C 0 N 9.3 8.7 10.0 -0.7 -1.3 0.0 4
loop_
_chem_comp_bond.comp_id
_chem_comp_bond.atom_id_1
_chem_comp_bond.atom_id_2
_chem_comp_bond.value_order
_chem_comp_bond.pdbx_aromatic_flag
_chem_comp_bond.pdbx_ordinal
ACT C O1 DOUB N 1
ACT C O2 SING N 2
ACT C CH3 SING N 3
`,l=()=>`${a().replace(/HEME/g,`1TQN`)}loop_
_struct_conn.id
_struct_conn.conn_type_id
_struct_conn.ptnr1_label_asym_id
_struct_conn.ptnr1_label_comp_id
_struct_conn.ptnr1_label_seq_id
_struct_conn.ptnr1_label_atom_id
_struct_conn.pdbx_ptnr1_label_alt_id
_struct_conn.pdbx_ptnr1_PDB_ins_code
_struct_conn.ptnr1_auth_seq_id
_struct_conn.ptnr2_label_asym_id
_struct_conn.ptnr2_label_comp_id
_struct_conn.ptnr2_label_seq_id
_struct_conn.ptnr2_label_atom_id
_struct_conn.pdbx_ptnr2_label_alt_id
_struct_conn.pdbx_ptnr2_PDB_ins_code
_struct_conn.ptnr2_auth_seq_id
_struct_conn.pdbx_dist_value
metalc1 metalc A MET 1 SD ? ? 23 B HEM . FE ? ? 508 2.30
`,u=e=>({data:c,format:`mmcif`,extra:{models:`structures`,hierarchy:{id:`ext:wwpdb-chemical-component-hierarchy`,...e?{params:e}:{}}}}),d=r({entry:s,load:u(),steps:e=>e.tick()},[`check: acetate as ball and stick with its double bond, the "Ideal" structure shown and the "Model" one hidden (two structures in the Scene, their components named Ideal and Model).`]),f=r({entry:s,load:u({showOriginalCoordinates:!1,shownCoordinateType:`both`}),steps:e=>e.tick()},[`check: one acetate drawing ("2 structures · 8 atoms", the pill "Loaded data (2)"): the model's atoms coincide with the ideal's, both shown.`]),p=async e=>{await e.plugin.extensions.load(`wwpdb`),await e.viewer.run(`wwpdb.inspect-connection`,{structure:e.structure(),id:`metalc1`}),await e.tick()},m=r({entry:s,load:{data:l(),format:`mmcif`},steps:p},[`check: the methionine and the heme's iron shown as ball and stick (the connection metalc1, 2.30 Å) and the camera on them; the ran strip lists wwpdb.inspect-connection.`]),h=r({entry:s,load:u(),width:`380px`,height:`720px`,steps:e=>e.tick()},[`check: at 380 px the canvas and the panel fit; nothing overflows.`]),g=[`ChemicalComponent`,`Superposed`,`Connection`,`Narrow`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: ccd(),
  steps: c => c.tick()
}, ['check: acetate as ball and stick with its double bond, the "Ideal" structure shown and the "Model" one hidden (two structures in the Scene, their components named Ideal and Model).'])`,...d.parameters?.docs?.source},description:{story:`A chemical component: its ideal and model coordinates two structures (the model's hidden), v5's hierarchy.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: ccd({
    showOriginalCoordinates: false,
    shownCoordinateType: 'both'
  }),
  steps: c => c.tick()
}, ['check: one acetate drawing ("2 structures · 8 atoms", the pill "Loaded data (2)"): the model\\'s atoms coincide with the ideal\\'s, both shown.'])`,...f.parameters?.docs?.source},description:{story:`The model superposed on the ideal: both shown.`,...f.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: {
    data: connCif(),
    format: 'mmcif'
  },
  steps: inspect
}, ["check: the methionine and the heme's iron shown as ball and stick (the connection metalc1, 2.30 Å) and the camera on them; the ran strip lists wwpdb.inspect-connection."])`,...m.parameters?.docs?.source},description:{story:`A connection inspected: its two residues shown with their atoms, the camera on them.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`extensionStory({
  entry,
  load: ccd(),
  width: '380px',
  height: '720px',
  steps: c => c.tick()
}, ['check: at 380 px the canvas and the panel fit; nothing overflows.'])`,...h.parameters?.docs?.source},description:{story:`Narrow: the sheet.`,...h.parameters?.docs?.description}}}})))()}_();export{d as ChemicalComponent,m as Connection,h as Narrow,f as Superposed,g as __namedExportsOrder,o as default};