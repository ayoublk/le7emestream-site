# Le 7ème Stream

Site React du 7ème Stream : réseaux, jeux, outils et recommandations.

Site public : https://ayoublk.github.io/le7emestream-site/

## Développement

```sh
npm ci
npm start
```

## Publication

Chaque push sur `main` compile et déploie automatiquement le site sur GitHub Pages via `.github/workflows/pages.yml`.

```sh
npm run build
```

Le résultat est généré dans `build/`. Les routes utilisent `HashRouter`, compatible avec GitHub Pages, y compris les liens directs vers `/#/recommandations`.

Les fichiers `.env`, les dépendances locales et les sorties de compilation sont exclus du dépôt. Les images restent hébergées sur Cloudinary.
