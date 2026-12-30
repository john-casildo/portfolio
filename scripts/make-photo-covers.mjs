// Builds the project covers that show real screenshots (public/projects/<slug>.webp, 1200x750).
// Usage: node scripts/make-photo-covers.mjs <folder with the desktop captures>
// Desktop captures needed: presencia-desktop.png and mynursedex-desktop.png (1280x800 at 2x).
import fs from 'node:fs';
import path from 'node:path';
import {chromium} from '@playwright/test';
import sharp from 'sharp';

const captures = process.argv[2];
if (!captures) throw new Error('Pass the folder with the desktop captures');
const shots = 'public/projects/shots';

const uri = (file) => `data:image/${path.extname(file).slice(1)};base64,${fs.readFileSync(file).toString('base64')}`;
const phone = (file, style) => `<img class="phone" style="${style}" src="${uri(`${shots}/${file}`)}">`;
const desktop = (file) => `<div class="desk"><i></i><img src="${uri(path.join(captures, file))}"></div>`;

const COVERS = {
  encore: phone('encore-booking.webp', 'left:120px;top:120px;transform:rotate(-7deg)') + phone('encore-host-dashboard.webp', 'right:120px;top:120px;transform:rotate(7deg)') + phone('encore-browse.webp', 'left:430px;top:60px;width:340px'),
  presencia: desktop('presencia-desktop.png') + phone('presencia-ios-home.webp', 'right:70px;top:150px;width:290px;transform:rotate(4deg)'),
  mynursedex: desktop('mynursedex-desktop.png') + phone('mynursedex-factcheck.webp', 'right:70px;top:150px;width:290px;transform:rotate(4deg)'),
};

const html = (body) => `<!doctype html><style>
  *{box-sizing:border-box}body{margin:0;width:1200px;height:750px;overflow:hidden;position:relative;background:#F2EFE8}
  .dots{position:absolute;right:-60px;top:-120px;width:560px;height:560px;border-radius:50%;opacity:.2;background:radial-gradient(#0B0B0B 3.2px,transparent 3.6px) 0 0/18px 18px}
  .ring{position:absolute;left:-70px;bottom:-110px;width:400px;height:400px;border-radius:50%;border:28px solid #E10600;opacity:.88}
  .phone{position:absolute;width:300px;border:5px solid #0B0B0B;border-radius:38px;box-shadow:12px 12px 0 #0B0B0B;background:#fff}
  .desk{position:absolute;left:60px;top:80px;width:930px;border:5px solid #0B0B0B;border-radius:16px;overflow:hidden;box-shadow:12px 12px 0 #0B0B0B;transform:rotate(-1.5deg);background:#0B0B0B}
  .desk i{display:block;height:26px;background:radial-gradient(circle at 18px 13px,#E10600 5px,transparent 6px),radial-gradient(circle at 38px 13px,#F2EFE8 5px,transparent 6px),radial-gradient(circle at 58px 13px,#F2EFE8 5px,transparent 6px)}
  .desk img{display:block;width:100%}
</style><div class="dots"></div><div class="ring"></div>${body}`;

const browser = await chromium.launch({channel: process.env.PW_CHANNEL});
const page = await browser.newPage({viewport: {width: 1200, height: 750}, deviceScaleFactor: 2});
for (const [slug, body] of Object.entries(COVERS)) {
  await page.setContent(html(body), {waitUntil: 'load'});
  const out = `public/projects/${slug}.webp`;
  await sharp(await page.screenshot()).webp({quality: 84}).toFile(out);
  console.log('wrote', out, `${Math.round(fs.statSync(out).size / 1024)} KB`);
}
await browser.close();
