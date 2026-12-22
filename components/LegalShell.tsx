import type { ReactNode } from "react";
import { CONTACTS, LEGAL } from "@/lib/site";

const MB = CONTACTS.mainBath;

/** Общий каркас для юридических страниц: шапка «Три Богатырей», контент, подвал с реквизитами. */
export default function LegalShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <header className="hdr lh">
        <div className="wrap">
          <a className="logo" href="/" aria-label="Три Богатыря — подарочный сертификат, на главную">
            <img src="/images/logo-tb-white.png" alt="Три Богатыря — баня в Краснодаре" width={374} height={169} />
            <span className="logo-sub">сертификат Чистопар</span>
          </a>
          <a className="btn btn-beige btn-sm" href="/#catalog">
            Купить сертификат
          </a>
        </div>
      </header>
      <main className="legal" id="main">
        <div className="wrap">
          <nav className="crumbs" aria-label="Хлебные крошки">
            <a href="/">Сертификат</a> <span aria-hidden="true">/</span> <span>{title}</span>
          </nav>
          <h1>{title}</h1>
          {children}
        </div>
      </main>
      <footer className="ftr">
        <div className="wrap ftr-b">
          <span>
            © {new Date().getFullYear()} «Три Богатыря», {MB.city}, {MB.street} · {MB.phone}
          </span>
          <span>
            {LEGAL.seller.short} · ИНН {LEGAL.seller.inn} · ОГРНИП {LEGAL.seller.ogrnip} ·{" "}
            <a className="inline-link" href="/requisites">Реквизиты</a> ·{" "}
            <a className="inline-link" href="/oferta">Оферта</a>
          </span>
        </div>
      </footer>
    </>
  );
}
