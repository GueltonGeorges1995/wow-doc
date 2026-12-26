# Écrire un guide

À lire avant de créer, d'importer ou de modifier un guide. L'objectif : que tous les guides se ressemblent.

## Démarrer

1. Copier `docs/modele-guide.mdx` dans `src/content/docs/metiers/` ou `src/content/docs/classes/`.
2. Ajouter sa carte dans `src/content/docs/index.mdx`. Pour le premier guide de `classes/`, ajouter aussi le groupe « Classes » au menu, dans `astro.config.mjs`.
3. Lancer `npm test`, `npm run check` et `npm run build`, regarder la page sur ordinateur et mobile, en clair et en sombre.
4. Montrer l'aperçu à l'utilisateur avant de pousser : un push sur `main` publie le site.

## Structure

Intro d'une ou deux phrases, élément interactif s'il y en a un, étapes dans l'ordre du jeu, puis `## Sources` en dernier. Un titre d'étape annonce la tranche et le lieu ou l'action : « 150 à 225 : les livres d'Arathi ».

## Blocs

| Besoin | Bloc |
| --- | --- |
| Paliers avec quantités | `<Etapes>` |
| Actions à cocher | `<Taches id="…">` autour d'une liste `- [ ]` |
| Information non confirmée | `<AVerifier>`, à l'endroit concerné |
| Comparaison, liste de courses | Tableau Markdown |

- Un guide peut avoir un élément à lui, comme le calculateur de Secourisme. Il devient un composant dans `src/components/` et reprend les variables `--wd-*` et `--sl-*` de `src/styles/site.css`.
- Aucun style dans le fichier du guide. Un changement d'apparence se fait dans `site.css` ou dans le bloc partagé, pour toucher tous les guides à la fois.
- Une tâche est reconnue par son texte : chaque texte est unique dans le guide, et le reformuler décoche la tâche chez les lecteurs.

## Texte

- Tutoiement, phrases courtes, comme à un ami. Rien de personnel, rien sur la méthode de recherche.
- Noms du jeu en français seulement, liens vers `https://www.wowhead.com/forever/fr/`. Si le nom français est introuvable, demander à l'utilisateur, ne jamais l'inventer. S'il ne le connaît pas non plus, garder le nom anglais avec son accord.
- À l'import d'un artefact, garder les faits, les chiffres et les sources. Seule la forme change.
- `verifieLe` est la date à laquelle les informations ont été vérifiées, pas celle de l'import.

## Contrôle automatique

`npm test` refuse un guide sans titre, description, date ou sources, avec du style ou des tâches en double, ou qui vouvoie. La publication lance ce test : en cas d'échec, l'ancienne version reste en ligne. Les règles sont dans `src/guides/regles.ts`.
