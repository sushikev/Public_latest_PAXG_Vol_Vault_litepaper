const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const dir = __dirname;
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.svg')).sort();
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 2 });
  for (const f of files) {
    const svg = fs.readFileSync(path.join(dir, f), 'utf8');
    const m = svg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
    const w = m ? Math.ceil(+m[1]) : 1120, h = m ? Math.ceil(+m[2]) : 600;
    const html = `<!doctype html><html><head><meta charset="utf-8">
      <style>*{margin:0;padding:0}html,body{background:#fff}svg{display:block}</style>
      </head><body>${svg}</body></html>`;
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts && document.fonts.ready);
    const el = await page.$('svg');
    const out = path.join(dir, f.replace(/\.svg$/, '.png'));
    await el.screenshot({ path: out });
    console.log('rendered', path.basename(out), `${w}x${h} @2x`);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
