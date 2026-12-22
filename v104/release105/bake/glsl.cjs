// 离线烘焙用的着色器工具：场景和特效都在这里画好存成贴图，手机上只贴图不跑着色器。
exports.lib=`precision highp float;uniform vec2 R;uniform float T;uniform float K;
const float PI=3.14159265;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float rid(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*(1.-abs(2.*n(p)-1.));p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
// 会沿 y/x 方向首尾相接的噪声
float nw(vec2 p,vec2 w){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 a=mod(i,w),b=mod(i+1.,w);return mix(mix(h(a),h(vec2(b.x,a.y)),f.x),mix(h(vec2(a.x,b.y)),h(b),f.x),f.y);}
float fw(vec2 p,vec2 w){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*nw(p+float(i)*17.,w);p*=2.;w*=2.;a*=.5;}return s;}
vec2 vor(vec2 p,vec2 w){vec2 g=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(x,y),c=g+o;c=w.x>0.?mod(c,w):c;vec2 r=o+vec2(h(c),h(c+7.7))-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(vec2(a,b));}
vec2 seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;float t=clamp(dot(p-a,d)/dot(d,d),0.,1.);return vec2(length(p-a-d*t),t*length(d));}
float box(vec2 p,vec2 c,vec2 r){vec2 d=abs(p-c)-r;return length(max(d,0.))+min(max(d.x,d.y),0.);}
float S(float a,float b,float x){return smoothstep(a,b,x);}
mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 fire(float x){x=clamp(x,0.,1.);return vec3(1.6,.62,.13)*x*1.5+vec3(1.,.75,.35)*pow(x,3.)*1.6+vec3(1.,1.,.9)*pow(x,8.)*1.5;}
`;
