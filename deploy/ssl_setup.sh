#!/usr/bin/env bash
# Выпуск SSL Let's Encrypt для gift.bogatyry.ru. Запускать ПОСЛЕ того, как в DNS Beget
# появится A-запись: gift → 152.228.96.16.
set -euo pipefail
DOMAIN=gift.bogatyry.ru
IP=152.228.96.16
EMAIL="${1:-nikonorov@chistopar.ru}"

resolved=$(getent ahostsv4 "$DOMAIN" | awk '{print $1}' | head -1 || true)
if [ "$resolved" != "$IP" ]; then
  echo "DNS ещё не указывает на $IP (сейчас: ${resolved:-нет записи}). Повторите позже."
  exit 1
fi

certbot --nginx -d "$DOMAIN" --redirect --agree-tos -m "$EMAIL" --no-eff-email
systemctl enable --now certbot.timer
curl -sI "https://$DOMAIN" | head -1
