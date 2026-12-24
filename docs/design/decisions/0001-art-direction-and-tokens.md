# 0001 — Direction artistique et tokens de base

- **Statut** : accepté
- **Date** : 2026-12-24
- **Décideurs** : design-director, propriétaire du studio
- **Preuves** : `docs/design/research/boards/2026-12-24-studio-portfolio-direction.md`

## Contexte

Le site doit convaincre deux publics : des marques qui cherchent branding, packaging ou illustration, et des entreprises qui cherchent des applications complexes. Il doit avoir le niveau des portfolios primés sans en reprendre les défauts mesurés (preloaders, absence de reduced-motion, poids). Contraintes : WCAG 2.2 AA, Lighthouse ≥ 90, JS de la home < 170 Ko gzip, studio anonyme, FR/EN.

## Options étudiées

1. **Éditorial sombre, display grotesque + mono** (konrad.design, Onion, Wellspin). Lisible, rapide, crédible pour les deux publics. Exige une typographie et une grille impeccables.
2. **Expérience immersive WebGL** (Onion, red collar). Effet fort, mais 30 à 71 s de chargement mesurés et pas de reduced-motion. Rejetée pour le budget performance.
3. **Couleur pleine de marque** (Tuccio, fond moutarde). Mémorable, mais elle écrase les visuels des projets clients, alors que le packaging et l'illustration doivent primer.

## Décision : option 1

### Couleurs (tokens `@theme` dans `src/app/globals.css`)

| Token         | Valeur    | Usage                                   | Contraste                      |
| ------------- | --------- | --------------------------------------- | ------------------------------ |
| `ink`         | `#141413` | Fond par défaut, texte sur `paper`      | 15,32:1 avec `paper`           |
| `paper`       | `#ECEAE4` | Texte sur `ink`, sections claires       |                                |
| `muted`       | `#9A968D` | Texte secondaire sur `ink`              | 6,25:1                         |
| `muted-paper` | `#5C5A54` | Texte secondaire sur `paper`            | 5,73:1                         |
| `line`        | `#2A2926` | Filets de grille sur `ink`              | décoratif                      |
| `accent`      | `#FF3D7F` | CTA, focus, survol, sur `ink` seulement | 5,47:1 (et `ink` sur `accent`) |

- L'accent rose signal n'est **jamais** utilisé en texte sur `paper` (insuffisant sur fond clair).
- Chaque étude de cas porte son propre `accent` (frontmatter) pour sa couverture typographique : c'est le projet qui donne la couleur, pas le studio (motif 2).

### Typographie

- **Display et corps** : Bricolage Grotesque, variable, via `next/font`, auto-hébergée. Grotesque expressive, avec un axe d'optical size utile aux très grands corps (motif 1).
- **Labels et métadonnées** : Geist Mono, 12–13 px, en capitales, interlettrage +0,04 em (motifs 1 et 3).
- Échelle fluide :
  - display `clamp(3.25rem, min(11vw, 14svh), 12rem)` (borné par la hauteur pour que le titre du hero tienne dans l’écran), interligne 0,9, interlettrage −0,045 em
  - h2 `clamp(2rem, 5vw, 4.5rem)`
  - corps 1,0625 rem, label 0,75 rem
- Indices éditoriaux `(01)` et crochets `[DESIGN]` pour les sections et les disciplines (motif 3).

### Grille et mise en page

- 12 colonnes, marges et gouttières de 24 px (16 px sur mobile). Filets de grille discrets en fond de hero (motif 4, Tuccio).
- En-tête en colonnes d'information : marque · baseline · heure locale de Douala · CTA « Démarrer un projet ». Sur mobile : marque, CTA et menu (motifs 4 et 7).
- Hero : titre display aligné en bas à gauche, sur plusieurs lignes ; intro en colonne à droite.
- Offre en deux colonnes `[01] Design graphique` / `[02] Développement full stack`, avec des listes mono (motif 5).
- Index des projets typographique : une ligne par projet (titre géant, client, disciplines, année). Au survol ou au focus, un aperçu de couverture apparaît, ancré en bas à droite (sans suivi du curseur, pour limiter le coût JS), uniquement en desktop avec pointeur fin (motif 6).
- Couvertures sans visuel : panneau plein dans l'accent du projet, avec le titre en display. Aucune image factice.

### Mouvement

- Lenis pour le défilement doux, désactivé si `prefers-reduced-motion: reduce` ou pointeur grossier.
- Révélations au scroll : opacity + translateY 24 px, 0,9 s, `cubic-bezier(0.22, 1, 0.36, 1)`, décalage de 0,08 s. Le titre du hero se révèle par lignes masquées.
- Uniquement `transform` et `opacity`. **Ni preloader, ni porte d'entrée, ni son, ni WebGL** (anti-patterns mesurés).
- En reduced-motion : tout le contenu est visible tout de suite, sans transition de position.

## Conséquences

- Tokens : voir `docs/design/system.md`.
- Polices : 2 familles variables auto-hébergées, `display: swap`, sous-ensemble latin (et latin-ext pour les accents).
- JS client : `motion` (LazyMotion + domAnimation) et `lenis`, chargés seulement par les composants clients concernés.
- Accent validé par le studio le 2026-12-24 : **rose signal `#FF3D7F`**, choisi parmi 4 options pour se démarquer de la référence #10.
- **Risque de ressemblance** : la référence #10 (guiferreira.com) associe déjà Bricolage Grotesque, une encre et un papier très proches, et un accent orange (`#FF4F2B`). Notre différenciation passe par la grille en colonnes d'information, les labels mono et les accents propres à chaque projet. Si le studio veut s'en écarter davantage, changer l'accent est le levier le moins coûteux.
