// ════════════════════════════════════════════════════════════════════════════
//
//   LE CONTENU DES CASES  —  c'est ICI que tu remplis chaque jour 💛
//
//   Pour chaque jour, tous les champs sont OPTIONNELS. Tu mets ce que tu veux :
//   juste un petit mot, ou une photo, ou un audio, ou tout à la fois. Ce qui
//   est renseigné s'affiche, le reste est ignoré.
//
//     title   : un petit titre affiché en haut de la surprise
//     message : un mot doux (les retours à la ligne sont respectés)
//     image   : une photo. Mets le fichier dans  public/media/  puis écris
//               par ex.  image: "/media/jour-04.jpg"
//     audio   : un son/vocal. Pareil :  audio: "/media/jour-07.mp3"
//     video   : une vidéo (fichier local  "/media/jour-12.mp4"  ou lien YouTube)
//     poster  : une image de couverture (miniature) pour la vidéo, avec un
//               bouton play. Ex.  poster: "/media/jour-12-thumb.jpg"
//     puzzle  : une image à reconstituer en petit jeu de puzzle. Une fois le
//               puzzle terminé, la photo du champ « image » se dévoile.
//               Ex.  puzzle: "/media/jour-04.jpg"
//     caption : une légende affichée sous la photo / la vidéo
//
//   Tu peux remplir les jours au fur et à mesure : tant qu'un jour n'est pas
//   « arrivé », Sandrine ne peut pas l'ouvrir de toute façon.
//
// ════════════════════════════════════════════════════════════════════════════

export type Day = {
  day: number;
  title?: string;
  message?: string;
  image?: string;
  audio?: string;
  video?: string;
  poster?: string;
  puzzle?: string;
  puzzleIntro?: string;
  caption?: string;
  // ── Message « à révélation » (jour 5) ──
  // Les 3 champs ci-dessous sont ENCODÉS (XOR + base64) pour qu'on ne puisse
  // PAS lire le message / l'indice en inspectant le code. Ils sont décodés à
  // l'exécution par le composant RevealMessage.
  reveal?: string; // le message qui se dévoile au fil de la journée
  revealHint?: string; // chemin de la photo-indice, dévoilée à l'heure dite
  revealHintCaption?: string; // légende sous la photo-indice
  revealFromHour?: number; // heure de début de la révélation (défaut 6)
  revealAtHour?: number; // heure de révélation complète + indice (défaut 14)
};

export const DAYS: Day[] = [
  {
    day: 1,
    title: "1er décembre",
    image: "/media/jour-01.jpg",
    message:
      "Mon amour,\n\nPendant tout le mois de décembre, tu auras une petite surprise par jour, rien que pour toi. Reviens chaque matin ouvrir ta case 💛\n\nJoyeux premier jour de l'Avent, Sandrine.",
  },

  // ────────────────────────────────────────────────────────────────────────
  // Les jours suivants sont des brouillons : remplace-les quand tu as l'idée.
  // (Sandrine ne les verra qu'à partir de leur date.)
  // ────────────────────────────────────────────────────────────────────────
  {
    day: 2,
    title: "2 décembre",
    image: "/media/jour-02.jpg",
    message:
      "Regarde comme tu es radieuse, mon amour.\n\nTon sourire illumine tout, et j'ai la chance de l'avoir à mes côtés chaque jour. Ne doute pas de toi car tu as une force incroyable en toi 💛",
  },
  {
    day: 3,
    title: "3 décembre",
    video: "/media/jour-03.mp4",
    poster: "/media/jour-03-thumb.jpg",
  },
  {
    day: 4,
    title: "4 décembre",
    puzzle: "/media/jour-04.jpg",
    image: "/media/jour-04-reveal.jpg",
    puzzleIntro:
      "Celui-ci, promis, tu le finis avant Noël 😏\n— pas comme nos 3000 pièces commencées il y a presque un an…",
    message:
      "Avoue que tu m'as un peu laissé faire tout seul… et c'est très bien comme ça 😏\n\nC'est tout nous, ça : plein de pièces différentes, beaucoup de douceur, et au bout, un tableau magnifique 💛",
  },
  {
    day: 5,
    title: "5 décembre",
    // Message + indice encodés (illisibles dans le code source). Déroulé :
    // révélation lettre par lettre de 6h à 14h, puis bouton « Voir l'indice »
    // qui dévoile la photo (le marchepied → « prendre de la hauteur »).
    reveal: "JwhSGExBEFICGEJcHEQDG0hBAkZOBF9QAAoXHQ0FExMCFQ1dDxEGC1gT",
    revealHint: "QQkXCkQAWVkBAV8YXlFfB0MFH1ALWl1bCQ==",
    revealHintCaption:
      "OwpSHkgVH0dOF0JAHkQWCw0RGUYNEQ1FAREATlsOH0FOGEhGTgcaAV4EBRMKlq2sCwpSBkwUAhOe67W8",
    revealFromHour: 6,
    revealAtHour: 14,
  },
  { day: 6, title: "6 décembre", message: "Surprise à venir… 💛" },
  { day: 7, title: "7 décembre", message: "Surprise à venir… 💛" },
  { day: 8, title: "8 décembre", message: "Surprise à venir… 💛" },
  { day: 9, title: "9 décembre", message: "Surprise à venir… 💛" },
  { day: 10, title: "10 décembre", message: "Surprise à venir… 💛" },
  { day: 11, title: "11 décembre", message: "Surprise à venir… 💛" },
  { day: 12, title: "12 décembre", message: "Surprise à venir… 💛" },
  { day: 13, title: "13 décembre", message: "Surprise à venir… 💛" },
  { day: 14, title: "14 décembre", message: "Surprise à venir… 💛" },
  { day: 15, title: "15 décembre", message: "Surprise à venir… 💛" },
  { day: 16, title: "16 décembre", message: "Surprise à venir… 💛" },
  { day: 17, title: "17 décembre", message: "Surprise à venir… 💛" },
  { day: 18, title: "18 décembre", message: "Surprise à venir… 💛" },
  { day: 19, title: "19 décembre", message: "Surprise à venir… 💛" },
  { day: 20, title: "20 décembre", message: "Surprise à venir… 💛" },
  { day: 21, title: "21 décembre", message: "Surprise à venir… 💛" },
  { day: 22, title: "22 décembre", message: "Surprise à venir… 💛" },
  { day: 23, title: "23 décembre", message: "Surprise à venir… 💛" },
  {
    day: 24,
    title: "24 décembre — Joyeux Noël",
    message:
      "On y est, mon amour. Joyeux Noël Sandrine 💛\n\nMerci d'avoir ouvert une petite porte chaque jour avec moi.",
  },
];

export function getDay(day: number): Day | undefined {
  return DAYS.find((d) => d.day === day);
}
