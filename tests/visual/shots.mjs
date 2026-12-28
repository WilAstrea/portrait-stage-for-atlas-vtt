// Pictures of the stage and the panel, to look at: `node tests/visual/shots.mjs [name…]`, into tests/visual/out.
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const here = dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(import.meta.url)('playwright');
mkdirSync(join(here, 'out'), { recursive: true });
await esbuild.build({ entryPoints: [join(here, 'shots-entry.ts')], bundle: true, outfile: join(here, 'out/shots.js'), alias: { obsidian: join(here, 'panel-shim.ts') }, logLevel: 'error' });

const FIVE_E = [
  ['Blinded', '#475569', 'blindfold'], ['Charmed', '#db2777', 'heart'], ['Deafened', '#0891b2', 'hearing-disabled'], ['Exhaustion', '#92400e', 'tired-eye'],
  ['Frightened', '#7c3aed', 'terror'], ['Grappled', '#ea580c', 'grab'], ['Incapacitated', '#b91c1c', 'knockout'], ['Invisible', '#c7d2fe', 'invisible'],
  ['Paralyzed', '#38bdf8', 'frozen-body'], ['Petrified', '#78716c', 'stoned-skull'], ['Poisoned', '#16a34a', 'poison'], ['Prone', '#d97706', 'foot-trip'],
  ['Restrained', '#0d9488', 'imprisoned'], ['Stunned', '#facc15', 'knocked-out-stars'], ['Unconscious', '#1e3a8a', 'sleepy'],
];
const OTHERS = [['Burning', '#f97316', 'flame'], ['Bleeding', '#b91c1c', 'bleeding-wound'], ['Concentrating', '#8b5cf6', 'meditation'], ['Dying', '#7f1d1d', 'skull'], ['Slowed', '#3b82f6', 'snail'], ['Hasted', '#facc15', 'lightning'], ['Frozen', '#38bdf8', 'frozen-body'], ['Confused', '#e879f9', 'spiral-bloom'], ['Vulnerable', '#ef4444', 'cracked-shield'], ['Marked', '#f472b6', '']];

const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const open = async () => {
  const page = await browser.newPage({ viewport: { width: 2000, height: 900 } });
  page.on('pageerror', (e) => console.log('ERROR', e.message));
  page.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', m.text()));
  return page;
};
const only = process.argv.slice(2);
async function shot(name, set, arg, wait = 900) {
  if (only.length > 0 && !only.some((n) => name.startsWith(n))) return;
  const page = await open();
  await page.goto(`file://${join(here, 'shots.html')}`);
  await page.evaluate(() => {
    window.cast = (n) => {
      for (let i = 0; i < n; i++) shots.store.add({ path: `${shots.files[i % 6].basename}-${i}.png`, name: `${shots.files[i % 6].basename} ${i}` });
      return shots.store.get().portraits;
    };
  });
  const after = await page.evaluate(set, arg);
  await page.waitForTimeout(wait);
  await page.screenshot({ path: join(here, 'out', `${name}.png`) });
  if (after) console.log(name, after);
  await page.close();
}

