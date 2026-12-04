// Génère les PNG du photobooth : node photobooth/render.js
const { chromium } = require('playwright');
const path = require('path');
const out = path.join(__dirname, 'export');
const jobs = [
  ['single', 1200, 1800], ['strip', 600, 1800], ['title', 1200, 600],
];
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  for (const [layout, w, h] of jobs) {
    for (const preview of layout === 'title' ? [0] : [0, 1]) {
      const p = await b.newPage({ viewport: { width: w, height: h } });
      await p.goto('file://' + path.join(__dirname, 'design.html') + `?layout=${layout}&preview=${preview}`);
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(300);
      const name = `bal-des-secrets-${layout}${preview ? '-apercu' : ''}.png`;
      await p.screenshot({ path: path.join(out, name), omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
      console.log(name);
      await p.close();
    }
  }
  await b.close();
})();
