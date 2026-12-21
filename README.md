# Site vitrine d'ANA

Site de l'Association pour une Nouvelle Autonomie, publié sur https://alexis59495.github.io/ana-site/.

Nuxt 4 + Nuxt UI + Nuxt Content, généré en pages statiques (`nuxt generate`) et déployé sur GitHub Pages par GitHub Actions à chaque push sur `main`.
Vocabulaire : [GLOSSARY.md](GLOSSARY.md). Décisions : [docs/adr/](docs/adr/).

## Modifier le contenu

- Les textes des pages sont dans `content/*.md` (une page = un fichier).
- La page Actualités (`app/pages/actualites.vue`) affiche les dernières publications Instagram, récupérées à chaque génération du site depuis un flux [Behold](https://behold.so) (`modules/instagram.ts`, variable `INSTAGRAM_FEED_URL`). Le site est regénéré et redéployé chaque jour à 5 h UTC.
- E-mail, liens réseaux sociaux et HelloAsso : `app/site.ts` (menu et pied de page) — les mêmes adresses apparaissent aussi dans les textes `content/*.md`.

## Commandes

```bash
npm install
npm run dev        # http://localhost:3000/ana-site/
npm test           # génère le site puis lance les tests Playwright (pages, liens, accessibilité WCAG AA, fil Instagram, mentions légales)
npm run typecheck
```

## À faire avant la mise en ligne

- [ ] Créer le dépôt `ana-site` sur GitHub (`alexis59495`), pousser `main`, puis Settings → Pages → Source : **GitHub Actions**.
- [ ] Créer un flux JSON sur behold.so avec le compte @asso.ana59 et mettre son URL (`https://feeds.behold.so/…`) dans le secret de dépôt `INSTAGRAM_FEED_URL` (et dans `.env` pour le développement local).
- [ ] Remplacer les photos provisoires de `public/images/` (Hanna, Atelier coiffure, Atelier photo, prêt d'équipement) et mettre à jour leur nom et leur texte alternatif dans `content/*.md`. Accord écrit des personnes visibles (patients, personnel de l'hôpital).
- [ ] Compléter l'équipe dans `content/index.md`.
- [ ] Relire tous les textes de `content/`.
