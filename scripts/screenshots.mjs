import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const BASE = 'http://localhost:3000';
const OUT = 'docs/screenshots/round-2';
const WIDTHS = [1920, 1440, 1024, 768, 390, 360];
const SECTIONS = ['#hero', '#experience', '#projects', '#oss', '#writing', '#contact'];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

for (const w of WIDTHS) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${OUT}/full-${w}.png`, fullPage: true });
  console.log(`full-${w}.png`);

  // Section screenshots at 1440 and 390
  if (w === 1440 || w === 390) {
    for (const sel of SECTIONS) {
      try {
        const el = await page.$(sel);
        if (el) {
          await el.screenshot({ path: `${OUT}/section-${sel.slice(1)}-${w}.png` });
          console.log(`section-${sel.slice(1)}-${w}.png`);
        }
      } catch (e) {
        console.error(`Failed ${sel} at ${w}: ${e.message}`);
      }
    }
  }
  await page.close();
}

await browser.close();
console.log('Done');
