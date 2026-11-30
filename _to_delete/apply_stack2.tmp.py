import sys
def edit(p, pairs):
    s=open(p).read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:60])
        s=s.replace(a,b)
    open(p,'w').write(s)

K="// 'full' in thoughts.js spans both columns on a detail page; 'three-quarters' spans them at three quarters of the width\nconst widthClass = item => item.width === 'full' ? 'c-card--full' : item.width === 'three-quarters' ? 'c-card--full c-card--three-quarters' : '';\nconst thoughtFor = (item, open, className = widthClass(item)) => thoughtCard({\n  blocks: thoughtBlocks(item), date: item.date, dateLabel: item.date && formatDate(item.date, 'short'),\n  attrs: open ? thoughtAttrs(item) : '',\n  format: richText,   // [[links]] in a thought work on a detail page too\n  className,\n});\n\n"
STK='// The thoughts marked `stacked: true` (thoughts.js) of one page sit in one pile, as wide as the first of them: a messy loop (js/stack.js).\n// One stacked thought on its own is just a card. Thoughts that are not stacked are cards, as always.\nconst stackCard = list => `<div class="c-card c-stack ${widthClass(list[0])}" tabindex="0" role="group" aria-roledescription="stack of thoughts" aria-label="${list.length} thoughts, click to turn to the next">${\n  shuffle(list).map((t, i) => `<div class="c-stack-sheet${i === 0 ? \' is-top\' : \'\'}${i > 6 ? \' is-deep\' : \'\'}" style="--p:${i};${mess()}"${i ? \' inert\' : \'\'}>${marked(thoughtFor(t, false, \'\'), t)}</div>`).join(\'\')}</div>`;\n\n'
CSS="/* Stacked thoughts (js/stack.js): the thoughts of one page with `stacked: true` lie in one messy pile, all in one grid cell so the pile is as tall as the longest.\n   --p is a sheet's place (0 = on top) and --jx / --jy / --rot its own random nudge and tilt. Clicking lifts the top sheet away; it slips under the pile, so the pile loops. */\n.c-stack {\n  display: grid;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n}\n\n.c-stack-sheet {\n  grid-area: 1 / 1;\n  z-index: calc(100 - var(--p, 0));\n  transform: translate(var(--jx, 0), var(--jy, 0)) rotate(var(--rot, 0deg));\n  box-shadow: 0 0.1rem 0.4rem rgb(var(--ink) / 0.12);\n  transition: transform 0.7s cubic-bezier(.5, .05, .2, 1), opacity 0.4s ease;\n}\n\n.c-stack-sheet > .c-card {\n  margin: 0;\n  height: 100%;\n}\n\n.c-stack-sheet > .c-card > .c-thought {\n  height: 100%;\n  margin: 0;\n}\n\n.c-stack-sheet.is-top {\n  transform: translate(calc(var(--jx, 0) * 0.25), calc(var(--jy, 0) * 0.25)) rotate(calc(var(--rot, 0deg) * 0.2));\n}\n\n.c-stack-sheet.is-deep {\n  opacity: 0;\n}\n\n.c-stack-sheet.is-gone {\n  z-index: 150;\n  transform: translateY(-4rem) scale(1.04) rotate(-3deg);\n  opacity: 0;\n  transition: transform 0.6s ease, opacity 0.45s ease 0.15s;\n  pointer-events: none;\n}\n\n.c-stack-sheet.is-snap {\n  transition: none;       /* a lifted sheet moving under the pile, unseen */\n}\n\n.c-stack-sheet:not(.is-top) {\n  pointer-events: none;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .c-stack-sheet,\n  .c-stack-sheet.is-gone {\n    transition: opacity 0.2s;\n  }\n\n  .c-stack-sheet.is-gone {\n    transform: none;\n  }\n}\n\n"
DOC='//   stacked optional, true: the thoughts of one detail page marked stacked sit in one messy pile instead of separate cards, as wide as the first of them.\n//           Clicking the pile lifts the top thought away and slips it under the bottom, so it loops forever. Not stacked (or only one stacked) stays a card.\n'
edit('js/content/kinds.js',[
("import { thoughtBlocks } from './data/thoughts.js';","import { thoughtBlocks } from './data/thoughts.js';\nimport { mess } from '../stack.js';"),
("""  thought: (item, open) => thoughtCard({
    blocks: thoughtBlocks(item), date: item.date, dateLabel: item.date && formatDate(item.date, 'short'),
    attrs: open ? thoughtAttrs(item) : '',
    format: richText,   // [[links]] in a thought work on a detail page too
    className: item.width === 'full' ? 'c-card--full' : item.width === 'three-quarters' ? 'c-card--full c-card--three-quarters' : '',   // 'full' in thoughts.js spans both columns on a detail page; 'three-quarters' spans them at three quarters of the width
  }),""","  thought: (item, open) => thoughtFor(item, open),"),
("// A thought has no page of its own:", K+"// A thought has no page of its own:"),
("const attachedCards = ({ quotes, media, definitions, thoughts, questions }) => [", STK+"const attachedCards = ({ quotes, media, definitions, thoughts, questions }) => ["),
("  ...thoughts.map(t => marked(cardFor(t, false), t)),","""  ...thoughts.filter(t => !t.stacked || thoughts.filter(o => o.stacked).length < 2).map(t => marked(cardFor(t, false), t)),
  ...(thoughts.filter(t => t.stacked).length > 1 ? [stackCard(thoughts.filter(t => t.stacked))] : []),"""),
])
edit('js/detail.js',[
("import { questionsReady } from './knowledge/questions.js';","import { questionsReady } from './knowledge/questions.js';\nimport { showInStack } from './stack.js';"),
("  if (!card) return false;\n  let reading = false;","  if (!card) return false;\n  showInStack(card);   // a thought in a pile of stacked thoughts comes to the top first\n  let reading = false;"),
])
edit('styles.css',[("/* The date, written at the bottom of the sheet */", CSS+"/* The date, written at the bottom of the sheet */")])
edit('js/content/data/thoughts.js',[("//   parent  the media this thought belongs to", DOC+"//   parent  the media this thought belongs to")])
