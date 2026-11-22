import asyncio, sys
from playwright.async_api import async_playwright
SETUP = """
const S = window.Stage; const host = document.querySelector('.atlas-player-overlays');
window.r = new S.StageRenderer(host, {...S.DEFAULT_LOOK, durationMs: 300}, p => p);
let st = S.EMPTY_STAGE; let n = 0; const mk = () => 'id' + (++n);
const names = ['knight','tiger','frog','skeleton','elf','girl'];
const prefs = {frog:{scale:100,flipped:false}};
for (const name of names) st = S.ops.addPortrait(st, {path:'assets/'+name+'.png', name}, undefined, 'sides', mk).state;
// place them like the reference: left trio, right trio
const order = {knight:0,tiger:1,frog:2,skeleton:3,elf:4,girl:5};
for (const p of st.portraits) st = S.ops.moveTo(st, p.id, order[p.name]);
for (const p of st.portraits) if (p.slot >= 3) st = S.ops.toggleFlip(st, p.id);
window.st = st; window.r.render(st);
"""
async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width':1600,'height':900})
        errs=[]; pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/atlas-portrait-stage/tests/visual/index.html')
        await pg.evaluate(SETUP)
        await pg.wait_for_timeout(120); await pg.screenshot(path='out/1-entering.png')
        await pg.wait_for_timeout(700); await pg.screenshot(path='out/2-six.png')
        await pg.evaluate("const tiger = st.portraits.find(p=>p.name==='tiger'); st = Stage.ops.toggleSpotlight(st, tiger.id, false); r.render(st)")
        await pg.wait_for_timeout(700); await pg.screenshot(path='out/3-spotlight.png')
        await pg.evaluate("const g = st.portraits.find(p=>p.name==='girl'); st = Stage.ops.removePortrait(st, g.id); const f = st.portraits.find(p=>p.name==='frog'); st = Stage.ops.setScale(st, f.id, 100); r.render(st)")
        await pg.wait_for_timeout(120); await pg.screenshot(path='out/4-leaving.png')
        await pg.wait_for_timeout(700); await pg.screenshot(path='out/5-left.png')
        print('errors:', errs, 'children:', await pg.evaluate("document.querySelectorAll('.aps-portrait').length"))
        await b.close()
asyncio.run(main())
