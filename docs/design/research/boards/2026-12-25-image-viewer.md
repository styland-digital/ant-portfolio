# Visionneuse d'images des études de cas · 2026-12-25

## Brief

Comment afficher en grand les planches d'un projet et passer de l'une à l'autre au clavier, « comme sur Dribbble » (demande du studio) ?

Outil : script Playwright (Chromium headless). Captures dans `docs/design/research/captures/2026-12-25/dribbble-viewer/` (ignorées par Git, régénérables).

## Références

| #   | Site     | URL                                                                                          | Source   | Ce qu'on en retient                                                                                                                                                                                                   |
| --- | -------- | -------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Dribbble | https://dribbble.com/shots/26883762-asklepios-v3-AI-Health-Wellness-App-Sleep-Schedule-Alarm | Dribbble | Clic sur une image du shot : visionneuse plein écran (PhotoSwipe, `role="dialog"`), fond sombre semi-opaque `rgba(30,30,30,.9)`, image ajustée à l'écran, commandes en haut à droite (Zoom, Close) et Previous / Next |

## Constats

- La visionneuse est un calque modal : la page reste visible, assombrie, derrière.
- Les commandes sont peu nombreuses et regroupées dans un coin : l'image occupe presque tout l'écran.
- Navigation par flèches du clavier et boutons Précédent / Suivant ; Échap ferme.
- Aucune protection visible contre l'enregistrement de l'image (clic droit disponible).
