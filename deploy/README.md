# Mise en ligne du portfolio (CI/CD → VPS Apache)

Adresse : **https://portfolio.mmi24g15.mmi-troyes.fr** (sous-domaine gratuit de ton VPS, rien à acheter).

## Comment ça marche

À chaque `git push`, GitHub Actions lance `.github/workflows/deploy.yml` :

1. **CI** (toutes les branches) : `npm ci` → `npx tsc --noEmit` → `npm run build`. Si une étape échoue, rien n'est déployé.
2. **CD** (seulement `main`) : le dossier `dist/` est envoyé avec `rsync` sur le VPS dans
   `/var/www/portfolio/releases/<commit>/`, puis le lien `current` est basculé sur cette version
   (Apache sert `current`). Le workflow vérifie ensuite que le site répond (code 200).
3. **Release** : si tout est en ligne, une release GitHub est créée (onglet *Releases*), par ex.
   `v2026.12.08-12` = date + numéro du run. Elle contient la liste des changements (pull requests
   fusionnées depuis la release d'avant) et le site construit en `.zip`.

On garde les 5 dernières versions. Les règles Apache du site (pages `/projets/...`, cache, compression)
sont dans `public/.htaccess`, donc versionnées avec le code.

## Installation (une seule fois)

Depuis le dossier du projet, dans WSL :

```bash
# 1. une clé SSH réservée à GitHub Actions (sans mot de passe, elle ne sert qu'au déploiement)
ssh-keygen -t ed25519 -f ~/.ssh/portfolio_deploy -N "" -C "github-actions-portfolio"
# 2. autoriser cette clé sur le VPS (demande ton mot de passe du VPS)
ssh-copy-id -i ~/.ssh/portfolio_deploy.pub mmi24g15@mmi24g15.mmi-troyes.fr
# 3. donner la clé privée à GitHub (secret chiffré, invisible ensuite)
gh secret set SSH_PRIVATE_KEY < ~/.ssh/portfolio_deploy
ssh-keyscan -t ed25519 mmi24g15.mmi-troyes.fr | gh secret set SSH_KNOWN_HOSTS
# 4. préparer Apache + HTTPS sur le VPS (demande ton mot de passe sudo)
scp deploy/setup-server.sh mmi24g15@mmi24g15.mmi-troyes.fr:~
ssh -t mmi24g15@mmi24g15.mmi-troyes.fr "sudo bash ~/setup-server.sh"
```

## Revenir à une version précédente

```bash
ssh mmi24g15@mmi24g15.mmi-troyes.fr
cd /var/www/portfolio && ls -lt releases        # les versions, la plus récente en haut
ln -sfn releases/<ancien-commit> current.tmp && mv -Tf current.tmp current
```

Ou plus simple : `git revert` du mauvais commit sur `main` → le pipeline redéploie tout seul.

## Où regarder si ça casse

- GitHub → onglet **Actions** : le détail de chaque étape.
- Sur le VPS : `/var/log/apache2/portfolio_error.log`.
