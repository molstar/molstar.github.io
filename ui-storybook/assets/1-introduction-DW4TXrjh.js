import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,s as r}from"./blocks-wtTkjW64.js";import{a as i}from"./chunk-W22LQPXL-H6o6iyRO.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{n as s,t as c}from"./docs-style-B5CFOAPF.js";import{a as l,i as u}from"./live.stories-Dzj8lZwG.js";function d(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(r,{title:`Viewer/Docs/Introduction`}),`
`,(0,p.jsx)(`style`,{children:c}),`
`,(0,p.jsx)(t.h1,{id:`struct`,children:`Struct*`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.strong,{children:`Struct* is in beta.`}),` It is a large app and needs people to test it: feedback is welcome (issues and ideas on Mol*'s
GitHub), and Mol*'s v5 viewer stays available while Struct* settles.`]}),`
`,(0,p.jsxs)(t.p,{children:[`Struct* is Mol*'s `,(0,p.jsx)(t.strong,{children:`structure module`}),`: a headless plugin over the Mol* engine (Mol*'s library that reads, models
and draws molecules: `,(0,p.jsx)(t.code,{children:`@molstar/plugin`}),` and the packages under it), a default UI over that plugin, and an app that puts
the two together. It loads structures, volumes and sessions, draws them, and lets a person (or a program) select, color,
measure, animate, tell a story and export, all through one set of commands.`]}),`
`,(0,p.jsx)(t.p,{children:`It is built in three layers, and each one can be used without the ones above it:`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`The plugin`}),` (`,(0,p.jsx)(t.code,{children:`@molstar/struct-plugin`}),`) is everything Struct* does, with no DOM. Its state is in models you can
read and watch, and every change is a command you can run, undo and log. It runs in a browser or in Node.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`The viewer`}),` (`,(0,p.jsx)(t.code,{children:`@molstar/struct-viewer`}),`) is the default UI: a rail of panels, the 3D stage with its toolbar, the
sequence band, the command menu. It reads the plugin's models and runs its commands, and it never reaches the engine.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`The app`}),` (`,(0,p.jsx)(t.code,{children:`apps/struct-viewer`}),`) composes the default plugin, the viewer and Mol*'s extensions into a page, and
reads v5's URL parameters. It adds no features: anything it does, another host can do with the same calls.`]}),`
`]}),`
`,(0,p.jsx)(t.h2,{id:`the-viewer-live`,children:`The viewer, live`}),`
`,(0,p.jsxs)(t.p,{children:[`1CBS, loaded the way a host loads it. Hover an atom; click it to focus it, Cmd/Ctrl+click to add it to the selection,
click empty space to reset the camera; press `,(0,p.jsx)(t.code,{children:`?`}),` for the keys or Cmd/Ctrl+K for the command menu. Every gesture runs a
command: open History in the rail to see the steps they made.`]}),`
`,(0,p.jsx)(n,{of:u}),`
`,(0,p.jsxs)(t.p,{children:[`The same viewer with its design notes and a log of every command it ran is
`,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-viewer--default`,children:`Viewer › Default`}),`. Its other sizes are
`,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-viewer--compact`,children:`Compact`}),` (a phone) and
`,(0,p.jsx)(t.a,{href:`?path=/story/struct-viewer-viewer--embedded`,children:`Embedded`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`three-readers`,children:`Three readers`}),`
`,(0,p.jsx)(t.p,{children:`Struct* is written for three kinds of reader, and they all reach it the same way.`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`People`}),` use the viewer. Every button, key, menu row and gesture runs a named command, and the command menu lists
them all, with their keys and the reason when one cannot run now. Undo takes back each step the person made.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Agents`}),` (an assistant, a script, a test) run the same commands with arguments as data. Each command declares its
params, what it may change and whether a link may run it, and each failure has a stable code. A script cannot do
anything a person could not do.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Other apps`}),` embed the viewer with one call or a custom element, compose a smaller plugin, add an extension or draw
their own UI over the plugin's models. The default viewer is one host of the plugin among others.`]}),`
`]}),`
`,(0,p.jsx)(t.h2,{id:`the-packages`,children:`The packages`}),`
`,(0,p.jsx)(`div`,{className:`docs-scroll`,children:(0,p.jsxs)(t.table,{children:[(0,p.jsx)(t.thead,{children:(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.th,{children:`Package`}),(0,p.jsx)(t.th,{children:`What`})]})}),(0,p.jsxs)(t.tbody,{children:[(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`@molstar/struct-plugin`})}),(0,p.jsx)(t.td,{children:`the headless plugin: features, commands, history, the scene and selection models, sessions, extensions`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`@molstar/struct-viewer`})}),(0,p.jsxs)(t.td,{children:[`the default UI over a plugin, the hosts (`,(0,p.jsx)(t.code,{children:`createStructViewerHost`}),`, `,(0,p.jsx)(t.code,{children:`<struct-viewer>`}),`), v5's URL reader`]})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`apps/struct-viewer`})}),(0,p.jsx)(t.td,{children:`the app: the default composition with Mol*'s extensions, the URL, a single-file build`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`@molstar/*-extension`})}),(0,p.jsx)(t.td,{children:`the extensions (Assembly symmetry, Model Archive, Video export, …), a plugin part each, and a viewer part where it shows something (8 of the app's 16)`})]}),(0,p.jsxs)(t.tr,{children:[(0,p.jsx)(t.td,{children:(0,p.jsx)(t.code,{children:`@molstar/struct-storybook`})}),(0,p.jsx)(t.td,{children:`these pages, the viewer's stories, the design pages`})]})]})]})}),`
`,(0,p.jsxs)(t.p,{children:[`The plugin sits on Mol*'s library packages (`,(0,p.jsx)(t.code,{children:`@molstar/core`}),`, `,(0,p.jsx)(t.code,{children:`model`}),`, `,(0,p.jsx)(t.code,{children:`graphics`}),`, `,(0,p.jsx)(t.code,{children:`@molstar/plugin`}),`) and on
`,(0,p.jsx)(t.code,{children:`@molstar/ui`}),`'s headless models (commands, history, log). The viewer is built from `,(0,p.jsx)(t.code,{children:`@molstar/ui`}),`'s shell, stage and
components. Seq*, the sequence viewer, draws the sequence band.`]}),`
`,(0,p.jsx)(t.h2,{id:`read-next`,children:`Read next`}),`
`,(0,p.jsxs)(t.ol,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-principles--docs`,children:(0,p.jsx)(t.strong,{children:`Principles`})}),`: the rules the product follows, and where each one
shows.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-features--docs`,children:(0,p.jsx)(t.strong,{children:`Features`})}),`: what is built, area by area, with its stories.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-concepts--docs`,children:(0,p.jsx)(t.strong,{children:`Concepts`})}),`: the plugin, commands and results, the history, the
scene, selection and focus, looks, sessions.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-extending--docs`,children:(0,p.jsx)(t.strong,{children:`Extending`})}),`: the extension host, the viewer's places, lazy parts,
and a minimal extension end to end.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-embedding--docs`,children:(0,p.jsx)(t.strong,{children:`Embedding`})}),`: the embedding call, the custom element, the URL
parameters, disposal.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.a,{href:`?path=/docs/struct-viewer-docs-performance--docs`,children:(0,p.jsx)(t.strong,{children:`Performance`})}),`: the budgets, how they are measured, and what
loads late.`]}),`
`]}),`
`,(0,p.jsxs)(t.p,{children:[`These pages are for people who use, embed and extend Struct*. The `,(0,p.jsx)(t.strong,{children:`Design`}),` pages say how the viewer should look and
feel (`,(0,p.jsx)(t.a,{href:`?path=/docs/struct-viewer-design-ux-principles--docs`,children:`UX principles`}),`,
`,(0,p.jsx)(t.a,{href:`?path=/docs/struct-viewer-design-visual-language--docs`,children:`Visual language`}),`), and the stories under `,(0,p.jsx)(t.strong,{children:`Viewer`}),` show each
part working with the real plugin.`]}),`
`,(0,p.jsx)(t.h2,{id:`from-the-specs`,children:`From the specs`}),`
`,(0,p.jsx)(t.p,{children:`The rules these pages describe are the packages' specs, which the code comments cite:`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsx)(t.li,{children:(0,p.jsx)(t.code,{children:`packages/struct/plugin/_spec/README.md › The plugin`})}),`
`,(0,p.jsx)(t.li,{children:(0,p.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › Names`})}),`
`,(0,p.jsx)(t.li,{children:(0,p.jsx)(t.code,{children:`packages/struct/viewer/_spec/README.md › The app`})}),`
`]})]})}function f(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=i(),o(),t(),l(),s()})))()}m();export{f as default};