#!/usr/bin/env bash
# ============================================================
# Деплой gift.bogatyry.ru на бокс.
#
# Запуск из корня репозитория:
#   npm run build
#   deploy/deploy.sh
#
# Переменные (можно вынести в ~/.ssh/config или .env.deploy):
#   DEPLOY_HOST=152.228.96.16
#   DEPLOY_USER=root
#   DEPLOY_KEY=~/.ssh/gift_deploy
#
# Что делает: загружает out/ в releases/<дата>, переключает symlink current,
# проверяет nginx и страницу. Предыдущие 5 релизов хранятся для отката.
# Откат: ssh root@host "ln -sfn releases/<старый> /var/www/gift.bogatyry.ru/current"
# ============================================================
set -euo pipefail

HOST="${DEPLOY_HOST:-152.228.96.16}"
USER="${DEPLOY_USER:-root}"
KEY="${DEPLOY_KEY:-$HOME/.ssh/gift_deploy}"
DOMAIN="gift.bogatyry.ru"
REMOTE_DIR="/var/www/$DOMAIN"
RELEASE="$(date -u +%Y%m%d-%H%M%S)"
SSH=(ssh -i "$KEY" -o StrictHostKeyChecking=accept-new "$USER@$HOST")

cd "$(dirname "$0")/.."
[ -f out/index.html ] || { echo "Нет out/index.html — сначала npm run build"; exit 1; }

echo "→ загружаю релиз $RELEASE"
"${SSH[@]}" "mkdir -p $REMOTE_DIR/releases/$RELEASE"
tar -C out -czf - . | "${SSH[@]}" "tar -C $REMOTE_DIR/releases/$RELEASE -xzf -"

"${SSH[@]}" "set -e
  ln -sfn $REMOTE_DIR/releases/$RELEASE $REMOTE_DIR/current
  chown -R www-data:www-data $REMOTE_DIR/releases/$RELEASE
  nginx -t >/dev/null && systemctl reload nginx
  # чистим старые релизы, оставляем 5 последних
  cd $REMOTE_DIR/releases && ls -1dt */ | tail -n +6 | xargs -r rm -rf
"

echo "→ проверяю страницу"
# Проверки выполняются на самом сервере (через публичный IP), чтобы результат
# не зависел от сети, из которой запущен деплой.
RESULT=$("${SSH[@]}" "c(){ curl -s -o /dev/null -w '%{http_code}' --resolve $DOMAIN:443:$HOST https://$DOMAIN\$1; }; echo \"\$(c /) \$(c /robots.txt) \$(c /sitemap.xml) \$(c /no-such-page)\"")
read -r C1 C2 C3 C4 <<<"$RESULT"
echo "  / = $C1, /robots.txt = $C2, /sitemap.xml = $C3, неизвестная страница = $C4"
[ "$C1" = "200" ] && [ "$C2" = "200" ] && [ "$C3" = "200" ] && [ "$C4" = "404" ] \
  && echo "✓ Деплой $RELEASE готов" \
  || { echo "✗ Проверка не прошла — откатите: ln -sfn $REMOTE_DIR/releases/<предыдущий> $REMOTE_DIR/current"; exit 1; }
