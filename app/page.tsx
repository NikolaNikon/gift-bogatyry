import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Script from "next/script";
import {
  BUY_STEPS,
  CATALOG,
  CONCEPT,
  CONTACTS,
  EGIFT,
  FAQ,
  LEGAL,
  PAINS,
  PAYMENT_METHODS,
  RECIPIENTS,
  SOLUTIONS,
  TERMS,
  USE_STEPS,
} from "@/lib/site";

const { mainBath: MB, secondBath: SB, brand } = CONTACTS;

const PAY_ICONS: Record<string, string> = {
  "Банковские карты": "M3 6h18v12H3z M3 10h18",
  "СБП": "M7 3h10v18H7z M10 18h4",
  "SberPay": "M5 19v-6a7 7 0 0 1 14 0v6 M9 19h6",
  "ЮMoney": "M12 3v18 M8 7h8 M8 12h8",
};

function PayIcon({ name }: { name: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PAY_ICONS[name] ?? "M12 4v16 M4 12h16"} />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Header />

      <main id="main">
        {/* ================= Первый экран ================= */}
        <section className="hero on-dark pat dark tile" id="top" aria-labelledby="hero-title">
          <div className="wrap">
            <div>
              <p className="tag beige">Подарочный сертификат Чистопар</p>
              <h1 id="hero-title" className="anim a1">
                Не знаете, что подарить? <span>Подарите баню</span>
              </h1>
              <p className="lead anim a2">
                Электронный сертификат Чистопар действует сразу в <b>двух банях</b>: «Три Богатыря» в
                Краснодаре и «Тимашевских банях» в Тимашевске. Получатель сам решит, куда пойти и когда.
              </p>
              <div className="hero-cta anim a3">
                <a className="btn btn-beige" href="#catalog">
                  Купить сертификат
                </a>
                <a className="btn btn-o" href="#baths">
                  Где действует
                </a>
              </div>
              <p className="pay-line anim a4">
                <span className="yk">ЮKassa</span> Оплата любым удобным способом: картой, СБП, SberPay, ЮMoney
              </p>
              <dl className="facts anim a5">
                <div>
                  <dt>2 бани — один подарок</dt>
                  <dd>Краснодар и Тимашевск</dd>
                </div>
                <div>
                  <dt>За минуту</dt>
                  <dd>электронно, без доставки</dd>
                </div>
                <div>
                  <dt>Впечатление, а не вещь</dt>
                  <dd>пар, чан, чай и отдых</dd>
                </div>
              </dl>
            </div>
            <div className="hero-media anim a2">
              <div className="photo">
                <img
                  srcSet="/images/hero-800.webp 800w, /images/hero-1200.webp 1200w, /images/hero.webp 1600w"
                  sizes="(max-width: 1080px) 92vw, 46vw"
                  alt="Мастер бани парит гостя берёзовым веником в парной «Три Богатырей» в Краснодаре"
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              {/*
                Место под визуал сертификата. Отрисовку готовит дизайнер Чистопар —
                заменить содержимое .gift на его макет, сохранив размеры 5:6.9.
              */}
              <div className="gift" aria-hidden="true">
                <img src="/images/logo-black.webp" alt="" width={471} height={321} />
                <p className="g-t">Подарочный сертификат</p>
                <p className="g-s">электронный, в телефоне</p>
                <ul className="g-baths">
                  <li>Три Богатыря</li>
                  <li>Тимашевские бани</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================= Боль выбора ================= */}
        <section className="sec beige pat wood" id="why" aria-labelledby="why-title">
          <div className="wrap">
            <Reveal className="sec-h">
              <p className="eyebrow">Знакомая история?</p>
              <h2 id="why-title">Подарок, который не хочется переделывать</h2>
              <p className="sub">День рождения, 23 февраля, годовщина или просто «хочу порадовать» — и снова муки выбора.</p>
            </Reveal>
            <ul className="pains" role="list">
              {PAINS.map((p, i) => (
                <Reveal as="li" key={p.title} className="pain" delay={i * 80}>
                  <span className="x" aria-hidden="true">✕</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className="solve">
              <div>
                <h3>Сертификат Чистопар снимает выбор с вас</h3>
                <p className="s-sub">Один подарок — и вопрос «а что ему подарить?» закрыт.</p>
              </div>
              <ul role="list">
                {SOLUTIONS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>


        {/* ================= Кому подарить ================= */}
        <section className="sec" id="who" aria-labelledby="who-title">
          <div className="wrap">
            <Reveal className="sec-h">
              <p className="eyebrow">Кому подарить</p>
              <h2 id="who-title">Банный сертификат уместен почти всем мужчинам</h2>
              <p className="sub">Проверенный подарок на день рождения, 23 февраля, Новый год, годовщину или «спасибо за работу».</p>
            </Reveal>
            <ul className="who" role="list">
              {RECIPIENTS.map((r, i) => (
                <Reveal as="li" key={r.who} className="recip" delay={i * 60}>
                  <h3>{r.who}</h3>
                  <p>{r.text}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal as="p" className="who-self">
              …или подарите себе — повод найдётся. <a href="#catalog">Выбрать сертификат</a>
            </Reveal>
          </div>
        </section>

        {/* ================= Где действует ================= */}
        <section className="sec grayl pat round" id="baths" aria-labelledby="baths-title">
          <div className="wrap">
            <Reveal className="sec-h">
              <p className="eyebrow">Где действует</p>
              <h2 id="baths-title">Один сертификат — две бани</h2>
              <p className="sub">Подарок под любой формат: шумная мужская компания или закрытая баня с чаном.</p>
            </Reveal>
            <Reveal className="scheme" aria-label="Как работает сертификат Чистопар: один сертификат действует в двух банях">
              <div className="sch-card">
                <span className="sch-lbl">1 подарок</span>
                <b>Сертификат Чистопар</b>
                <span className="sch-sub">на кассе — QR-код</span>
              </div>
              <div className="sch-arrows" aria-hidden="true"><span /><span /></div>
              <div className="sch-list">
                <div className="sch-item"><i className="dot g" aria-hidden="true" />Три Богатыря · Краснодар</div>
                <div className="sch-item"><i className="dot b" aria-hidden="true" />Тимашевские бани · Тимашевск</div>
              </div>
            </Reveal>
            <Reveal className="concept">
              {CONCEPT.map((c) => (
                <p key={c}>{c}</p>
              ))}
            </Reveal>
            <div className="baths">
              <Reveal as="article" className="bath">
                <div className="ph-img">
                  <img
                    srcSet="/images/banya-zone-600.webp 600w, /images/banya-zone-900.webp 900w, /images/banya-zone.webp 1200w"
                  sizes="(max-width: 1080px) 92vw, 46vw"
                    alt="Банная зона «Три Богатырей» с деревянными купелями и мозаичной стеной"
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="tag dark">Три Богатыря · Краснодар</span>
                  <span className="ok">Сертификат действует</span>
                </div>
                <div className="bath-b">
                  <h3>Мужская общественная баня «Три Богатыря»</h3>
                  <p>
                    Каменные печи и мягкий пар, парения от мастеров, ресторан с «богатырским» меню. Одна из
                    старейших бань Краснодара.
                  </p>
                  <address className="meta">
                    <div>
                      <b>Адрес</b>
                      <span>{MB.city}, {MB.street}</span>
                    </div>
                    <div>
                      <b>Телефон</b>
                      <a href={MB.phoneHref}>{MB.phone}</a>
                    </div>
                    <div>
                      <b>С {MB.since} года</b>
                      <span>парим по-настоящему</span>
                    </div>
                  </address>
                </div>
              </Reveal>

              <Reveal as="article" className="bath" delay={120}>
                {/* Фото Тимашевских бань добавим из папки Яндекс.Диска */}
                <div className="bath-ph pat wood" role="img" aria-label="Место под фото «Тимашевских бань» в Тимашевске — фото готовится">
                  <img src="/images/logo-black.webp" alt="" width={471} height={321} loading="lazy" />
                  <span>Фото Тимашевских бань — из папки</span>
                  <span className="ok">Сертификат действует</span>
                </div>
                <div className="bath-b">
                  <h3>Тимашевские бани. Чистопар</h3>
                  <p>
                    Баня на дровах с чаном и ледяной купелью. Закрытые комплексы для своей компании — отдых в
                    формате загородной бани.
                  </p>
                  <address className="meta">
                    <div>
                      <b>Адрес</b>
                      <span>{SB.city}, {SB.street.replace("мкр. Садовод, ", "")}</span>
                    </div>
                    <div>
                      <b>Телефон</b>
                      <a href={SB.phoneHref}>{SB.phone}</a>
                    </div>
                    <div>
                      <b>Время</b>
                      <span>ежедневно с {SB.opens} до {SB.closes}</span>
                    </div>
                  </address>
                </div>
              </Reveal>
            </div>
            <Reveal as="p" className="bath-caption">
              Где удобнее — туда и идите. <span>Сертификат принимают в обеих банях.</span>
            </Reveal>
          </div>
        </section>

        {/* ================= Что вы дарите ================= */}
        <section className="sec" id="what" aria-labelledby="what-title">
          <div className="wrap what">
            <Reveal className="photo">
              <img
                srcSet="/images/master-venik-600.webp 600w, /images/master-venik-900.webp 900w, /images/master-venik.webp 1200w"
                sizes="(max-width: 1080px) 92vw, 46vw"
                alt="Мастер готовит берёзовый веник для парения гостя в мужской бане «Три Богатыря»"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <Reveal>
              <p className="eyebrow">Что вы дарите</p>
              <h2 id="what-title">Не бумажку, а настоящий банный ритуал</h2>
              <p className="sub">
                Электронный подарочный сертификат Чистопар. После оплаты он приходит в электронном виде —
                сохраните его в телефоне и передайте получателю.
              </p>
              <ul className="chips" role="list">
                <li className="chip b">Парения у мастеров</li>
                <li className="chip g">Чан и ледяные купели</li>
                <li className="chip u">Чай после парной</li>
              </ul>
              <div className="mosaic">
                <img src="/images/venik.webp" alt="Подготовленный берёзовый веник крупным планом" width={700} height={1050} loading="lazy" decoding="async" />
                <img src="/images/pech.webp" alt="Огонь в каменной печи парной «Три Богатырей»" width={700} height={467} loading="lazy" decoding="async" />
                <img src="/images/chay.webp" alt="Стакан чая с лимоном после парной" width={700} height={467} loading="lazy" decoding="async" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= Каталог ================= */}
        <section className="sec greenl pat tile" id="catalog" aria-labelledby="catalog-title">
          <div className="wrap">
            <Reveal className="sec-h">
              <p className="eyebrow">Каталог</p>
              <h2 id="catalog-title">Выберите подарок</h2>
              <p className="sub">
                Три номинала на выбор, цена равна номиналу. Сертификат действует {EGIFT.validMonths} месяцев в двух банях.
              </p>
            </Reveal>
            {/* Продукты с ценами — для покупателя и для проверки ЮKassa */}
            <ul className="prod" role="list">
              {CATALOG.map((c, i) => (
                <Reveal as="li" key={c.name} className="pd" delay={i * 70}>
                  <p className="pd-price">
                    {c.price.toLocaleString("ru-RU")} <span>₽</span>
                  </p>
                  <h3>{c.name}</h3>
                  {c.description && <p>{c.description}</p>}
                  <p className="pd-meta">Срок: {Math.round((c.validDays ?? 365) / 30)} мес. · Цена = номинал</p>
                </Reveal>
              ))}
            </ul>
            <p className="deliv">
              <b>Как получить:</b> электронный сертификат с QR-кодом приходит на e-mail сразу после оплаты, вместе с чеком.
              Покажите его на кассе любой из двух бань. Печатная доставка не требуется.
            </p>
            {/* Реальный виджет продаж E-Gift: вставляет свою разметку в #certificate_widget */}
            <div className="egift" role="region" aria-label="Покупка сертификата">
              <p className="egift-h">Выберите номинал и оплатите</p>
              <div id="certificate_widget" />
              <noscript>
                <p>
                  Для покупки нужен JavaScript. Без него позвоните {LEGAL.seller.phone} или напишите на {LEGAL.seller.email}.
                </p>
              </noscript>
            </div>
            <Script src={EGIFT.widgetSrc} strategy="afterInteractive" />
            <Reveal className="yk" id="payment">
              <span className="yk-badge">ЮKassa</span>
              <b>Оплата любым удобным способом</b>
              {PAYMENT_METHODS.map((m) => (
                <span className="m" key={m}>
                  <PayIcon name={m} /> {m}
                </span>
              ))}
            </Reveal>
            <Reveal as="p" className="pay-note">
              Оплата в защищённом платёжном окне ЮKassa: банковские карты МИР, СБП, SberPay, ЮMoney. Данные карты не
              хранятся на сайте.
            </Reveal>
          </div>
        </section>

        {/* ================= Как купить ================= */}
        <section className="sec" id="buy" aria-labelledby="buy-title">
          <div className="wrap">
            <Reveal className="sec-h">
              <p className="eyebrow">Как купить</p>
              <h2 id="buy-title">Подарок за минуту</h2>
            </Reveal>
            <ol className="steps" role="list">
              {BUY_STEPS.map((s, i) => (
                <Reveal as="li" key={s.title} className="step" delay={i * 80}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= Как использовать ================= */}
        <section className="sec bluel pat sharp" id="use" aria-labelledby="use-title">
          <div className="wrap use">
            <Reveal className="photo">
              <img
                srcSet="/images/kupele-600.webp 600w, /images/kupele-900.webp 900w, /images/kupele.webp 1200w"
                sizes="(max-width: 1080px) 92vw, 46vw"
                alt="Гость принимает ледяную воду у деревянной купели в парной «Три Богатырей»"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <Reveal>
              <p className="eyebrow">Как использовать</p>
              <h2 id="use-title">Принимают в двух банях</h2>
              <ol className="ulist" role="list">
                {USE_STEPS.map((s, i) => (
                  <li className="u" key={s.title}>
                    <span className="n" aria-hidden="true">{i + 1}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="use-note">Один сертификат — две бани. Можно потратить в той, куда удобнее приехать.</p>
            </Reveal>
          </div>
        </section>

        {/* ================= Условия ================= */}
        <section className="sec" id="terms" aria-labelledby="terms-title">
          <div className="wrap">
            <Reveal className="sec-h">
              <p className="eyebrow">Условия и ограничения</p>
              <h2 id="terms-title">Важно знать до покупки</h2>
            </Reveal>
            <ul className="cond" role="list">
              {TERMS.map((t, i) => (
                <Reveal as="li" key={t.title} className="cc" delay={i * 70}>
                  <span className="ic" aria-hidden="true" />
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="sec beige pat round" id="faq" aria-labelledby="faq-title">
          <div className="wrap">
            <Reveal className="sec-h center">
              <p className="eyebrow">Вопросы и ответы</p>
              <h2 id="faq-title">Частые вопросы</h2>
            </Reveal>
            <div className="faq">
              {FAQ.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>
                    <h3>{f.q}</h3>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>


        {/* ================= Нижний призыв ================= */}
        <section className="cta-band green pat tile" aria-labelledby="cta-title">
          <div className="wrap">
            <Reveal className="cta-in">
              <div>
                <h2 id="cta-title">Не тратьте вечер на выбор</h2>
                <p>Подарите впечатление: один сертификат — две бани, оплата через ЮKassa.</p>
              </div>
              <a className="btn btn-dark" href="#catalog">Купить сертификат</a>
            </Reveal>
          </div>
        </section>

        {/* ================= Поддержка ================= */}
        <section className="sec dk pat dark wood" id="support" aria-labelledby="support-title">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">Поддержка</p>
              <h2 id="support-title">Поможем с подарком</h2>
            </Reveal>
            <div className="sup">
              <Reveal className="sup-c">
                <span className="tag beige">Сертификат и оплата</span>
                <h3>Вопросы по покупке, оплате и сертификату</h3>
                <p>{brand.name} — эксперты в банном деле.</p>
                {CONTACTS.support.channel ? (
                  <p className="big">{CONTACTS.support.channel}</p>
                ) : (
                  <p className="big">
                    <a href={brand.phoneHref}>{brand.phone}</a>
                  </p>
                )}
                <p>
                  <a href={`mailto:${brand.email}`}>{brand.email}</a>
                </p>
              </Reveal>
              <Reveal className="sup-c" delay={100}>
                <span className="tag green">Применение на месте</span>
                <h3>Баня, где принимают сертификат</h3>
                <p>
                  «{MB.name}»: <a href={MB.phoneHref}>{MB.phone}</a>, {MB.city}, {MB.street}
                </p>
                <p className="sup-p2">
                  «{SB.name}»: <a href={SB.phoneHref}>{SB.phone}</a>, {SB.city}, {SB.street.replace("мкр. Садовод, ", "")}
                </p>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ================= Подвал: контакты бани, на поддомене которой живёт страница ================= */}
      <footer className="ftr">
        <div className="wrap">
          <div>
            <img src="/images/logo-tb-white.png" alt="Три Богатыря — мужская баня в Краснодаре" width={374} height={169} loading="lazy" />
            <p className="ftr-tag">Электронные подарочные сертификаты «Чистопар» действуют в двух банях сети: «Три Богатыря» (Краснодар) и «Тимашевские бани. Чистопар» (Тимашевск).</p>
          </div>
          <div>
            <h2>Три Богатыря</h2>
            <address>
              Мужская общественная баня
              <br />
              {MB.city}, {MB.street}
              <br />
              <a href={MB.phoneHref}>{MB.phone}</a>
              <br />
              <a href={MB.url} rel="noopener">bogatyry.ru</a>
            </address>
          </div>
          <div>
            <h2>Документы</h2>
            <a href="#terms">Условия и ограничения</a>
            <a href="/oferta">Публичная оферта</a>
            <a href="/requisites">Реквизиты и контакты</a>
            <a href="https://metechcards.ru/offer" rel="noopener">
              Политика обработки персональных данных
            </a>
          </div>
          <div>
            <h2>Оплата</h2>
            <p>Платежи проводит ЮKassa. Данные карты не хранятся на сайте.</p>
            <p className="ftr-seller">
              Продавец: {LEGAL.seller.full}.
              <br />
              ИНН {LEGAL.seller.inn}, ОГРНИП {LEGAL.seller.ogrnip}.
            </p>
          </div>
        </div>
        <div className="wrap ftr-b">
          <span>© {new Date().getFullYear()} «Три Богатыря» · Парим с {MB.since} года</span>
          <span>
            {LEGAL.seller.short} · ИНН {LEGAL.seller.inn} · ОГРНИП {LEGAL.seller.ogrnip} ·{" "}
            <a className="inline-link" href="/requisites">
              Реквизиты
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
