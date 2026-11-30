"use client";

import { useEffect, useState } from "react";
import type { Day } from "@/data/days";

const sprig =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='40' viewBox='0 0 80 40'><g fill='none' stroke='%238d5a7e' stroke-width='1.2' stroke-linecap='round'><path d='M40 36 C 40 20 28 12 14 10'/><path d='M40 36 C 40 20 52 12 66 10'/><circle cx='14' cy='10' r='4' fill='%23c98bb3' stroke='none'/><circle cx='66' cy='10' r='4' fill='%23c98bb3' stroke='none'/><circle cx='40' cy='6' r='5' fill='%238d5a7e' stroke='none'/><path d='M30 24 l-10 -2 M50 24 l10 -2'/></g></svg>`
  );

function youTubeEmbed(url: string): string | null {
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/
  );
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

export default function DayModal({
  day,
  onClose,
}: {
  day: Day;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);

  // Lance l'animation d'ouverture juste après le montage.
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Fermeture avec la touche Échap.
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
        className={`scene ${open ? "open" : ""}`}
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

        {/* Les deux battants qui s'écartent */}
        <div className="leaf left" aria-hidden="true">
          <span className="leaf-num">{day.day}</span>
        </div>
        <div className="leaf right" aria-hidden="true" />
      </div>
    </div>
  );
}
