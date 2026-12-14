// Build a review sheet from explicit page versions. Do not guess from names or times.
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require(require.resolve('sharp',{paths:[__dirname,path.resolve(path.dirname(process.execPath),'..')]}));
async function main() {
  const [out,...args] = process.argv.slice(2);
  if (!out || !/\.png$/i.test(out) || !args.length || args.length%3) throw Error('Usage: node overview.cjs OUT.png PAGE STATUS IMAGE [PAGE STATUS IMAGE ...]');
  const rows=[],seen=new Set();
  for(let i=0;i<args.length;i+=3){
    const [id,state,file]=args.slice(i,i+3);
    if(!/^\d{1,5}$/.test(id)||seen.has(Number(id))) throw Error('Invalid or duplicate page '+id);
    if(!['已确认','待确认','位置稿'].includes(state)) throw Error('Unknown status '+state);
    seen.add(Number(id));rows.push({id,state,file});
  }
  rows.sort((a,b)=>Number(a.id)-Number(b.id));
  const cols=Math.min(rows.length,rows.length>6?4:3),w=cols>2?416:576,h=w*9/16,pad=16,bar=38;
  const layers=[];
  for(const [i,{id,state,file}] of rows.entries()){
    const left=pad+(i%cols)*(w+pad),top=pad+Math.floor(i/cols)*(h+bar+pad);
    const input=await sharp(file).rotate().resize(w,h,{fit:'contain',background:'#d9e1ea'}).flatten({background:'#fff'}).png().toBuffer();
    const color=state==='已确认'?'#175c54':state==='待确认'?'#94460b':'#445583';
    const label=Buffer.from(`<svg width="${w}" height="${bar}" xmlns="http://www.w3.org/2000/svg"><text x="3" y="25" font-family="Microsoft YaHei,sans-serif" font-size="18" font-weight="bold" fill="${color}">第 ${id} 页　·　${state}</text></svg>`);
    layers.push({input:label,left,top},{input,left,top:top+bar});
  }
  const img=await sharp({create:{width:cols*(w+pad)+pad,height:Math.ceil(rows.length/cols)*(h+bar+pad)+pad,channels:3,background:'#edf2f7'}}).composite(layers).png().toBuffer();
  await fs.writeFile(out,img,{flag:'wx'});
  console.log(rows.map(r=>r.id+' '+r.state+' '+path.basename(r.file)).join('\n'));
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
