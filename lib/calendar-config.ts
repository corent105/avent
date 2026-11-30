// ──────────────────────────────────────────────────────────────────────────
//  Réglages généraux du calendrier
//  (tu peux changer ces valeurs sans toucher au reste du code)
// ──────────────────────────────────────────────────────────────────────────

/** Année du calendrier. */
export const YEAR = 2026;

/** Mois du calendrier (12 = décembre). */
export const MONTH = 12;

/** Nombre de cases (1 → 24 décembre). */
export const TOTAL_DAYS = 24;

/** Le prénom affiché dans l'en-tête. */
export const RECIPIENT = "Sandrine";

/** Le titre du calendrier. */
export const TITLE = "Calendrier de l'Avent";

/** Petit sous-titre sous le titre. */
export const SUBTITLE = "Une surprise chaque jour jusqu'à Noël";

// Disposition des cases sur la grille : un ordre « éparpillé » comme sur un
// vrai calendrier, plutôt que 1, 2, 3… à la suite. (Les 24 chiffres y sont
// tous, une seule fois.)
export const LAYOUT: number[] = [
  7, 19, 3, 22, 11, 16,
  1, 14, 24, 9, 5, 20,
  13, 2, 18, 8, 23, 6,
  17, 10, 21, 4, 15, 12,
];
