import asyncio, json, sys
from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8082"
OUT = "/home/ubuntu/chisto/deliver/resp"
WIDTHS = [320, 360, 390, 414, 430, 600, 768, 834, 1024, 1280, 1440, 1920]
PATHS = ["/", "/oferta", "/requisites"]

JS = """() => {
  const vw = document.documentElement.clientWidth;
  const bad = [];
  document.querySelectorAll('body *').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    if (getComputedStyle(el).visibility === 'hidden') return;
    const cs = getComputedStyle(el);
    if (cs.position === 'fixed' || cs.clipPath !== 'none') return;
    if (r.right > vw + 1 || r.left < -1) {
      // skip if any ancestor clips overflow
      let p = el.parentElement, clipped = false;
      while (p && p !== document.body) {
        const pc = getComputedStyle(p);
        if (/(hidden|clip|auto|scroll)/.test(pc.overflowX)) { clipped = true; break; }
        p = p.parentElement;
      }
      if (!clipped) bad.push((el.tagName + '.' + (el.className && el.className.baseVal === undefined ? el.className : '') ).slice(0,60) + ` [${Math.round(r.left)},${Math.round(r.right)}]`);
    }
  });
  return {vw, sw: document.documentElement.scrollWidth, bad: bad.slice(0, 12)};
}"""

async def main():
    import os; os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/chromium")
        for path in PATHS:
            for w in WIDTHS:
                pg = await b.new_page(viewport={"width": w, "height": 900}, reduced_motion="reduce",
                                      device_scale_factor=1, is_mobile=w < 768, has_touch=w < 768)
                await pg.goto(BASE + path, wait_until="networkidle")
                await pg.add_style_tag(content="*{animation:none!important;transition:none!important}.reveal{opacity:1!important;transform:none!important}main>.sec{content-visibility:visible!important;contain-intrinsic-size:none!important}")
                await pg.evaluate("document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-in'))")
                await pg.wait_for_timeout(300)
                r = await pg.evaluate(JS)
                flag = "OVERFLOW" if r["sw"] > r["vw"] + 1 else "ok"
                print(f"{path:12} {w:5} {flag} sw={r['sw']}")
                for x in r["bad"]: print("    ", x)
                if w in (320, 390, 768, 1440):
                    name = f"{OUT}/{path.strip('/').replace('/', '_') or 'home'}-{w}.png"
                    await pg.screenshot(path=name, full_page=True)
                await pg.close()
        await b.close()

asyncio.run(main())
