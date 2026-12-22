import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/chromium")
    for w in [320,390,768,1440]:
      for path in ["/","/oferta","/requisites"]:
        pg=await b.new_page(viewport={"width":w,"height":900},reduced_motion="reduce")
        await pg.goto("http://127.0.0.1:8082"+path,wait_until="networkidle")
        await pg.add_style_tag(content="*{animation:none!important;transition:none!important}.reveal{opacity:1!important;transform:none!important}main>.sec{content-visibility:visible!important;contain-intrinsic-size:none!important}")
        await pg.evaluate("document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-in'))")
        h=await pg.evaluate("document.body.scrollHeight")
        for y in range(0,h,600):
          await pg.evaluate(f"window.scrollTo(0,{y})"); await pg.wait_for_timeout(60)
        await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(400)
        n=path.strip('/') or 'home'
        await pg.screenshot(path=f"/home/ubuntu/chisto/deliver/resp/{n}-{w}.png",full_page=True)
        await pg.close()
    await b.close()
asyncio.run(m())
