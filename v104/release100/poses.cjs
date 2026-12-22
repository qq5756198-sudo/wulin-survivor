// Import transparent action sheets from the asset working directory.
'use strict';
const fs=require('node:fs'),path=require('node:path'),zip=require('node:zlib'),assert=require('node:assert/strict');
const root=process.argv[2],dest=path.resolve(__dirname,'../dist/client/foes100');
fs.mkdirSync(dest,{recursive:true});
const u=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n);return b};
function chunk(type,buf){
 const payload=Buffer.concat([Buffer.from(type),buf]);
 return Buffer.concat([u(buf.length),payload,u(zip.crc32(payload))])
}
function paeth(a,b,c){const p=Math.abs(b-c),q=Math.abs(a-c),r=Math.abs(a+b-2*c);return p<=q&&p<=r?a:q<=r?b:c}
function filter(k,a,b,c){return k===0?0:k===1?a:k===2?b:k===3?(a+b)>>1:paeth(a,b,c)}
function read(file){
 const src=fs.readFileSync(file),idat=[];
 const w=src.readUInt32BE(16),h=src.readUInt32BE(20);
 assert.equal(src[24],8);assert.equal(src[25],6);assert.equal(src[28],0);
 for(let i=8;i+8<src.length;){
  const n=src.readUInt32BE(i);
  if(src.toString('ascii',i+4,i+8)==='IDAT')idat.push(src.subarray(i+8,i+8+n));
  i+=12+n
 }
 const plain=zip.inflateSync(Buffer.concat(idat)),b=Buffer.alloc(w*h*4);
 for(let i=0,o=0,y=0;y<h;y++){
  const k=plain[i++];
  for(let x=0;x<w*4;x++,o++)b[o]=plain[i++]+filter(k,x>3?b[o-4]:0,y?b[o-w*4]:0,y&&x>3?b[o-w*4-4]:0)
 }
 return {b,w,h,sig:src.subarray(0,8)}
}
function write(file,b,w,h,sig){
 const row=w*4,data=Buffer.alloc((row+1)*h);
 for(let y=0;y<h;y++){
  let best=Infinity;
  const bytes=Buffer.alloc(row);
  for(let k=0;k<5;k++){
   let score=0;
   for(let x=0,i=y*row;x<row;x++,i++){
    const d=b[i]-filter(k,x>3?b[i-4]:0,y?b[i-row]:0,y&&x>3?b[i-row-4]:0);
    bytes[x]=d;score+=Math.min(bytes[x],256-bytes[x])
   }
   if(score<best){best=score;data[y*(row+1)]=k;bytes.copy(data,y*(row+1)+1)}
  }
 }
 const header=Buffer.concat([u(w),u(h),Buffer.from([8,6,0,0,0])]);
 fs.writeFileSync(file,Buffer.concat([sig,chunk('IHDR',header),chunk('IDAT',zip.deflateSync(data,{level:8})),chunk('IEND',Buffer.alloc(0))]))
}
// Transparent seams need not follow exact thirds. Walk across the least ink, keeping adjacent poses intact.
function seam(at,along,hint,n=1254,range=56){
 const width=range*2+1,from=hint-range;
 let scores=new Float64Array(width);
 const to=new Int16Array(n*width);
 for(let y=0;y<n;y++){
  const next=new Float64Array(width);
  for(let j=0;j<width;j++){
   const x=from+j,v=d=>along?at(x+d,y):at(y,x+d);
   const cost=(v(0)**2+v(-1)**2)*2+(v(1)**2+v(-2)**2)*.12+(j-range)**2*.003;
   let best=Infinity;
   for(let z=Math.max(0,j-2);z<=Math.min(j+2,width-1);z++){
    const w=scores[z]+(z-j)**2*1.5;
    if(w<best){best=w;to[y*width+j]=z}
   }
   next[j]=cost+best
  }
  scores=next
 }
 let p=scores.indexOf(Math.min(...scores)),trace=new Uint16Array(n);
 for(let y=n-1;y>=0;y--){trace[y]=p+from;p=to[y*width+p]}
 return trace
}
function extract(id,hints,N=4,start=0){
 const {b,w,h,sig}=read(path.join(root,'sprites-'+id+'.png'));
 const at=(x,y)=>b[(x+y*w)*4+3];
 const cuts=(l,d)=>Array.from({length:N-1},(_,j)=>seam(at,d,Math.round(hints?.[d?0:1]?.[j]||l*(j+1)/N),d?h:w,Math.round(l/N*.27)));
 const sx=cuts(w,true),sy=cuts(h,false);
 const indexes=new Uint8Array(w*h),boxes=Array.from({length:N*N},()=>[w,h,0,0,0]);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let k=0;for(let m=0;m<N-1;m++)k+=(x>=sx[m][y]?1:0)+(y>=sy[m][x]?N:0);
  indexes[y*w+x]=k;
  if(at(x,y)<10)continue;
  const a=boxes[k];a[0]=Math.min(a[0],x);a[1]=Math.min(a[1],y);a[2]=Math.max(a[2],x);a[3]=Math.max(a[3],y);a[4]++
 }
 for(let k=0;k<N*N;k++){
  const [l,t,r,bt,size]=boxes[k];assert(size>3800,id+' : '+k);
  const W=r-l+7,H=bt-t+7,buf=Buffer.alloc(W*H*4);
  for(let y=t;y<=bt;y++)for(let x=l;x<=r;x++)if(indexes[y*w+x]===k){
   const loc=(y*w+x)*4;buf.writeUInt32LE(b.readUInt32LE(loc),((y-t+3)*W+x-l+3)*4)
  }
  const target=N===4?id.slice(4)+'-'+(k+1):(start+k)+'-a';
  if(N===3&&[4,8,16,17].includes(start+k))continue;
  write(path.join(dest,target+'.png'),buf,W,H,sig)
 }
 console.log(id,boxes.map(([x,y,r,b])=>(r-x)+'x'+(b-y)).join(' '))
}
for(const n of [4,8,16,17])extract('boss'+n);
if(process.argv.includes('--all'))['iv','v','mi','mv','q'].forEach((k,i)=>extract('strike'+k,null,3,i*9));
