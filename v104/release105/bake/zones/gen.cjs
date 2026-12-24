const G=require('geopattern'),fs=require('fs');const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const L={hive:'hexagons',scale:'overlappingCircles',wave:'sineWaves',shard:'triangles',ring:'concentricCircles',seal:'tessellation',circuit:'nestedSquares',arrow:'chevrons',chain:'overlappingRings',plate:'mosaicSquares',diamond:'diamonds',octa:'octogons',cross:'xes'};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:1200}});
 for(const [k,g] of Object.entries(L)){let svg=G.generate('wulin-'+k,{generator:g,color:'#808080',baseColor:'#808080'}).toString();const w=+/width="([\d.]+)"/.exec(svg)[1],h=+/height="([\d.]+)"/.exec(svg)[1];
  svg=svg.replace(/<svg /,'<svg viewBox="0 0 '+w+' '+h+'" ').replace(/width="[\d.]+"/,'width="1024"').replace(/height="[\d.]+"/,'height="'+Math.round(1024*h/w)+'"');
  await p.setContent('<body style="margin:0;background:#808080">'+svg+'</body>');const H=Math.round(1024*h/w);await p.setViewportSize({width:1024,height:H});await p.screenshot({path:k+'.png'});console.log(k,g,w,h)}
 await b.close()})()
