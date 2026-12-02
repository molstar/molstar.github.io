import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,t as n,y as r}from"./src-D4D9o02-.js";import{n as i,t as a}from"./structure-link-root-Ct7o-xO6.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),a(),o={title:`Features/Structure link`},s=e=>r.find(t=>t.id===e),c=e=>t.find(t=>t.id===e),l={render:()=>i({view:s(`structure`),dataset:`p53`,hint:`Hover a residue of P04637: it lights on every chain of the structure. Hover a cell of a chain (or the zinc chip): it lights on P04637 and on that chain. The dashed gaps are unmodeled ends: they light nothing.`})},u={render:()=>i({view:s(`structure`),dataset:`p53`,latency:600,hint:`The fake tells Seq* what it hovers 600 ms late. Sweep the pointer across the fake and back to P04637: the stale messages do not take the hover from the pointer.`})},d={render:()=>i({view:s(`structure-split`),dataset:`p53`,hint:`Click or drag on P04637 to select; click a cell in the fake to select there (Cmd/Ctrl+click toggles, Esc clears). "Select chain" and "Within 5 Å" select in the fake alone: Seq* receives them and reveals them.`})},f={render:()=>i({view:c(`units`),dataset:`complex`,hint:`1FIN: CDK2 and cyclin A, two copies, an ATP on each CDK2. Double-click a residue in either view to focus it; Alt+Left goes back to the previous focus (the fake’s frame follows); before the first focus there is no residue to name, so it stays. The dashed frame in the fake is its camera; it moves over the time the jump took.`})},p={render:()=>i({view:s(`structure-compare`),dataset:`p53`,chooseMap:!0,hint:`Hover a residue of P04637: the two sections of the complex light neighbors (one follows SIFTS, the other the alignment, shifted by one). The fake lights what the link’s map says, and the line above it names the residues lit (a cell there is 4 px: read the numbers; the alignment’s map puts each one number lower); the toggle changes the map the link goes through.`})},m={render:()=>i({view:s(`structure`),dataset:`p53`,colorBy:!0,hint:`Click the box icon in a track’s header (or open its menu): the structure is colored by that track, on every chain it reaches. The gaps stay gray: the structure has no atoms there.`})},h=[`HoverBothWays`,`HoverWithLatency`,`SelectionBothWays`,`FocusAndBack`,`ChainMaps`,`ColorByThisTrack`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => structureLinkStory({
    view: p53('structure'),
    dataset: 'p53',
    hint: 'Hover a residue of P04637: it lights on every chain of the structure. Hover a cell of a chain (or the zinc chip): it lights on P04637 and on that chain. The dashed gaps are unmodeled ends: they light nothing.'
  })
}`,...l.parameters?.docs?.source},description:{story:`Hover R175 on P04637: the same residue lights on every chain of the entity in the fake, and back. Hover a cell in the
fake: it lights on P04637 and on that chain's block, never on the sibling copies; the gaps (the ends the crystal has
no atoms for) light nothing either way. Hover the zinc chip: its chain's zinc lights.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => structureLinkStory({
    view: p53('structure'),
    dataset: 'p53',
    latency: 600,
    hint: 'The fake tells Seq* what it hovers 600 ms late. Sweep the pointer across the fake and back to P04637: the stale messages do not take the hover from the pointer.'
  })
}`,...u.parameters?.docs?.source},description:{story:`The fake answers 600 ms late, as a real viewer may: move the pointer from a residue of P04637 to a cell of a chain
and away; what the fake tells arrives after the pointer has moved on, and the late message never clears or replaces
the hover the pointer has now.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => structureLinkStory({
    view: p53('structure-split'),
    dataset: 'p53',
    hint: 'Click or drag on P04637 to select; click a cell in the fake to select there (Cmd/Ctrl+click toggles, Esc clears). "Select chain" and "Within 5 Å" select in the fake alone: Seq* receives them and reveals them.'
  })
}`,...d.parameters?.docs?.source},description:{story:`Select in either view: a click or a drag on P04637 selects the same residues on every chain, a click on a cell of a
chain selects it on P04637 (revealed, the zoom kept). Cmd/Ctrl+click toggles, Esc clears. "Select chain" and "Within
5 Å" make selections only the structure has: they arrive on P04637 whole.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => structureLinkStory({
    view: complex('units'),
    dataset: 'complex',
    hint: '1FIN: CDK2 and cyclin A, two copies, an ATP on each CDK2. Double-click a residue in either view to focus it; Alt+Left goes back to the previous focus (the fake’s frame follows); before the first focus there is no residue to name, so it stays. The dashed frame in the fake is its camera; it moves over the time the jump took.'
  })
}`,...f.parameters?.docs?.source},description:{story:`Double-click a cell of the fake: its camera frame moves over 400 ms and Seq* focuses the residue. Focus a residue in
Seq* (double-click, or Enter on a selection): the fake's frame follows over the same time; Alt+Left goes back, and
the fake's frame with it to the previous focus; back past the first focus names no residue, so the frame stays.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => structureLinkStory({
    view: p53('structure-compare'),
    dataset: 'p53',
    chooseMap: true,
    hint: 'Hover a residue of P04637: the two sections of the complex light neighbors (one follows SIFTS, the other the alignment, shifted by one). The fake lights what the link’s map says, and the line above it names the residues lit (a cell there is 4 px: read the numbers; the alignment’s map puts each one number lower); the toggle changes the map the link goes through.'
  })
}`,...p.parameters?.docs?.source},description:{story:"P04637 reaches the entity by two maps: SIFTS's `structure` map (ranked first) and an alignment shifted by one residue.\nThe first section of the complex follows the ranked map, the second goes `via` the alignment's; a residue hovered on\nP04637 lights two neighbors. The link goes through the ranked map unless the toggle says the alignment: the fake\nlights the residue the chosen map gives.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => structureLinkStory({
    view: p53('structure'),
    dataset: 'p53',
    colorBy: true,
    hint: 'Click the box icon in a track’s header (or open its menu): the structure is colored by that track, on every chain it reaches. The gaps stay gray: the structure has no atoms there.'
  })
}`,...m.parameters?.docs?.source},description:{story:`"Color the structure by this track": a host's entry on every track's header (the box icon). It writes the track's colors
as the fake's MolViewSpec state (a snapshot, not following the track): try P04637's letters (amino acid colors),
the domains, the secondary structure.`,...m.parameters?.docs?.description}}}})))()}g();export{p as ChainMaps,m as ColorByThisTrack,f as FocusAndBack,l as HoverBothWays,u as HoverWithLatency,d as SelectionBothWays,h as __namedExportsOrder,o as default};