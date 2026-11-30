p='js/cursor.js'
s=open(p).read()
a="  '.is-zoomable',              // images that enlarge (js/lightbox.js)\n"
assert s.count(a)==1
s=s.replace(a,a+"  '.c-stack',                  // a pile of stacked thoughts: click to turn to the next (js/stack.js)\n")
open(p,'w').write(s)
print('done')