const conditions = (list) => {
  const cast = window.cast(list.length);
  shots.live(Object.fromEntries(cast.map((p, i) => [p.name, { conditions: [list[i]] }])));
};
await shot('conditions-1', conditions, FIVE_E.slice(0, 5));
await shot('conditions-2', conditions, FIVE_E.slice(5, 10));
await shot('conditions-3', conditions, FIVE_E.slice(10));
await shot('conditions-4', conditions, OTHERS.slice(0, 5));
await shot('conditions-5', conditions, OTHERS.slice(5));
for (const kind of ['rain', 'snow', 'sand', 'embers', 'mist', 'clouds']) {
  await shot(`weather-stage-${kind}`, (k) => { window.cast(4); shots.store.setWeather(k); }, kind, 1600);
}
await shot('weather-figures', () => { window.cast(4).slice(2).forEach((p) => shots.store.flip(p.id)); shots.store.setSceneWeather({ kind: 'snow', direction: 135, speed: 0.4, density: 0.9 }); }, null, 1600);
await shot('light', () => { const cast = window.cast(6); shots.store.setEffect('light', true); shots.live(Object.fromEntries(cast.map((p, i) => [p.name, { light: ['#3d3d3d', '#ff9e3d', '#6a7bb0', '#ffffff', '#8a5030', '#50a070'][i] }]))); });
const crowd = () => {
  const cast = window.cast(12);
  shots.store.setEffect('turnPortrait', false);
  const hp = (i) => ({ current: 33 - i * 2, max: 33, temp: i === 2 ? 5 : 0 });
  shots.live(Object.fromEntries(cast.map((p, i) => [p.name, { hp: hp(i), health: hp(i), turn: i === 1 }])));
  shots.store.spotlight(cast[1].id, false);
  shots.fight(cast.slice(0, 5).map((p, i) => ({ key: p.id, name: p.name, hp: i === 3 ? null : hp(i), ownHp: i === 3, turn: i === 1, hidden: i === 4 })));
};
await shot('crowd', crowd);
await shot('rolls', () => { window.cast(4); shots.rolls([['Umbra', null], ['Kaelen', null], ['Goblin', 14], ['Skeleton Warrior of the Deep', 9]].map(([name, initiative], i) => ({ id: `r${i}`, name, initiative }))); });
await shot('six', () => { const cast = window.cast(6); shots.store.setOffset(cast[0].id, 4, 18); shots.store.resize(cast[1].id, 220); shots.store.setOffset(cast[1].id, 0, -90); });
// A weather setting in and clearing: how much of the stage it covers, every 400 ms.
if (only.length === 0 || only.includes('transition')) {
  const page = await open();
  await page.goto(`file://${join(here, 'shots.html')}`);
  const cover = async (steps) => {
    const seen = [];
    for (let i = 0; i < steps; i++) {
      seen.push(await page.evaluate(() => {
        const sheet = document.querySelector('.aps-weather');
        if (sheet.classList.contains('is-off')) return 0;
        const { data } = sheet.getContext('2d').getImageData(0, 0, sheet.width, sheet.height);
        let sum = 0;
        for (let n = 3; n < data.length; n += 4) sum += data[n];
        return Math.round((sum / data.length) * 4);
      }));
      await page.waitForTimeout(400);
    }
    return seen.join(' ');
  };
  for (const kind of ['rain', 'mist']) {
    await page.evaluate((k) => shots.store.setWeather(k), kind);
    console.log(kind, 'sets in', await cover(9));
  }
  await page.evaluate(() => shots.store.setWeather('none'));
  console.log('clears', await cover(7));
}
// The small stage by hand, as the GM uses it.
if (only.length === 0 || only.includes('hands')) {
  const page = await open();
  await page.goto(`file://${join(here, 'shots.html')}`);
  await page.evaluate(() => {
    for (const f of shots.files.slice(0, 3)) shots.store.add({ path: f.path, name: f.basename });
    window.pulses = [];
    shots.store.onPulse((p) => window.pulses.push(p.hold ?? 'once'));
  });
  await page.waitForTimeout(500);
  const first = () => page.evaluate(() => (({ scale, offsetPct, raisePct, spotlight }) => ({ scale, offsetPct, raisePct, spotlight }))(shots.store.get().portraits[0]));
  const item = async () => page.locator('.aps-preview-item').first().boundingBox();
  const drag = async (from, to, during) => {
    await page.mouse.move(...from);
    await page.mouse.down();
    await page.mouse.move((from[0] + to[0]) / 2, (from[1] + to[1]) / 2);
    await page.mouse.move(...to);
    if (during) await during();
    await page.mouse.up();
    await page.waitForTimeout(120);
  };
  let b = await item();
  const middle = (r) => [r.x + r.width / 2, r.y + r.height / 2];
  await drag(middle(b), [middle(b)[0] + 80, middle(b)[1] - 30], () => page.evaluate(() => shots.store.setEffect('blur', true)));
  console.log('dragged', await first());
  b = await page.locator('.aps-preview-handle').first().boundingBox();
  await drag(middle(b), [middle(b)[0] + 10, middle(b)[1] + 40], () => page.screenshot({ path: join(here, 'out/hands.png') }));
  console.log('scaled', await first());
  b = await item();
  await page.mouse.move(...middle(b));
  await page.mouse.wheel(0, -100);
  await page.waitForTimeout(100);
  await page.keyboard.press('ArrowUp');
  await page.waitForTimeout(100);
  console.log('wheel and key', await first());
  await page.mouse.click(...middle(b));
  await page.waitForTimeout(100);
  console.log('clicked', await first());
  await page.keyboard.down('Alt');
  await page.mouse.click(...middle(await item()));
  await page.keyboard.up('Alt');
  await page.waitForTimeout(100);
  console.log('put back', await first());
  const shake = page.locator('[aria-label^="Sacudida"]');
  await shake.click();
  const s = middle(await shake.boundingBox());
  await page.mouse.move(...s);
  await page.mouse.down();
  await page.waitForTimeout(500);
  await page.evaluate(() => shots.store.setEffect('blur', false));
  await page.waitForTimeout(100);
  const running = await page.evaluate(() => document.getElementById('content').getAnimations().length);
  await page.mouse.move(100, 100);
  await page.mouse.up();
  await page.waitForTimeout(500);
  const after = await page.evaluate(() => document.getElementById('content').getAnimations().length);
  await shake.click();
  console.log('shake', await page.evaluate(() => window.pulses.join(',')), 'moving while held', running, 'after', after);
}
await browser.close();
