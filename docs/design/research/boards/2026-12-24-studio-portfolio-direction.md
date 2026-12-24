# Direction d'un portfolio de studio design + dev · 2026-12-24

## Brief

Comment les portfolios de studios primés présentent-ils une offre **mixte design graphique + développement**, pour une vitrine de prospection (Styland Digital, bilingue FR/EN, studio anonyme) ?

Outil : `pnpm design:research` (Playwright Chromium, Edge pour Dribbble). Captures dans `docs/design/research/captures/2026-12-24/` (ignorées par Git, régénérables).

## Références

| #   | Site                   | URL                          | Source                  | Ce qu'on en retient                                                                                                              |
| --- | ---------------------- | ---------------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 1   | konrad.design          | https://konrad.design        | Awwwards — Portfolio    | Wordmark plein écran, en-tête Swiss en 4 colonnes, labels mono en capitales, `(01)` indices                                      |
| 2   | Onion Creative Studio  | https://onioncreative.studio | Awwwards — Portfolio    | Services groupés `[BRANDING] [DESIGN] [DEVELOPMENT]`, heure locale dans le hero, projets plein cadre avec méta aux coins         |
| 3   | Tuccio Studio          | https://tucciostudio.com     | Awwwards — Portfolio    | Grille visible (filets verticaux), disciplines en légende de colonnes, CTA « Book a call » permanent                             |
| 4   | Wellspin Design Studio | https://wellspin.design      | Awwwards — Portfolio    | Studio orienté produit, labels IBM Plex Mono, fond quasi noir                                                                    |
| 5   | Gavril&Co              | https://gavrilenko.fr        | Awwwards — Portfolio    | Studio multidisciplinaire bilingue EN/FR : index de projets purement typographique, expertises en liste                          |
| 6   | Shah Studios           | https://shahstudios.xyz      | Awwwards — Portfolio    | Index/Info minimal, mais bloqué derrière un preloader                                                                            |
| 7   | red collar             | https://redcollar.co         | CSSDA (agence créditée) | Agence produit : liste de projets avec titre géant + services, section « awards »                                                |
| 8   | Four Stripes           | https://fourstripes.com.au   | Awwwards — Portfolio    | Agence : manifeste en grand corps léger, puis vidéo plein cadre avec bouton Pause accessible                                     |
| 9   | Programatório          | https://programatorio.com    | Awwwards — Portfolio    | Studio design + dev bilingue (PT/BR), accent vert acide unique, Lenis + GSAP + WebGL, mais reduced-motion respecté               |
| 10  | Gui Ferreira           | https://guiferreira.com      | Awwwards — Portfolio    | Stratège produit : **Bricolage Grotesque**, encre `rgb(22,20,27)`, papier `rgb(242,237,228)`, accent `rgb(255,79,43)`, CTA plein |
| 11  | Novation               | https://novation.be          | Awwwards — Portfolio    | Agence web : offre découpée par type (Websites / E-commerce / Online platforms), bleu de marque unique                           |

Dribbble : la liste des shots a bien été capturée (`list-dribbble-studio-portfolio.json`), mais l'analyse page par page échoue. Le challenge anti-bot redirige la page pendant l'analyse, en headless comme avec Edge. Le studio peut consulter les shots listés manuellement.

Les listes sources (30 entrées Awwwards, 18 CSSDA, 24 Dribbble) sont dans `captures/2026-12-24/list-*.json`.

## Motifs (chacun appuyé par au moins 3 références)

1. **Duo display grotesque géante + mono technique.** Le H1 fait 100 à 200 px avec un interlettrage négatif d'environ −3 % : konrad (Clash Grotesk 200 px, −6 px), Tuccio (Apfelgrotezk 105 px, −3 px), Wellspin (Saans 120 px, −3,6 px). Le corps et les labels sont en mono 12–13 px : konrad (DM Mono), Onion (Onion Test Mono), Wellspin (IBM Plex Mono). → #1 #2 #3 #4
2. **Palette quasi monochrome, chaude, avec un seul accent.** Noir chaud (`#1b1a18`, `#232c29`, `#0d0c0c`) et blanc cassé (`#edece7`, `#dcd9ce`). L'accent unique est réservé au CTA : jaune konrad, moutarde Tuccio. → #1 #2 #3 #7
3. **Labels entre parenthèses ou crochets comme système de navigation éditoriale** : `(01) DESIGN + BUILD`, `[ABOUT]`, `[BRANDING]`, `PROJ 001 / INDUSTRY / YEAR`. → #1 #2 #3
4. **En-tête en colonnes d'information** (identité · baseline · offre/prix · CTA) plutôt qu'une simple barre de navigation. → #1 #2 #5
5. **Offre structurée par disciplines**, en listes mono groupées par métier. C'est le motif le plus utile pour notre double offre design + dev. → #2 #3 #5 #7
6. **Index de projets typographique** (titre très grand ou liste), avec les métadonnées client / discipline / année en mono. → #2 #5 #7
7. **CTA de prise de contact toujours visible** (« Start a project », « Book a call », « Get in touch »). → #1 #2 #3
8. **Pile mouvement** : Lenis sur 3 sites sur 6, GSAP/ScrollTrigger sur 2, WebGL sur 4. L'effet est porté par le scroll, pas par des intros.

## Anti-patterns

- **Preloader bloquant** (#6 affiche « 11 % » sur la capture du hero) et **porte d'entrée « Enter with sound »** (#4). Ils retardent le LCP et cachent le contenu.
- **Pas de `prefers-reduced-motion`** sur Onion (#2) et red collar (#7), malgré GSAP, Lenis et WebGL.
- **Temps de chargement** : Onion 30 s, red collar 71 s sur notre connexion (WebGL + vidéos). Konrad (3,3 s) et Wellspin (6,6 s) restent raisonnables.
- **Bandeau cookies par-dessus le hero** (#2). À éviter : pas de traceurs, donc pas de bandeau.
- **Paragraphe en capitales justifiées** (#3) : illisible au-delà de quelques lignes.

## Faits mesurés

- Corps de texte : 12–18 px. Labels mono : 12–13 px en capitales, interlettrage positif.
- 4 sites sur 6 détectent `prefers-reduced-motion` dans leur CSS.
- Navigation courte : 3 à 5 entrées (Work / Studio / Contact, plus Playground ou FAQ).

## Questions pour le design-director

- Accent unique du studio : quelle couleur, et faut-il laisser les projets porter leur propre accent ?
- Fond sombre par défaut avec des sections claires alternées (comme Onion), ou clair par défaut ?
- Quelle place pour le mouvement, dans le budget de 170 Ko de JS ?

## Limites de cette passe

- CSS Design Awards : les fiches `/sites/…` renvoient toutes vers redcollar.co (probablement un lien sponsor). Seule la liste des lauréats est exploitable (`list-cssda-portfolio.json`).
- Dribbble : le challenge anti-bot empêche l'analyse des shots.
