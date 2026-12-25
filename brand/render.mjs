// Draws every frame of the banner into the folder named by the first argument.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 820, height: 460 }, deviceScaleFactor: 2 });
await page.goto(new URL('draw.html', import.meta.url).href);
const timeline = await page.evaluate(() => load());
const banner = page.locator('#bn');
const frames = [];
for (let k = 0; k < timeline.length; k++) {
  const [x, y] = await page.evaluate((k) => draw(k), k);
  if (x > 0 || y > 0) throw new Error(`frame ${k} does not fit the window`);
  const file = path.resolve(out, `${String(k).padStart(3, '0')}.png`);
  await banner.screenshot({ path: file, omitBackground: true });
  frames.push([file, timeline[k][1], timeline[k][0]]);
}
fs.writeFileSync(path.join(out, 'list.json'), JSON.stringify(frames));
await browser.close();
