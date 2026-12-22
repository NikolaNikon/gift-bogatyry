# gift.bogatyry.ru — подарочный сертификат Чистопар

Лендинг электронного подарочного сертификата, который действует в двух банях: «Три Богатыря» (Краснодар) и «Тимашевские бани. Чистопар» (Тимашевск). Оплата — через ЮKassa. Страница живёт на поддомене сайта бани, поэтому в подвале — контакты «Три Богатырей».

**Стек:** Next.js 16 (App Router) + чистый CSS, без UI-китов и библиотек анимаций. Сборка — статический экспорт (`out/`), раздаётся nginx с бокса. Шрифты Unbounded и Open Sans подключаются через `next/font` и отдаются с самого домена (без запросов к Google).

## Быстрый старт

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # сборка в out/
npm run preview    # посмотреть собранную статику
python3 tests/seo_check.py   # SEO/микроразметка/alt/robots/sitemap/404
```

Нужен Node.js 20.9+.

## Структура

```
app/
  layout.tsx     — метаданные, шрифты, JSON-LD (вся разметка Schema.org)
  page.tsx       — разметка страницы (все секции)
  globals.css    — стили, адаптив, анимации
  patterns.css   — фирменные паттерны Чистопар (data URI)
  robots.ts      — /robots.txt
  sitemap.ts     — /sitemap.xml
  not-found.tsx  — 404
lib/
  site.ts        — ВСЕ контакты, тексты, FAQ, каталог цен (править здесь)
  schema.ts      — генератор Schema.org
components/
  Header.tsx     — шапка с мобильным меню
  Reveal.tsx     — появление блоков при прокрутке (IntersectionObserver)
deploy/
  nginx/gift.bogatyry.ru.conf — конфиг nginx
  setup-server.sh             — первичная настройка сервера
  deploy.sh                   — выкладка релиза с проверкой и откатом
tests/seo_check.py            — автотест SEO и разметки
public/images/                — фото и логотипы (webp, OG-картинка)
```

## Что править перед запуском

Всё содержимое — в `lib/site.ts`. Правки автоматически попадают и на страницу, и в разметку.

| Что | Где | Статус |
|---|---|---|
| Номиналы и цены | `CATALOG` в `lib/site.ts` | Пустой массив = каталог не утверждён: показывается заглушка, цены в Schema.org не выводятся. Заполните — в разметке появится `AggregateOffer` с ценами и Google сможет показывать rich-сниппет. |
| Канал поддержки | `CONTACTS.support.channel` | Пока пусто — в блоке поддержки показываются телефон и почта Чистопара. |
| Фото Тимашевских бань | `app/page.tsx`, блок «Где действует», плейсхолдер `.bath-ph` | Нужны 1–2 горизонтальных фото (16:10). |
| Визуал сертификата | `app/page.tsx`, блок `.gift` в первом экране | Место для макета от дизайнера Чистопар. |
| Оферта, правила, политика ПД | `app/page.tsx`, подвал | Пока заглушки `href="#"`. |
| Продавец (наименование, ИНН/ОГРН) | `app/page.tsx`, подвал, `.ftr-seller` | Нужен для ЮKassa. |
| Коды подтверждения | `.env.local` (см. `.env.example`) | Яндекс.Вебмастер и Google Search Console. |
| Почтовые индексы | `lib/site.ts` | 350000 и 352700 — проверить. |

Фото — из папки Яндекс.Диска (пакет «Три Богатыри»). До публикации подтвердите права на изображения и согласие гостей и сотрудников на съёмку (см. README пакета фото).

## SEO и микроразметка

Что уже сделано:

- **Meta:** title (57 символов), description, keywords, canonical `https://gift.bogatyry.ru/`, robots `index,follow`, googlebot с `max-image-preview:large`, theme-color, `lang="ru"`.
- **Open Graph:** `og:type`, `og:site_name`, `og:locale ru_RU`, `og:title`, `og:description`, `og:url`, `og:image` 1200×630 + размеры + alt.
- **Twitter:** `summary_large_image`, title, description, image + alt.
- **Schema.org (один `@graph`):** Organization (Чистопар), WebSite, WebPage, BreadcrumbList, два LocalBusiness (обе бани с адресами и телефонами, у Тимашевских — часы работы), Product «Подарочный сертификат» (+ `AggregateOffer`, когда заполнен каталог), FAQPage (7 вопросов — совпадает с видимыми), HowTo (4 шага покупки), способы оплаты.
- **Техническое SEO:** `robots.txt` с `Sitemap` и `Host`, `sitemap.xml` с `image:image`, 404-страница, семантика (`main`, один `h1`, `address`, `details/summary`), alt у всех изображений, `width/height` у картинок против сдвигов, lazy-load для не первых экранов, `fetchpriority=high` для hero.
- **Доступность:** skip-link, `aria-expanded` у меню, фокус-стили, `prefers-reduced-motion`.
- **Производительность:** статика, gzip, `immutable`-кэш для `/_next/static`, webp, шрифты с домена. HTML ~16 КБ в gzip.

После подключения домена: Яндекс.Вебмастер → «Добавить сайт» → `gift.bogatyry.ru`, подтверждение метатегом (код в `.env.local`, пересборка). То же — Google Search Console. Валидаторы: [Яндекс Вебмастер «Организации»](https://webmaster.yandex.ru/), Google Rich Results Test, Schema Markup Validator.

## Деплой

Сервер: Ubuntu 24.04, `152.228.96.16`. Статика в `/var/www/gift.bogatyry.ru/releases/<дата>`, актуальный релиз — симлинк `current`. Хранится 5 последних релизов.

```bash
npm run build
deploy/deploy.sh
```

Скрипт загружает релиз, переключает симлинк, перезагружает nginx и проверяет с сервера `/` (200), `/robots.txt`, `/sitemap.xml` и 404. При неудаче — инструкция по откату.

Откат:

```bash
ssh root@152.228.96.16 "ln -sfn /var/www/gift.bogatyry.ru/releases/<предыдущая-дата> /var/www/gift.bogatyry.ru/current"
```

Доступ: SSH-ключ `~/.ssh/gift_deploy` (копия лежит у владельца задачи; для новых разработчиков сгенерируйте свой и добавьте в `/root/.ssh/authorized_keys`).

### DNS и SSL

1. В DNS-зоне `bogatyry.ru` добавить: `gift  A  152.228.96.16` (TTL 300–3600).
2. Дождаться распространения (`nslookup gift.bogatyry.ru`).
3. Выпустить сертификат:

```bash
ssh root@152.228.96.16
certbot --nginx -d gift.bogatyry.ru --redirect --agree-tos -m <email> --no-eff-email
```

certbot сам добавит HTTPS-блок и редирект с HTTP; конфиг останется в `/etc/nginx/sites-available/gift.bogatyry.ru.conf`. Продление — автоматически (systemd-таймер certbot).

## Что дальше (интеграции)

Кнопка «Купить сертификат» и каталог — пока якорь на блок каталога. Когда будет выбран способ приёма платежей ЮKassa (виджет ЮKassa, ссылка на оплату из CRM, или подключение каталога E-Gift с оплатой ЮKassa), вставить в блок `#catalog` соответствующий код/ссылки и заполнить `CATALOG`. Сайт статический — платёжный виджет подключается клиентским скриптом или ссылкой на платёжную форму, серверный код для этого не нужен.
