import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Страница не найдена",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="nf dk pat dark tile">
      <img src="/images/logo-white.webp" alt="Чистопар" width={471} height={321} className="nf-logo" />
      <h1>Страница не найдена</h1>
      <p>Похоже, этой страницы нет или адрес изменился. Подарочные сертификаты — на главной.</p>
      <a className="btn btn-beige" href="/">
        На главную
      </a>
    </main>
  );
}
