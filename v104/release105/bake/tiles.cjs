// 地面：20 种首尾相接的手绘感贴图。整体压暗、少噪点，让人物和招式跳出来
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const {lib}=require('./glsl.cjs');
const out=path.resolve(__dirname,'../../dist/client/art105/tile');fs.mkdirSync(out,{recursive:true});
const v=h=>'vec3('+[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255).toFixed(3)).join(',')+')';
// 公共底：三阶色块 + 笔触
const base=(a,b,c,k=4)=>`float q1=fw(u*${k}.,vec2(${k}.)),q2=fw(u*${k*2}.+7.,vec2(${k*2}.));float z=q1*.7+q2*.45;vec3 c=mix(${v(a)},${v(b)},S(.44,.5,z));c=mix(c,${v(c)},S(.64,.68,z)*.8);c*=.94+.12*fw(u*32.,vec2(32.));`;
const plates=(n,dark,lite,w=.05)=>`{vec2 o=vec2(fw(u*8.,vec2(8.)),fw(u*8.+3.,vec2(8.)))-.5;vec2 d=vor(u*${n}.+o*.22,vec2(${n}.));float e=d.y-d.x;float id=nw(floor(u*${n}.),vec2(${n}.));c*=.93+.14*S(.2,.9,d.x);float kk=S(.3,.52,fw(u*3.+vec2(2.,7.),vec2(3.)));c=mix(mix(${v(dark)},c,.42),mix(${v(dark)},c,.42+.58*S(0.,${w},e)),kk);c*=.86+.28*id;c+=${v(lite)}*S(${(w*3).toFixed(3)},${(w*1.4).toFixed(3)},e)*S(${(w*.7).toFixed(3)},${(w*1.3).toFixed(3)},e)*.1*kk;}`;
const crack=(n,dark,p='9.')=>`{float r=pow(1.-abs(2.*fw(u*${n}.+vec2(3.,9.),vec2(${n}.))-1.),${p});c=mix(c,${v(dark)},S(.35,.8,r)*.8);}`;
const vein=(n,col,k='1.',p='11.')=>`{float r=pow(1.-abs(2.*fw(u*${n}.+vec2(5.,1.),vec2(${n}.))-1.),${p});c=mix(c,c*.45,S(.12,.5,r));c+=${v(col)}*S(.5,.95,r)*${k};}`;
const specks=(n,col,t='.86',k='.5')=>`{vec2 g=u*${n}.,i=mod(floor(g),${n}.);float s=h(i+3.);vec2 o=.25+.5*vec2(h(i+5.),h(i+9.));c=mix(c,${v(col)},step(${t},s)*S(.16+.2*h(i+1.),.05,length(fract(g)-o))*${k});}`;
const grid=(nx,ny,dark,lite)=>`{vec2 g=u*vec2(${nx}.,${ny}.);vec2 id=mod(floor(g),vec2(${nx}.,${ny}.));vec2 f=fract(g);float hh=h(id+2.);if(hh>.72){f.x=fract(f.x*2.);id.x+=.5;}else if(hh<.16){f.y=fract(f.y*2.);id.y+=.5;}float w=.012+.012*fw(u*24.,vec2(24.));c*=.84+.3*h(id*2.+5.);float ex=min(f.x,1.-f.x),ey=min(f.y,1.-f.y)*.75,e=min(ex,ey);c=mix(${v(dark)},c,.25+.75*S(w*.4,w*1.6,e));c+=${v(lite)}*S(.05,.03,f.y)*S(.012,.03,f.y)*.1;vec2 d=vor(u*vec2(${nx*2}.,${ny*2}.)+3.,vec2(${nx*2}.,${ny*2}.));c=mix(c,c*.62,S(.045,.0,d.y-d.x)*step(.8,h(id+11.)));}`;
const K={
 scorch:base('#17120f','#231a15','#30241b')+plates(5,'#0c0908','#ff9a50',.05)+specks(24,'#3c2b20')+vein(5,'#ff5a1c','.34','16.'),
 earth:base('#1b1519','#271e22','#33282a')+crack(6,'#0e0a0d')+specks(28,'#43343a'),
 moss:base('#0f1b1b','#162727','#1e3732',5)+specks(40,'#2c5148','.7','.6')+specks(18,'#4fae92','.93','.5')+crack(5,'#081010','12.'),
 cave:base('#0f1520','#161f2d','#1f2c3d')+plates(6,'#080c14','#6a98d0',.045)+specks(22,'#2c3e55'),
 camp:base('#20170f','#2c2015','#392a1b',5)+specks(36,'#4a3823','.75','.5')+crack(5,'#140e09','10.'),
 canyon:`u.y+=0.;`+base('#26140f','#361d15','#45271b')+plates(5,'#170b08','#ff9d70',.06)+specks(20,'#563323'),
 rock:base('#16161f','#1f1f2b','#2a2a39')+plates(7,'#0c0c13','#a0a0d0',.05)+specks(26,'#393a4c')+specks(16,'#e0a050','.955','.55'),
 snow:base('#304058','#3c4e68','#4b607c',4)+specks(30,'#7f97b0','.8','.35')+crack(4,'#2e3c52','14.'),
 icecave:base('#142238','#1b2e49','#25405f')+plates(5,'#0d1829','#9fd6ff',.035)+vein(6,'#5fa8e0','.22','15.'),
 grate:base('#141a20','#1b232b','#232e38')+grid(5,6,'#090d11','#8fd0ff')+specks(20,'#2e3c48'),
 pad:base('#181b25','#20242f','#2a2f3d')+grid(4,5,'#0c0e15','#b0c0e8')+`{vec2 f=fract(u*4.);float s=step(.5,fract((u.x+u.y)*16.));float m=S(.47,.48,abs(f.y-.5))*step(.75,h(vec2(floor(u.y*4.),7.)));c=mix(c,mix(vec3(.13,.12,.1),vec3(.42,.32,.1),s),m*.8);}`,
 roots:base('#1c1015','#28161d','#351e27')+vein(5,'#4c2033','.4','8.')+specks(20,'#46263a'),
 flesh:base('#241019','#341722','#46202d',5)+vein(6,'#7a2436','.4','8.')+`{vec2 d=vor(u*9.,vec2(9.));c*=.82+.34*S(.5,.1,d.x);c+=vec3(.28,.08,.1)*S(.16,.06,d.x)*.35;}`,
 core:base('#170f22','#211532','#2d1e43')+plates(5,'#0c0714','#d090ff',.05)+vein(4,'#b04ad8','.42','17.'),
 lava:base('#170d0a','#24130d','#311b12')+plates(5,'#0b0504','#ff7a30',.06)+vein(5,'#ff5416','.95','12.'),
 plaza:base('#1f222f','#282c3b','#32374a')+grid(4,5,'#12141e','#dfe8ff'),
 arena:base('#241a20','#30232a','#3e2e34')+plates(4,'#130c10','#ffb080',.045)+specks(18,'#4e3a40'),
 voidg:base('#120d24','#1a1335','#251c48')+plates(6,'#080513','#c0a0ff',.05)+specks(26,'#c8b0ff','.95','.6'),
 obsid:base('#14131a','#1c1b24','#26252f')+plates(4,'#08080c','#ffd890',.04)+crack(6,'#0a090e','14.')+specks(16,'#d8b060','.965','.4'),
 labf:base('#261a20','#33242b','#423037')+grid(5,5,'#140c10','#ffb0c8')+vein(5,'#a0405e','.35','14.'),
 // 四、五幕
 tower:base('#201418','#2b1a1f','#372227')+grid(4,5,'#10080a','#ff9a80')+specks(14,'#7a3a2c','.9','.4'),
 temple:base('#30271b','#3b3122','#483c29')+grid(4,5,'#120e08','#ffe0a0')
};
(async()=>{const only=process.argv.slice(2),b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage();let tot=0;
 for(const [k,body] of Object.entries(K)){if(only.length&&!only.includes(k))continue;const r=await p.evaluate(([fs,W])=>{const c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('webgl',{preserveDrawingBuffer:true,alpha:false});const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o};const q=g.createProgram();g.attachShader(q,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(q,sh(g.FRAGMENT_SHADER,fs));g.bindAttribLocation(q,0,'a');g.linkProgram(q);g.useProgram(q);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.uniform2f(g.getUniformLocation(q,'R'),W,W);g.drawArrays(g.TRIANGLES,0,3);return c.toDataURL('image/webp',.8)},[lib+'void main(){vec2 u=gl_FragCoord.xy/R;'+body+'c=c*1.42+vec3(.014,.013,.018);float g_=dot(c,vec3(.3,.59,.11));c=mix(vec3(g_),c,.92);gl_FragColor=vec4(clamp(c,0.,1.),1.);}',640]).catch(e=>console.log(k,e.message.slice(0,500)));
  if(r){const B=Buffer.from(r.split(',')[1],'base64');tot+=B.length;fs.writeFileSync(out+'/'+k+'.webp',B)}}console.log((tot/1024).toFixed(0)+'KB');await b.close()})();
