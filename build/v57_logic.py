# v57：武功趣味改造
r6("b.atks=b.atks.filter(a=>{CUR_SK=a.sk||null;CUR_LV=a.slv||0;const r=a.u(dt);CUR_SK=null;return r;});","b.atks=b.atks.filter(a=>{V57A=a;CUR_SK=a.sk||null;CUR_LV=a.slv||0;const r=a.u(dt);CUR_SK=null;V57A=null;return r;});",1)
render=render+'\n'+open(W+'build/v57_skills.js').read()
