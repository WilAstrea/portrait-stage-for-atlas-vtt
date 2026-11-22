import asyncio
from playwright.async_api import async_playwright
BUILD_PLAYER = """(() => {
 const w = document.getElementById('player').contentWindow; const d = w.document;
 d.body.classList.add('atlas-player-window');
 let c = d.getElementById('c'); if (!c) { c = d.createElement('div'); c.id='c'; d.body.appendChild(c); }
 c.innerHTML = '';
 const m = d.createElement('img'); m.id='m'; m.src='/home/claude/atlas-portrait-stage/tests/visual/assets/map.png'; c.appendChild(m);
 const o = d.createElement('div'); o.className='atlas-player-overlays'; c.appendChild(o);
 const wd = d.createElement('div'); wd.textContent='widget'; wd.style.cssText='position:absolute;top:8px;right:8px;background:#333;color:#fff;padding:4px 8px;border-radius:8px'; o.appendChild(wd);
})()"""
CELLS = """(() => { const g = document.getElementById('grid');
 [['tokA',0],['tokB',180]].forEach(([id,x]) => { const cell = document.createElement('div'); cell.className='atlas-asset-grid-cell'; cell.style.transform='translateX('+x+'px)';
  cell.innerHTML = '<div class="atlas-asset-card" data-type="tokens" data-asset-id="'+id+'"><div class="atlas-asset-card-thumb"></div><span class="atlas-asset-card-checkbox"></span></div><div class="atlas-asset-card-actions"></div>';
  cell.querySelector('.atlas-asset-card').addEventListener('click', () => { window.cardClicks = (window.cardClicks||0)+1; });
  g.appendChild(cell); }); })()"""
COUNT = "document.getElementById('player').contentWindow.document.querySelectorAll('.aps-portrait').length"
async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width':1400,'height':600})
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/atlas-portrait-stage/tests/visual/integration.html'); await pg.wait_for_timeout(200)
        await pg.evaluate("it.bridge.watch(document.getElementById('player').contentWindow); it.eyes.observe(document)")
        print('showing before Atlas builds:', await pg.evaluate("it.bridge.showing"))
        await pg.evaluate(BUILD_PLAYER); await pg.wait_for_timeout(100)
        print('showing after Atlas builds:', await pg.evaluate("it.bridge.showing"))
        await pg.evaluate(CELLS); await pg.wait_for_timeout(150)
        print('eye buttons:', await pg.evaluate("document.querySelectorAll('.aps-eye').length"))
        await pg.hover('.atlas-asset-grid-cell >> nth=0'); await pg.wait_for_timeout(50)
        await pg.click('.atlas-asset-grid-cell >> nth=0 >> .aps-eye'); await pg.wait_for_timeout(100)
        await pg.hover('.atlas-asset-grid-cell >> nth=1')
        await pg.click('.atlas-asset-grid-cell >> nth=1 >> .aps-eye'); await pg.wait_for_timeout(500)
        print('on stage:', await pg.evaluate("it.store.get().portraits.map(p => p.name + '@' + p.slot)"), 'portraits drawn:', await pg.evaluate(COUNT), 'card clicks leaked:', await pg.evaluate("window.cardClicks||0"))
        await pg.evaluate("it.store.spotlight(it.store.get().portraits[1].id, false)"); await pg.mouse.move(700,580); await pg.wait_for_timeout(500)
        await pg.screenshot(path='out/integration-1.png')
        await pg.evaluate(BUILD_PLAYER); await pg.wait_for_timeout(300)
        print('after Atlas rebuilds its layer: showing', await pg.evaluate("it.bridge.showing"), 'portraits drawn:', await pg.evaluate(COUNT))
        await pg.hover('.atlas-asset-grid-cell >> nth=0'); await pg.click('.atlas-asset-grid-cell >> nth=0 >> .aps-eye'); await pg.wait_for_timeout(500)
        print('after second press on A:', await pg.evaluate("it.store.get().portraits.map(p => p.name)"), 'drawn:', await pg.evaluate(COUNT), 'eye states:', await pg.evaluate("[...document.querySelectorAll('.aps-eye')].map(b => b.dataset.on)"))
        await pg.mouse.move(700,580); await pg.wait_for_timeout(100)
        await pg.screenshot(path='out/integration-2.png')
        print('errors:', errs)
        await b.close()
asyncio.run(main())
