# Yasmine Ben Haj Salah — Portfolio

Portfolio bilingue (FR / EN) d'ingénieure en systèmes embarqués, robotique et IA appliquée.
Il réunit les projets, le parcours, un « Engineering Journey » mis à jour au fil de l'année et un journal technique.

## Stack

- Next.js 16 (App Router, pages statiques) · React 19 · TypeScript
- Tailwind CSS · Motion · mode clair / sombre
- Articles en Markdown (gray-matter + marked)

## Démarrer

```bash
npm install
npm run dev       # http://localhost:3000
npm run check     # vérifie images, traductions et points à compléter
npm run build     # build de production
```

## Organisation

| Dossier | Contenu |
|---|---|
| `content/` | Toutes les données du site (FR + EN) — **le seul dossier à modifier au quotidien** |
| `content/journal/` | Articles du Journal en Markdown |
| `components/` | Composants visuels (sections, interface) |
| `app/[locale]/` | Pages `/fr` et `/en`, Journal |
| `public/` | Images, logos, CV |

Le mode d'emploi complet se trouve dans [GUIDE.md](./GUIDE.md).

## Crédits

Basé à l'origine sur le template [personal-website-temp](https://github.com/songzhiyuan98/personal-website-temp) de Zhiyuan Song (licence MIT), puis entièrement redessiné.
