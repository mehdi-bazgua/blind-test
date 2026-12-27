#!/usr/bin/env bash
# Démarre la pile de production sur https://localhost, vérifie les accès, puis
# supprime ses conteneurs et ses données. À ne jamais lancer sur le serveur.
set -euo pipefail
cd "$(dirname "$0")/.."

password=$(openssl rand -hex 16)
SITE_PASSWORD_HASH=$(docker run --rm caddy:2.11.4-alpine caddy hash-password --plaintext "$password")
POSTGRES_PASSWORD=$(openssl rand -hex 16)
export SITE_ADDRESS=localhost SITE_USER=test SITE_PASSWORD_HASH POSTGRES_PASSWORD

compose() { docker compose -p blind-test-verif -f compose.prod.yaml "$@"; }
trap 'compose down -v' EXIT
compose up -d --build --wait

failed=0
check() { # code attendu, chemin, options de curl
  local expected=$1 path=$2 code
  shift 2
  code=$(curl -sk --path-as-is --retry 5 --retry-all-errors -o /dev/null -w '%{http_code}' "$@" "https://localhost$path")
  if [ "$code" = "$expected" ]; then echo "ok     $code $path"; else
    echo "ECHEC  $code au lieu de $expected : $path"
    failed=1
  fi
}
socket='/socket.io/?EIO=4&transport=polling'

check 200 /health
check 401 /
check 401 "$socket"
check 200 / -u "test:$password"
check 200 "$socket" -u "test:$password"

# Aucune variante de chemin ne doit ouvrir de session temps réel sans mot de passe.
for path in '/socket.io/../health' '/socket.io/%2e%2e/health' '/health/../socket.io/'; do
  if curl -sk --path-as-is "https://localhost$path?EIO=4&transport=polling" | grep -q '"sid"'; then
    echo "ECHEC  mot de passe contourné : $path"
    failed=1
  else echo "ok     bloqué $path"; fi
done
exit $failed
