// Local diagnostic only. The originals stay untouched. Requires Node and sharp.
const fs = require('node:fs/promises');
const path = require('node:path');

// Codex also ships sharp next to the bundled Node binary on Windows.
const sharp = require(require.resolve('sharp', {
  paths: [__dirname, path.resolve(path.dirname(process.execPath), '..')]
}));

async function main() {
  const [out, candidate, template, previous, draft, ...extra] = process.argv.slice(2);
  if (!out || !candidate || !template || extra.length || !/\.png$/i.test(out)) {
    throw Error('Usage: node compare.cjs OUT.png CURRENT TEMPLATE [APPROVED|-] [DRAFT|-]');
  }
  const items = [
    ['A   本页所选模板', template], ['B   待检查的成图', candidate],
    ['C   同套已确认页', previous], ['D   本页文字位置稿', draft]
  ].filter(([,file]) => file && file !== '-');
  if (items.length < 2 || candidate === '-' || template === '-') throw Error('Both template and current image are required.');
  const w = 832, h = 468, bar = 38, gap = 16, layers = [];
  const reports = [];
  for (let idx = 0; idx < items.length; idx++) {
    const [title, file] = items[idx];
    const meta = await sharp(file).metadata();
    const left = gap + (idx%2)*(w+gap);
    const top = gap + Math.floor(idx/2)*(h+bar+gap);
    const label = Buffer.from(`<svg width="${w}" height="${bar}" xmlns="http://www.w3.org/2000/svg">
      <text x="4" y="24" font-family="Microsoft YaHei, sans-serif" font-size="18" font-weight="bold" fill="#163856">${title}</text>
      <text x="${w-5}" y="24" text-anchor="end" font-family="sans-serif" font-size="16" fill="#3b4f60">${meta.width} × ${meta.height}</text></svg>`);
    const input = await sharp(file).rotate().resize(w, h, {fit:'contain',background:'#d7dfe5'}).flatten({background:'#fff'}).png().toBuffer();
    layers.push({input: label, left, top}, {input, left, top:top+bar});
    reports.push([title, path.basename(file), meta.width, meta.height]);
  }
  const board = await sharp({create:{width:2*w+3*gap,height:Math.ceil(items.length/2)*(h+bar+gap)+gap,channels:3,background:'#eef2f5'}})
      .composite(layers).png().toBuffer();
  await fs.writeFile(out,board,{flag:'wx'});
  console.log(JSON.stringify(reports));
}
main().catch(error=>{console.error(error.message);process.exitCode=1});

