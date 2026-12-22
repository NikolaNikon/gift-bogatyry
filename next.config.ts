import type { NextConfig } from "next";

/**
 * Страница gift.bogatyry.ru — одностраничный лендинг подарочных сертификатов.
 * Сборка выгружается в `out/` (static export) и раздаётся nginx с бокса.
 * Next Image не используется, поэтому оптимизатор отключён.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
