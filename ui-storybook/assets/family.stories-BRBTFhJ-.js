import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,t as n}from"./src-D4D9o02-.js";import{f as r,h as i}from"./address-BwuAbPuL.js";import{n as a,t as o}from"./example-root-4abE7Iih.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),r(),a(),s=e=>t.find(t=>t.id===e),c={title:`Examples/Globins/Rows`},l={render:()=>o(s(`family`))},u={render:()=>o(s(`family`),{config:[[i(`navigator.railPlace`),`bottom`]]})},d={render:()=>o(s(`family`),{config:[[i(`navigator.railPlace`),[`ruler`,`pinned`]]]})},f={render:()=>o(s(`folded`))},p={render:()=>o(s(`figure`))},m={render:()=>o(s(`scale`))},h={render:()=>o(s(`scale-navigators`),{navigators:`include`})},g={render:()=>o(s(`lazy`))},_=[`Family`,`FamilyRailAtBottom`,`FamilyRailPinned`,`Folded`,`Figure`,`Scale`,`ScaleWithNavigators`,`Lazy`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('family'))
}`,...l.parameters?.docs?.source},description:{story:"The Pfam globin seed's 60 rows by its tree (neighbor joining on identity), the conservation logo above them, each row's\nspecies (UniProt's) and its identity to the reference row (wild yak's α) beside it. Hover a cell: its column lights in every row and the\nrow's label. Click a tree node to fold its clade into one summary row; the wheel over the rows scrolls them, `]` and\n`[` zoom them.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('family'), {
    config: [[viewerItem('navigator.railPlace'), 'bottom']] as never
  })
}`,...u.parameters?.docs?.source},description:{story:"The family with its positions rail under the last track (`navigator.railPlace: bottom`), the other place beside the\ndefault one (under the ruler): the rail is the precise horizontal control beside the vertical overview's picture;\ndrag either, the other follows. `navigator.positionsRail: unlessNavigator` takes it away again.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('family'), {
    config: [[viewerItem('navigator.railPlace'), ['ruler', 'pinned']]] as never
  })
}`,...d.parameters?.docs?.source},description:{story:"The family with two rails on its one window (`navigator.railPlace: ['ruler', 'pinned']`): the one under the ruler, and\na second pinned to the foot of the frame, in reach at any scroll of the rows; drag either, the other follows.",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('folded'))
}`,...f.parameters?.docs?.source},description:{story:"Two clades folded from the spec (`collapsed`): a summary row each, its consensus opaque by its share, a tree wedge.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('figure'))
}`,...p.parameters?.docs?.source},description:{story:`The seed as a text figure: every row on every line, groups of ten, the ruler above.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('scale'))
}`,...m.parameters?.docs?.source},description:{story:`10,000 held rows sampled from the seed's per-column profile, by a balanced tree: zoomed out the rows are image tiles
of the shared reduction.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('scale-navigators'), {
    navigators: 'include'
  })
}`,...h.parameters?.docs?.source},description:{story:`The 10,000 rows with a vertical overview of every row at the right (the shared reduction's image) and a miniature of
the columns and rows above: drag either window to move the rows (the miniature's both axes), click outside to centre
there, PageDown and PageUp over a part move between its windows. The SVG includes both, titled.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => exampleStory(view('lazy'))
}`,...g.parameters?.docs?.source},description:{story:`10,000,000 lazy rows: only the rows in view are made, a row not yet read labeled by its number.`,...g.parameters?.docs?.description}}}})))()}v();export{l as Family,u as FamilyRailAtBottom,d as FamilyRailPinned,p as Figure,f as Folded,g as Lazy,m as Scale,h as ScaleWithNavigators,_ as __namedExportsOrder,c as default};