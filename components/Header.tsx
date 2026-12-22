"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#why", label: "Почему сертификат" },
  { href: "#baths", label: "Где действует" },
  { href: "#catalog", label: "Каталог" },
  { href: "#who", label: "Кому подарить" },
  { href: "#faq", label: "Вопросы" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`hdr${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap">
        {/* Страница живёт на поддомене сайта бани — в шапке логотип Три Богатырей,
            Чистопар остаётся продавцом сертификата мелкой подписью */}
        <a className="logo" href="#top" aria-label="Три Богатыря — баня в Краснодаре, на главную">
          <img src="/images/logo-tb-white.png" alt="Три Богатыря — баня в Краснодаре" width={374} height={169} fetchPriority="high" />
          <span className="logo-sub">сертификат Чистопар</span>
        </a>
        <nav id="menu" className={`nav${open ? " open" : ""}`} aria-label="Основное меню">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hdr-r">
          <a className="btn btn-beige btn-sm" href="#catalog">
            Купить сертификат
          </a>
          <button
            type="button"
            className={`burger${open ? " open" : ""}`}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
