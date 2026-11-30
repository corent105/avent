# Calendrier de l'Avent de Sandrine 💛

Petit calendrier de l'Avent en ligne : une case par jour (1 → 24 décembre 2026),
chacune s'ouvre avec une animation de porte et révèle une surprise (mot doux,
photo, audio, vidéo…). Ambiance cosy, motif toile de Jouy rose/mauve, neige.

## Remplir les surprises

Tout se passe dans **un seul fichier** : [`data/days.ts`](data/days.ts).

Pour chaque jour, tous les champs sont **optionnels** — tu mets ce que tu veux :

```ts
{
  day: 4,
  title: "4 décembre",
  message: "Un petit mot pour toi…",   // texte (les retours à la ligne comptent)
  image: "/media/jour-04.jpg",          // une photo
  audio: "/media/jour-07.mp3",          // un son / vocal
  video: "/media/jour-12.mp4",          // une vidéo (fichier local OU lien YouTube)
  caption: "légende sous la photo/vidéo",
}
```

### Ajouter une photo, un audio, une vidéo

1. Dépose le fichier dans le dossier **`public/media/`**
   (crée-le s'il n'existe pas).
2. Dans `data/days.ts`, référence-le avec un chemin qui commence par `/media/…`
   (sans écrire `public`). Ex. le fichier `public/media/jour-04.jpg` → `image: "/media/jour-04.jpg"`.

Pour une vidéo YouTube, colle simplement le lien dans `video:` — il est intégré automatiquement.

## Tester avant le jour J

Les cases ne s'ouvrent qu'à partir de leur date. Pour **tout prévisualiser toi-même**
(sans attendre), ajoute `?preview=1` à la fin de l'URL :

```
https://…ton-lien…/?preview=1
```

⚠️ Ne donne pas ce lien `?preview=1` à Sandrine — sinon elle pourra tout ouvrir d'avance 😉

## Lancer en local

```bash
npm install
npm run dev     # http://localhost:3000
```

## Réglages

Période, année, prénom, titre et disposition des cases : [`lib/calendar-config.ts`](lib/calendar-config.ts).

## Déploiement

Hébergé sur **Vercel**. Chaque `git push` redéploie le site. Le lien est privé
(non indexé par les moteurs de recherche), il te suffit de l'envoyer à Sandrine.
