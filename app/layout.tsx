import type { Metadata, Viewport } from "next";
import { Open_Sans, Unbounded } from "next/font/google";
import Script from "next/script";
import { CONTACTS, SITE_URL } from "@/lib/site";
import { buildJsonLd } from "@/lib/schema";
import "./patterns.css";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["cyrillic", "latin"],
  weight: ["500", "600"],
  variable: "--font-unbounded",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

const TITLE = "Подарочный сертификат в баню — Три Богатыря и Тимашевские бани";
const DESCRIPTION =
  "Не знаете, что подарить мужчине? Подарите баню: электронный сертификат Чистопар действует в «Три Богатырях» в Краснодаре и «Тимашевских банях». Электронный, без доставки.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Три Богатыря",
  },
  description: DESCRIPTION,
  applicationName: "Подарочный сертификат Три Богатыря",
  keywords: [
    "подарочный сертификат",
    "подарочный сертификат баня",
    "сертификат в баню Краснодар",
    "подарок мужчине баня",
    "подарок мужу баня",
    "Три Богатыря сертификат",
    "Тимашевские бани сертификат",
    "парение в подарок",
    "электронный сертификат Чистопар",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "Три Богатыря",
    url: SITE_URL + "/",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Подарочный сертификат Чистопар — баня в подарок в «Три Богатырях» и «Тимашевских банях»",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "Один сертификат — две бани: «Три Богатыря» в Краснодаре и «Тимашевские бани» в Тимашевске. Электронный, без доставки.",
    images: {
      url: "/images/og-image.jpg",
      alt: "Подарочный сертификат Чистопар — баня в подарок",
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: "/apple-icon.png",
  },
  formatDetection: { telephone: false, email: false, address: false },
  other: {
    "yandex-verification": process.env.NEXT_PUBLIC_YANDEX_VERIFICATION ?? "",
    "google-site-verification": process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ?? "",
  },
  authors: [{ name: CONTACTS.brand.name, url: CONTACTS.brand.url }],
  creator: CONTACTS.brand.name,
  publisher: CONTACTS.mainBath.name,
  category: "Подарки",
};

export const viewport: Viewport = {
  themeColor: "#3B3B3B",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = buildJsonLd();
  return (
    <html lang="ru" className={`${unbounded.variable} ${openSans.variable}`}>
      <head>
        {/* hero-фото — LCP-элемент на мобильных: грузим раньше остального */}
        <link
          rel="preload"
          as="image"
          href="/images/hero-800.webp"
          imageSrcSet="/images/hero-800.webp 800w, /images/hero-1200.webp 1200w, /images/hero.webp 1600w"
          imageSizes="(max-width: 1080px) 92vw, 46vw"
          fetchPriority="high"
        />
        {/* Яндекс Метрика: вебвизор, кликмап, ecommerce */}
        <Script id="yandex-metrika" strategy="beforeInteractive">
          {"(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=115283205','ym');ym(115283205,'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:\"dataLayer\",referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});"}
        </Script>
      </head>
      <body>
        {/* Класс .js включает анимации появления; без JS контент виден сразу */}
        <Script id="js-flag" strategy="beforeInteractive">
          {"document.documentElement.classList.add('js')"}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip" href="#main">
          Перейти к содержанию
        </a>
        <noscript>
          <div>
            <img
              src="https://mc.yandex.ru/watch/115283205"
              style={{ position: "absolute", left: "-9999px" }}
              alt=""
            />
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}
