def edit(p, pairs):
    s=open(p).read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:50])
        s=s.replace(a,b)
    open(p,'w').write(s)
edit('js/detail.js',[
("import { showInStack } from './stack.js';","import { fitStacks, showInStack } from './stack.js';"),
("  contentOf(el).innerHTML = detailHTML(item);\n","  contentOf(el).innerHTML = detailHTML(item);\n  fitStacks(el);   // piles of stacked thoughts keep the thoughts under the top one inside the top one's height\n")])
edit('styles.css',[(".c-stack-sheet.is-deep {",""".c-stack-sheet:not(.is-top, .is-gone) {
  height: var(--h);       /* set by js/stack.js: no taller than the top thought, so nothing hangs out of the pile */
  overflow: hidden;
}

.c-stack-sheet.is-deep {""")])
print('done')
