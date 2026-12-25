# 0002 — Visionneuse d'images et protection des visuels

- **Status**: accepted
- **Date**: 2026-12-25
- **Deciders**: design-director, studio
- **Evidence**: `docs/design/research/boards/2026-12-25-image-viewer.md`

## Context

Les études de cas design reposent sur des planches 2400 × 1350 affichées dans la colonne de texte. Les prospects doivent pouvoir les voir en grand et les parcourir au clavier. Le studio souhaite aussi décourager la copie de ses visuels. Contraintes : WCAG 2.2 AA, `prefers-reduced-motion`, pas de dépendance lourde (budget JS), Server Components par défaut.

## Options considered

1. **Bibliothèque de lightbox (PhotoSwipe, comme Dribbble)** — référence : Dribbble. Zoom et gestes riches, mais ~20 Ko de JS en plus et un style à surcharger.
2. **`<dialog>` natif + délégation de clic** — piège du focus, Échap et calque supérieur fournis par le navigateur ; quelques Ko seulement, Figure reste un Server Component.

## Decision

Option 2.

- Chaque `<Figure>` devient un bouton (`aria-haspopup="dialog"`, nom accessible = texte alternatif, curseur `zoom-in`).
- La visionneuse plein écran : fond `ink` à 95 %, compteur « 3 / 11 » annoncé (`aria-live`), boutons Précédente / Suivante / Fermer en haut, légende en bas en `label`.
- Clavier : ← → (en boucle), Début / Fin, Échap ; balayage horizontal ≥ 50 px sur mobile ; clic hors de l'image ferme. Le focus revient sur l'image d'origine.
- Mouvement : fondu de 200 ms `--ease-out-expo`, seulement avec `motion-safe`.
- **Protection** (`IMAGE_PROTECTION`, activée par défaut, `off` pour la couper) : clic droit et glisser bloqués sur les images, calque transparent au-dessus de l'image agrandie, Ctrl/Cmd + S et P neutralisés, images masquées à l'impression, flou des images quand la fenêtre perd le focus et brièvement après Impr. écran.

## Consequences

- Tokens changed: aucun (animation `viewer-in` dans `globals.css`).
- Components affected: `Figure`, page d'étude de cas, nouveaux `src/components/viewer/*`.
- A11y / reduced-motion fallback: dialogue natif nommé, commandes ≥ 44 px, sans animation en mouvement réduit.
- Performance cost: un îlot client sur les pages d'étude de cas uniquement ; aucune dépendance ajoutée.
- Limite assumée : un site web ne peut pas empêcher une capture d'écran (notamment sur mobile ou macOS) ni le téléchargement des fichiers publics. La protection décourage la copie occasionnelle, elle ne la rend pas impossible.
