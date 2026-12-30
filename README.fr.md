# paper-ink-ui

[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | Français | [Deutsch](README.de.md) | [Português (Brasil)](README.pt-BR.md)

Cinq modèles de pages web, accompagnés d’un skill de design à confier à un assistant IA.

Ce projet rassemble les idées communes à Google Material 3, aux Human Interface Guidelines d’Apple, à Microsoft Fluent 2, à IBM Carbon et à Ant Design, reformulées avec nos propres mots. Le style s’appelle « Papier et encre » (纸墨) : un fond chaud couleur papier, des titres à empattements et des lignes fines, en thème clair et sombre.

> Pour le moment, les pages de démonstration et `SKILL.md` sont uniquement en chinois, et les tailles de texte sont réglées pour le chinois.

## Voir le résultat

Téléchargez le dépôt et double-cliquez sur `index.html`. Il n’y a rien à installer. Le projet fonctionne aussi sur GitHub Pages.

## Les cinq modèles

| Fichier | Ce que la personne vient faire | Influence principale |
|---|---|---|
| `templates/a-today.html` | Savoir quoi faire maintenant | Apple |
| `templates/b-split.html` | Choisir un élément parmi beaucoup d’autres et le lire en détail | Google |
| `templates/c-desk.html` | Travailler activement pendant un long moment | Microsoft |
| `templates/d-report.html` | Comprendre un ensemble de chiffres | IBM |
| `templates/e-ledger.html` | Rechercher, vérifier et modifier de nombreux enregistrements | Ant Design |

## Utilisation

- **Pour créer une page vous-même :** liez `paper.css`, copiez le contenu de `<main>` du modèle voulu et remplacez-le par vos données réelles. Pour changer l’apparence, modifiez uniquement les variables de `:root`.
- **Avec un assistant IA :** utilisez le dossier entier comme skill, ou demandez-lui de lire d’abord `SKILL.md`, puis dites « utilise le modèle A pour la page d’accueil ».

## Ce que les cinq référentiels ont en commun

1. Une seule action principale par zone.
2. Regrouper par l’espacement et limiter les cadres.
3. Utiliser les couleurs d’accent avec parcimonie et ne jamais compter sur la couleur seule.
4. Choisir toutes les tailles dans une même échelle.
5. Écrire des textes courts et précis et, en cas d’erreur, indiquer quoi faire.

Là où les référentiels divergent, ce projet retient ce qui convient à la lecture du chinois et aux longues sessions : texte d’interface à 15 px, textes longs à 17 px, espacements à partir de 4 px et zones cliquables de 44 px (48 px sur écran tactile).

## Sources et mentions

Pour consulter les textes d’origine, rendez-vous sur les sites officiels :

- [Material Design 3](https://m3.material.io)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)
- [Fluent 2](https://fluent2.microsoft.design)
- [Carbon Design System](https://www.carbondesignsystem.com)
- [Ant Design](https://ant.design/docs/spec/introduce)

Ce dépôt ne contient aucun texte d’origine, image, police, icône ou logo de ces cinq référentiels. Tous les noms et marques appartiennent à leurs propriétaires respectifs. Ce projet n’est ni affilié à ceux-ci ni approuvé par eux.

## Licence

[MIT](LICENSE)
