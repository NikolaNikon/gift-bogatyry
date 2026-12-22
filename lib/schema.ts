import {
  BUY_STEPS,
  CATALOG,
  CONTACTS,
  FAQ,
  LEGAL,
  PAYMENT_METHODS,
  SITE_URL,
} from "./site";

const abs = (p: string) => new URL(p, SITE_URL).toString();

function postal(c: { street: string; city: string; region: string; country: string; postalCode?: string }) {
  return {
    "@type": "PostalAddress",
    streetAddress: c.street,
    addressLocality: c.city,
    addressRegion: c.region,
    addressCountry: c.country,
    ...(c.postalCode ? { postalCode: c.postalCode } : {}),
  };
}

export function buildJsonLd() {
  const main = CONTACTS.mainBath;
  const second = CONTACTS.secondBath;
  const brand = CONTACTS.brand;

  const brandOrg = {
    "@type": "Organization",
    "@id": `${brand.url}/#organization`,
    name: brand.name,
    url: brand.url,
    slogan: brand.tagline,
    email: brand.email,
    telephone: brand.phone,
    logo: {
      "@type": "ImageObject",
      url: abs("/images/logo-black.webp"),
      width: 471,
      height: 321,
    },
  };

  const mainBath = {
    "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
    "@id": `${main.url}/#localbusiness`,
    name: main.name,
    description:
      "Мужская общественная баня в Краснодаре с парениями у мастеров и рестораном. Парим с 1917 года.",
    url: main.url,
    telephone: main.phone,
    image: abs("/images/banya-zone.webp"),
    logo: {
      "@type": "ImageObject",
      url: abs("/images/logo-tb.png"),
      width: 374,
      height: 169,
    },
    address: postal(main),
  };

  const secondBath = {
    "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
    "@id": `${second.url}/#localbusiness`,
    name: second.name,
    description:
      "Баня на дровах с чаном и купелью в Тимашевске. Закрытые комплексы для компании.",
    url: second.url,
    telephone: second.phone,
    address: postal(second),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: second.opens,
      closes: second.closes,
    },
  };

  // Продавец (ИП Хабарова) — сторона договора и получатель оплаты в ЮKassa
  const seller = {
    "@type": "Organization",
    "@id": `${SITE_URL}/requisites#seller`,
    name: LEGAL.seller.full,
    url: `${SITE_URL}/requisites`,
    taxID: LEGAL.seller.inn,
    telephone: LEGAL.seller.phone,
    email: LEGAL.seller.email,
    address: {
      "@type": "PostalAddress",
      postalCode: "350012",
      addressLocality: "Краснодар",
      addressRegion: "Краснодарский край",
      streetAddress: "ул. Красных Партизан, д. 1/4, корп. 9, кв. 23",
      addressCountry: "RU",
    },
  };

  const product: Record<string, unknown> = {
    "@type": "Product",
    "@id": `${SITE_URL}/#product`,
    name: "Подарочный сертификат Чистопар",
    alternateName: "Электронный подарочный сертификат в баню",
    description:
      "Электронный подарочный сертификат Чистопар. Действует в мужской бане «Три Богатыря» (Краснодар) и «Тимашевских банях» (Тимашевск). Оплата через ЮKassa.",
    image: [abs("/images/og-image.jpg"), abs("/images/hero.webp")],
    category: "GiftCertificate",
    brand: { "@type": "Brand", name: brand.name },
    seller: { "@id": seller["@id"] },
    isRelatedTo: [
      { "@id": mainBath["@id"] },
      { "@id": secondBath["@id"] },
    ],
    acceptedPaymentMethod: PAYMENT_METHODS.map((m) => ({ "@type": "PaymentMethod", name: m })),
  };

  // Цены выводим, только если каталог утверждён.
  if (CATALOG.length > 0) {
    const prices = CATALOG.map((c) => c.price);
    product.offers = {
      "@type": "AggregateOffer",
      priceCurrency: "RUB",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: CATALOG.length,
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/#catalog`,
      seller: { "@id": seller["@id"] },
      offers: CATALOG.map((c) => ({
        "@type": "Offer",
        name: c.name,
        price: c.price,
        priceCurrency: "RUB",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/#catalog`,
        seller: { "@id": seller["@id"] },
      })),
    };
  }

  const faq = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const howTo = {
    "@type": "HowTo",
    "@id": `${SITE_URL}/#howto`,
    name: "Как купить подарочный сертификат в баню",
    description: "Четыре шага покупки электронного сертификата Чистопар.",
    totalTime: "PT1M",
    estimatedCost: { "@type": "MonetaryAmount", currency: "RUB", value: 0 },
    step: BUY_STEPS.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.text,
      url: `${SITE_URL}/#${["buy", "buy", "payment", "buy"][i]}`,
    })),
  };

  const breadcrumbs = {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}/#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Три Богатыря", item: main.url + "/" },
      { "@type": "ListItem", position: 2, name: "Подарочный сертификат", item: SITE_URL + "/" },
    ],
  };

  const webPage = {
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL + "/",
    name: "Подарочный сертификат в баню — Три Богатыря и Тимашевские бани",
    inLanguage: "ru-RU",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#product` },
    breadcrumb: { "@id": `${SITE_URL}/#breadcrumb` },
    primaryImageOfPage: { "@type": "ImageObject", url: abs("/images/og-image.jpg") },
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL + "/",
    name: "Подарочный сертификат Три Богатыря",
    inLanguage: "ru-RU",
    publisher: { "@id": `${brand.url}/#organization` },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [seller, brandOrg, website, webPage, breadcrumbs, mainBath, secondBath, product, faq, howTo],
  };
}
