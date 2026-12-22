"""
SEO / microdata / accessibility smoke-test для собранной страницы (out/).
Запуск: python3 tests/seo_check.py [base_url]   (по умолчанию http://localhost:8080)
"""
import json, re, sys, urllib.request, html

BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:8080"
errors, warns = [], []


def get(path, headers=None, binary=False):
    req = urllib.request.Request(BASE + path, headers=headers or {})
    with urllib.request.urlopen(req, timeout=15) as r:
        data = r.read()
        return r.status, dict(r.headers), (data if binary else data.decode("utf-8"))


def check(cond, msg):
    (errors if not cond else warns).append(msg) if not cond else None


status, _, page = get("/")
print("GET /", status)
check(status == 200, "Главная не отдаёт 200")

head = page.split("</head>")[0]

def has(pattern):
    return re.search(pattern, head, re.S) is not None

checks = {
    "<title>": r"<title>[^<]{20,70}</title>",
    "meta description": r'<meta name="description" content="[^"]{80,165}"',
    "canonical": r'<link rel="canonical" href="https://gift\.bogatyry\.ru/?"',
    "og:title": r'<meta property="og:title" content="[^"]+"',
    "og:description": r'<meta property="og:description" content="[^"]+"',
    "og:image": r'<meta property="og:image" content="[^"]+/images/og-image\.jpg"',
    "og:image:alt": r'<meta property="og:image:alt" content="[^"]+"',
    "og:locale": r'<meta property="og:locale" content="ru_RU"',
    "og:type": r'<meta property="og:type" content="website"',
    "twitter:card": r'<meta name="twitter:card" content="summary_large_image"',
    "twitter:image": r'<meta name="twitter:image" content="[^"]+og-image\.jpg"',
    "twitter:title": r'<meta name="twitter:title" content="[^"]+"',
    "robots index": r'<meta name="robots" content="[^"]*index',
    "viewport": r'<meta name="viewport" content="width=device-width',
    "theme-color": r'<meta name="theme-color"',
    "og dimensions": r'<meta property="og:image:width" content="1200"',
    "icon": r'<link rel="icon"',
    "apple icon": r'<link rel="apple-touch-icon"',
}
for name, pat in checks.items():
    ok = has(pat)
    print(("OK  " if ok else "FAIL"), name)
    if not ok:
        errors.append("head: " + name)

# ---------- JSON-LD ----------
blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', page, re.S)
check(len(blocks) >= 1, "нет JSON-LD")
ld = json.loads(html.unescape(blocks[0]))
graph = ld.get("@graph", [])
types = []
for n in graph:
    t = n.get("@type")
    types += t if isinstance(t, list) else [t]
print("JSON-LD типы:", types)
for need in ["Organization", "WebSite", "WebPage", "BreadcrumbList", "LocalBusiness", "Product", "FAQPage", "HowTo"]:
    if need not in types:
        errors.append("JSON-LD: нет " + need)
lbs = [n for n in graph if "LocalBusiness" in (n["@type"] if isinstance(n["@type"], list) else [n["@type"]])]
check(len(lbs) == 2, f"LocalBusiness: ожидалось 2, найдено {len(lbs)}")
for lb in lbs:
    for f in ["address", "telephone", "name", "url"]:
        if f not in lb:
            errors.append(f"LocalBusiness {lb.get('name')}: нет {f}")
faq = next(n for n in graph if n["@type"] == "FAQPage")
visible_q = len(re.findall(r"<summary>", page))
print("FAQ в разметке:", len(faq["mainEntity"]), "| вопросов на странице:", visible_q)
check(len(faq["mainEntity"]) == visible_q, "FAQ: число вопросов в разметке не совпадает с видимыми")

# ---------- Контент / доступность ----------
imgs = re.findall(r"<img [^>]*>", page)
noalt = [i for i in imgs if 'alt="' not in i]
print(f"Изображений: {len(imgs)}, без alt: {len(noalt)}")
check(not noalt, f"{len(noalt)} img без alt")
empty_alt_ok = all('alt=""' in i or 'aria-hidden' in i for i in imgs if 'alt=""' in i)
h1 = re.findall(r"<h1[^>]*>", page)
check(len(h1) == 1, f"h1: найдено {len(h1)}")
check('lang="ru"' in page, "нет lang=ru")
check(page.count("<main") == 1, "нет единственного main")
check("Три Богатыря" in page and "Фрунзе, 135" in page and "203-39-90" in page, "в футере нет контактов Три Богатырей")
lazy = sum(1 for i in imgs if 'loading="lazy"' in i)
print(f"lazy-load: {lazy} из {len(imgs)}")
internal_links = re.findall(r'href="(#[\w-]+)"', page)
ids = set(re.findall(r'id="([\w-]+)"', page))
missing = sorted({l[1:] for l in internal_links} - ids)
check(not missing, f"якорные ссылки без цели: {missing}")

# ---------- robots / sitemap / 404 ----------
for path in ["/robots.txt", "/sitemap.xml", "/404.html", "/favicon.ico", "/images/og-image.jpg"]:
    try:
        s, hdrs, body = get(path, binary=path.endswith((".ico", ".jpg")))
        print(("OK  " if s == 200 else "FAIL"), path, s)
        if s != 200:
            errors.append(f"{path}: {s}")
        if path == "/robots.txt":
            check("Sitemap: https://gift.bogatyry.ru/sitemap.xml" in body, "robots.txt: нет Sitemap")
            check("Host: gift.bogatyry.ru" in body, "robots.txt: нет Host")
        if path == "/sitemap.xml":
            check("<loc>https://gift.bogatyry.ru/</loc>" in body, "sitemap: нет главной")
            check("image:image" in body, "sitemap: нет изображений")
    except Exception as e:
        errors.append(f"{path}: {e}")

# заголовки кэша проверим на nginx после деплоя

print("\nОШИБКИ:", len(errors))
for e in errors:
    print("  ✗", e)
sys.exit(1 if errors else 0)
