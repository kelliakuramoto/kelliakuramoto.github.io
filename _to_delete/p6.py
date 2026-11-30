p='js/content/kinds.js'
s=open(p).read()
a="  const linked = connections(item).filter(o => !(parent && ((o.kind === parent.kind && o.id === parent.id) || mentionedBy(o))));"
b="  const linked = connections(item).filter(o => !(parent && o.kind === parent.kind && o.id === parent.id) && !mentionedBy(o));   // on every page, not only on a child's"
assert s.count(a)==1
s=s.replace(a,b)
a2="  // ...nor thoughts that belong to something else and only mention it (a thought about a poem that quotes one of the poem's lines)"
assert s.count(a2)==1
open(p,'w').write(s)
print('done')
