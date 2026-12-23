"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#why", label: "Почему сертификат", short: "Зачем" },
  { href: "#baths", label: "Где действует", short: "Бани" },
  { href: "#catalog", label: "Каталог", short: "Каталог" },
  { href: "#who", label: "Кому подарить", short: "Кому" },
  { href: "#faq", label: "Вопросы", short: "Вопросы" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`hdr${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap">
        {/* Страница живёт на поддомене сайта бани — в шапке логотип Три Богатырей,
            Чистопар остаётся продавцом сертификата мелкой подписью */}
        <a className="logo" href="#top" aria-label="Три Богатыря — баня в Краснодаре, на главную">
          <img src="/images/logo-tb-white.png" alt="Три Богатыря — баня в Краснодаре" width={374} height={169} fetchPriority="high" />
          <span className="logo-sub">сертификат Чистопар</span>
        </a>
        {/* Навигация всегда видна: на десктопе — в строке шапки, на телефоне — второй строкой */}
        <nav id="menu" className="nav" aria-label="Основное меню">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              <span className="l-long">{l.label}</span>
              <span className="l-short" aria-hidden="true">{l.short}</span>
            </a>
          ))}
        </nav>
        <div className="hdr-r">
          <a className="btn btn-beige btn-sm" href="#catalog">
            Купить сертификат
          </a>
        </div>
      </div>
    </header>
  );
}
