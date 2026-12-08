#!/usr/bin/env bash
# One-time setup of the portfolio on the VPS (Debian + Apache). Run it ON the server, with sudo:
#   sudo bash setup-server.sh
# It is safe to run again: it only adds what is missing.
#
# What it does:
#   1. creates /var/www/portfolio, owned by your user (so GitHub Actions can upload without sudo)
#   2. adds an Apache site for portfolio.mmi24g15.mmi-troyes.fr
#   3. asks Let's Encrypt for the HTTPS certificate (same as your other subdomains)
set -euo pipefail

DOMAIN="portfolio.mmi24g15.mmi-troyes.fr"
SITE_DIR="/var/www/portfolio"
DEPLOY_USER="${SUDO_USER:-mmi24g15}"

if [ "$(id -u)" -ne 0 ]; then echo "Lance-moi avec sudo : sudo bash setup-server.sh"; exit 1; fi

echo "→ rsync (used by GitHub Actions to upload the site)"
command -v rsync >/dev/null || apt-get install -y rsync

echo "→ folders in $SITE_DIR"
# releases/<commit> = one folder per version; current = a link to the version that is online
mkdir -p "$SITE_DIR/releases"
if [ ! -e "$SITE_DIR/current" ]; then
  mkdir -p "$SITE_DIR/releases/placeholder"
  echo '<!doctype html><meta charset="utf-8"><title>Ana Tatrishvili</title><p>Bientôt en ligne…</p>' > "$SITE_DIR/releases/placeholder/index.html"
  ln -s releases/placeholder "$SITE_DIR/current"
fi
chown -R "$DEPLOY_USER:$DEPLOY_USER" "$SITE_DIR"

echo "→ Apache site"
cat > /etc/apache2/sites-available/portfolio.conf <<EOF
# Portfolio — files are uploaded by GitHub Actions (see .github/workflows/deploy.yml)
<VirtualHost *:80>
    ServerName $DOMAIN
    DocumentRoot $SITE_DIR/current

    <Directory $SITE_DIR>
        Options -Indexes +FollowSymLinks
        # lets the site's own .htaccess (SPA fallback + cache) work
        AllowOverride All
        Require all granted
    </Directory>

    ErrorLog \${APACHE_LOG_DIR}/portfolio_error.log
    CustomLog \${APACHE_LOG_DIR}/portfolio_access.log combined
</VirtualHost>
EOF
a2enmod headers deflate >/dev/null
a2ensite portfolio >/dev/null
apache2ctl configtest
systemctl reload apache2

echo "→ HTTPS certificate (Let's Encrypt)"
if command -v certbot >/dev/null; then
  certbot --apache -d "$DOMAIN" --redirect --non-interactive --agree-tos --keep-until-expiring
else
  echo "certbot n'est pas installé : sudo apt install certbot python3-certbot-apache, puis relance ce script."
fi

echo "✓ Fini. Le site répond sur https://$DOMAIN (page d'attente jusqu'au premier déploiement)."
