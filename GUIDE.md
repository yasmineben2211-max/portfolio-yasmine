# Guide — faire vivre ton portfolio

Ce guide explique comment mettre à jour ton site **sans jamais toucher au design**.
Tout ce qui change se trouve dans deux dossiers :

```
content/            ← tes textes et données (FR + EN)
  profile.ts        identité, accroche, disponibilité, liens, CV
  about.ts          À propos : paragraphes, personnalité, centres d'intérêt techniques
  journey.ts        Parcours : formations et expériences
  skills.ts         Compétences
  projects.ts       Projets terminés (+ photos de l'atelier PCB)
  research.ts       Recherche : intérêts, travaux, pistes futures
  now.ts            My Engineering Journey : projets en cours/prévus, objectifs, formations, certifications
  personal.ts       Au-delà : engagement, centres d'intérêt, langues
  journal/          Articles du Journal (un fichier .md par article)
public/             ← images, logos, CV
```

> **Règle d'or :** chaque texte s'écrit en deux langues : `{ fr: "…", en: "…" }`.
> Une liste vide `[]` n'est pas affichée : rien de fictif n'apparaît sur le site.

Après chaque modification :

```bash
npm run dev      # voir le site sur http://localhost:3000
npm run check    # vérifier qu'il ne manque ni image ni traduction
```

---

## 1. Changer le statut d'un projet de l'Engineering Journey

Dans `content/now.ts`, trouve le projet et change `status` :

```ts
status: "planned",        // Prévu
status: "in-progress",    // En cours
status: "completed",      // Terminé
```

Tu peux aussi ajouter une barre de progression (facultatif) :

```ts
progress: 40,             // de 0 à 100
```

## 2. Ajouter les étapes d'un projet

```ts
milestones: [
  { label: { fr: "Installer ROS 2 Humble", en: "Install ROS 2 Humble" }, done: true },
  { label: { fr: "Modéliser le robot (URDF)", en: "Model the robot (URDF)" }, done: false },
],
```

Passe `done: false` à `done: true` quand l'étape est terminée : elle sera cochée sur le site.

## 3. Documenter une difficulté et sa solution (carnet de bord)

```ts
log: [
  {
    date: "2027-02-10",
    problem: { fr: "Le robot dérivait dans Gazebo.", en: "The robot drifted in Gazebo." },
    solution: { fr: "J'ai corrigé les frottements des roues dans l'URDF.", en: "I fixed the wheel friction in the URDF." },
  },
],
```

Les entrées sont triées automatiquement, de la plus récente à la plus ancienne.

## 4. Quand un projet est terminé

1. Mets `status: "completed"` dans `content/now.ts`.
2. Copie un bloc de `content/projects.ts`, change l'`id` et remplis les champs (titre, période, résumé, points clés, technologies, lien GitHub, image).
3. Ajoute l'image dans `public/project/`.
4. Quand tu veux, retire le projet de `content/now.ts`.

**Résultats :** dans le champ `results`, n'écris que des chiffres réels et vérifiables.

## 5. Ajouter une formation en ligne

Dans `content/now.ts` :

```ts
export const courses: Course[] = [
  { title: "ROS 2 for Beginners", provider: "Udemy", status: "in-progress", url: "https://…", skills: ["ROS 2"] },
]
```

## 6. Ajouter une certification obtenue

```ts
export const certifications: Certification[] = [
  { title: "Deep Learning Specialization", issuer: "Coursera · DeepLearning.AI", date: "2027-03-01", url: "https://lien-de-verification" },
  // …
]
```

Le lien `url` ajoute un bouton « Vérifier » : un recruteur peut s'assurer que la certification est authentique.

## 7. Publier un article dans le Journal

1. Dans `content/journal/`, copie `_modele.md`.
2. Renomme la copie, par exemple `ros2-premiers-pas.md`. Ce nom devient l'adresse : `/fr/journal/ros2-premiers-pas`.
3. Remplis l'en-tête :

```md
---
title: "Mes premiers pas avec ROS 2"
date: 2027-01-15
lang: fr                    # fr ou en
summary: "Installer ROS 2 et faire bouger une tortue."
tags: [robotics, learning]  # robotics · ai · embedded · learning · project
project: amr-ros2           # facultatif : relie l'article à un projet de now.ts
---
```

4. Écris ton texte en dessous, en Markdown (`## Titre`, `**gras**`, listes, blocs de code…).

Les 3 derniers articles apparaissent automatiquement sur la page d'accueil.
Pour garder un article en brouillon, ajoute `draft: true` dans l'en-tête.

## 8. Changer la disponibilité, l'accroche ou les liens

Tout est dans `content/profile.ts`. Pour masquer le badge de disponibilité, remplace son contenu par `{ fr: "", en: "" }`.

## 9. Changer les couleurs

Les couleurs sont définies en haut de `app/globals.css` (mode clair `:root`, mode sombre `.dark`).

---

## Avant de publier

- [ ] Mettre en ligne un **CV sans téléphone ni date de naissance**, puis changer `cv` dans `content/profile.ts`.
- [ ] Mettre la vraie adresse du site dans `siteUrl` (`content/profile.ts`).
- [ ] Lancer `npm run check` et traiter les lignes « À vérifier ».
- [ ] Lancer `npm run build` : il doit se terminer sans erreur.

## Déployer sur Vercel

1. Pousse le projet sur GitHub.
2. Sur vercel.com, clique sur « Add New → Project » et choisis le dépôt. Les réglages par défaut conviennent.
3. Chaque `git push` met le site à jour automatiquement.
