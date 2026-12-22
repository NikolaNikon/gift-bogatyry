#!/usr/bin/env bash
# ============================================================
# Первичная настройка бокса для gift.bogatyry.ru (Ubuntu 24.04).
# Запуск на сервере от root, один раз:
#   bash deploy/setup-server.sh
# Скрипт идемпотентен: повторный запуск ничего не ломает.
# ============================================================
set -euo pipefail

DOMAIN="gift.bogatyry.ru"
ROOT_DIR="/var/www/$DOMAIN"
REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"

export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq nginx certbot python3-certbot-nginx ufw

# --- каталоги релизов ---
mkdir -p "$ROOT_DIR/releases" "$ROOT_DIR/shared"

# --- nginx ---
install -m 644 "$REPO_DIR/deploy/nginx/$DOMAIN.conf" "/etc/nginx/sites-available/$DOMAIN.conf"
ln -sf "/etc/nginx/sites-available/$DOMAIN.conf" "/etc/nginx/sites-enabled/$DOMAIN.conf"
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl enable --now nginx
systemctl reload nginx

# --- firewall: только SSH и веб ---
ufw --force default deny incoming
ufw --force default allow outgoing
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

echo
echo "Готово. Дальше:"
echo "  1. Добавьте DNS-запись:  $DOMAIN  A  152.228.96.16"
echo "  2. Когда запись заработает, выпустите сертификат:"
echo "     certbot --nginx -d $DOMAIN --redirect --agree-tos -m <email> --no-eff-email"
