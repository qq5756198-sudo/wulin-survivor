# v23：流派遗物、精英词缀、大虫潮、首领新招、新奇遇、前世残卷
def r5(a,b,n=None):
    global L,render
    c=L.count(a)+render.count(a);assert c>=1 and (n is None or c==n),(a[:50],c);L=L.replace(a,b);render=render.replace(a,b)
r5("msg('虫潮来了！',2);const n=22+f*3;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;spawnEnemy('swarm',player.x+Math.cos(a)*420,player.y+Math.sin(a)*420);}",
   "if(f>=2&&Math.random()<.6)bigTide(b,f);else{msg('虫潮来了！',2);const n=22+f*3;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;spawnEnemy('swarm',player.x+Math.cos(a)*420,player.y+Math.sin(a)*420);}}",1)
r5("const pool=shuffle(Object.keys(RELICS).filter(r=>!R(r))).slice(0,3);","const pool=relicPick3();",1)
head=head.replace('</style>','.scrlock{font-size:24px;color:#9a93b8;margin-top:14px;line-height:1.5}\n.scrollp .cards{flex-wrap:wrap}\n</style>',1)
render=render+'\n'+open(W+'build/v23_content.js').read()
