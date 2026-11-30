"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import type { Day } from "@/data/days";

const sprig =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='40' viewBox='0 0 80 40'><g fill='none' stroke='%238d5a7e' stroke-width='1.2' stroke-linecap='round'><path d='M40 36 C 40 20 28 12 14 10'/><path d='M40 36 C 40 20 52 12 66 10'/><circle cx='14' cy='10' r='4' fill='%23c98bb3' stroke='none'/><circle cx='66' cy='10' r='4' fill='%23c98bb3' stroke='none'/><circle cx='40' cy='6' r='5' fill='%238d5a7e' stroke='none'/><path d='M30 24 l-10 -2 M50 24 l10 -2'/></g></svg>`
  );

// Les différentes façons d'ouvrir la porte — toutes sont des portes qui
// s'ouvrent, tirées au hasard à chaque ouverture.
const DOOR_STYLES = [
  "double", // deux battants
  "left", // porte simple à gauche
  "right", // porte simple à droite
  "updown", // deux volets haut/bas
  "flapup", // volet qui se soulève
  "spin", // la porte pivote
  "quad", // quatre volets
] as const;
type DoorStyle = (typeof DOOR_STYLES)[number];

// Ce qui « sort » de la porte (ou rien). Confettis et étincelles sont un peu
// plus fréquents que « rien ».
const BURSTS = ["none", "confetti", "sparkles", "confetti", "sparkles"] as const;
type Burst = (typeof BURSTS)[number];

const CONFETTI_COLORS = [
  "#e3b7d0",
  "#c98bb3",
  "#8d5a7e",
  "#e2bf74",
  "#f0d79b",
  "#fbf2f6",
];

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(arr: readonly T[]) =>
  arr[Math.floor(Math.random() * arr.length)];

function youTubeEmbed(url: string): string | null {
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/
  );
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

function Leaves({ style }: { style: DoorStyle }) {
  switch (style) {
    case "double":
      return (
        <>
          <div className="leaf l" aria-hidden="true" />
          <div className="leaf r" aria-hidden="true" />
        </>
      );
    case "updown":
      return (
        <>
          <div className="leaf t" aria-hidden="true" />
          <div className="leaf b" aria-hidden="true" />
        </>
      );
    case "quad":
      return (
        <>
          <div className="leaf tl" aria-hidden="true" />
          <div className="leaf tr" aria-hidden="true" />
          <div className="leaf bl" aria-hidden="true" />
          <div className="leaf br" aria-hidden="true" />
        </>
      );
    default:
      // left, right, flapup, spin : un seul battant pleine taille
      return <div className="leaf full" aria-hidden="true" />;
  }
}

export default function DayModal({
  day,
  onClose,
}: {
  day: Day;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);

  // Tirage de l'animation, figé pour toute la durée de l'ouverture.
  const anim = useMemo(() => {
    const door = pick(DOOR_STYLES);
    const burst = pick(BURSTS);
    const confetti =
      burst === "confetti"
        ? Array.from({ length: 28 }, () => ({
            tx: `${rand(-150, 150).toFixed(0)}px`,
            ty: `${rand(-180, 150).toFixed(0)}px`,
            rot: `${rand(-540, 540).toFixed(0)}deg`,
            color: pick(CONFETTI_COLORS),
          }))
        : [];
    const sparkles =
      burst === "sparkles"
        ? Array.from({ length: 22 }, () => ({
            left: `${rand(6, 94).toFixed(1)}%`,
            top: `${rand(6, 94).toFixed(1)}%`,
            d: `${rand(0, 0.5).toFixed(2)}s`,
          }))
        : [];
    return { door, burst, confetti, sparkles };
  }, []);

  // Lance l'ouverture juste après le montage.
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Fermeture avec Échap.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const yt = day.video ? youTubeEmbed(day.video) : null;

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className={`scene v-${anim.door} ${open ? "open" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="card">
          <img className="sprig" src={sprig} alt="" aria-hidden="true" />

          {day.title && <h2>{day.title}</h2>}

          {day.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="photo" src={day.image} alt={day.caption || ""} />
          )}

          {day.video &&
            (yt ? (
              <iframe
                src={yt}
                title={day.title || "vidéo"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={day.video} controls playsInline />
            ))}

          {day.caption && <p className="caption">{day.caption}</p>}

          {day.audio && <audio src={day.audio} controls preload="none" />}

          {day.message && <p className="message">{day.message}</p>}

          <button className="close" onClick={onClose}>
            Refermer la case
          </button>
        </div>

        {/* La/les porte(s) qui s'ouvrent, par-dessus la carte */}
        <Leaves style={anim.door} />
        <span className="cover-num" aria-hidden="true">
          {day.day}
        </span>

        {/* Bonus : ce qui sort de la porte */}
        {anim.burst === "confetti" && (
          <div className="confetti" aria-hidden="true">
            {anim.confetti.map((c, i) => (
              <span
                key={i}
                style={
                  {
                    background: c.color,
                    "--tx": c.tx,
                    "--ty": c.ty,
                    "--rot": c.rot,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        )}
        {anim.burst === "sparkles" && (
          <div className="sparkles" aria-hidden="true">
            {anim.sparkles.map((s, i) => (
              <span
                key={i}
                style={
                  { left: s.left, top: s.top, "--d": s.d } as CSSProperties
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
