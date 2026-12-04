"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import type { Day } from "@/data/days";
import Puzzle from "./Puzzle";
import RevealMessage from "./RevealMessage";

const sprig =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='40' viewBox='0 0 80 40'><g fill='none' stroke='%238d5a7e' stroke-width='1.2' stroke-linecap='round'><path d='M40 36 C 40 20 28 12 14 10'/><path d='M40 36 C 40 20 52 12 66 10'/><circle cx='14' cy='10' r='4' fill='%23c98bb3' stroke='none'/><circle cx='66' cy='10' r='4' fill='%23c98bb3' stroke='none'/><circle cx='40' cy='6' r='5' fill='%238d5a7e' stroke='none'/><path d='M30 24 l-10 -2 M50 24 l10 -2'/></g></svg>`
  );

// Ce qui jaillit de la porte, tiré au hasard à chaque ouverture.
const EFFECTS = ["confetti", "emojis", "hearts", "stars", "bounce"] as const;
type Effect = (typeof EFFECTS)[number];

const CONFETTI_COLORS = [
  "#e3b7d0",
  "#c98bb3",
  "#8d5a7e",
  "#e2bf74",
  "#f0d79b",
  "#fbf2f6",
];
const FEST_EMOJI = ["💛", "🎁", "🎄", "⭐", "✨", "🥰", "😍", "🌟", "💫", "🎉"];
const HEART_EMOJI = ["💛", "❤️", "💕", "💖", "🤍", "💗"];
const BOUNCE_EMOJI = ["💛", "🎁", "⭐", "🥰", "🎄", "😘", "🌟"];

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(arr: readonly T[]) =>
  arr[Math.floor(Math.random() * arr.length)];

function youTubeEmbed(url: string): string | null {
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/
  );
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

type Particle = CSSProperties & { _emoji?: string };

function makeParticles(effect: Effect): Particle[] {
  switch (effect) {
    case "confetti":
      return Array.from({ length: 30 }, () => ({
        background: pick(CONFETTI_COLORS),
        "--tx": `${rand(-150, 150).toFixed(0)}px`,
        "--ty": `${rand(-180, 150).toFixed(0)}px`,
        "--rot": `${rand(-540, 540).toFixed(0)}deg`,
      })) as Particle[];
    case "emojis":
      return Array.from({ length: 20 }, () => ({
        _emoji: pick(FEST_EMOJI),
        "--size": `${rand(22, 40).toFixed(0)}px`,
        "--tx": `${rand(-160, 160).toFixed(0)}px`,
        "--ty": `${rand(-190, 150).toFixed(0)}px`,
        "--rot": `${rand(-360, 360).toFixed(0)}deg`,
      })) as Particle[];
    case "hearts":
      return Array.from({ length: 16 }, () => ({
        _emoji: pick(HEART_EMOJI),
        left: `${rand(8, 92).toFixed(1)}%`,
        "--size": `${rand(20, 34).toFixed(0)}px`,
        "--drift": `${rand(-45, 45).toFixed(0)}px`,
        "--dur": `${rand(2, 3.2).toFixed(2)}s`,
        "--d": `${rand(0, 0.9).toFixed(2)}s`,
      })) as Particle[];
    case "stars":
      return Array.from({ length: 9 }, () => ({
        top: `${rand(4, 72).toFixed(1)}%`,
        "--tx": `${rand(380, 560).toFixed(0)}px`,
        "--ty": `${rand(150, 280).toFixed(0)}px`,
        "--dur": `${rand(0.9, 1.5).toFixed(2)}s`,
        "--d": `${rand(0, 1).toFixed(2)}s`,
      })) as Particle[];
    case "bounce":
      return Array.from({ length: 6 }, () => ({
        _emoji: pick(BOUNCE_EMOJI),
        left: `${rand(12, 88).toFixed(1)}%`,
        "--size": `${rand(26, 44).toFixed(0)}px`,
        "--drop": `${rand(130, 240).toFixed(0)}px`,
        "--d": `${rand(0, 0.5).toFixed(2)}s`,
      })) as Particle[];
  }
}

export default function DayModal({
  day,
  onClose,
  preview = false,
}: {
  day: Day;
  onClose: () => void;
  preview?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);

  // Effet tiré au hasard, figé pour toute la durée de l'ouverture.
  const fx = useMemo(() => {
    const effect = pick(EFFECTS);
    return { effect, particles: makeParticles(effect) };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 80);
    return () => clearTimeout(t);
  }, []);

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

          {day.puzzle && (
            <Puzzle
              puzzleSrc={day.puzzle}
              revealSrc={day.image}
              intro={day.puzzleIntro}
              caption={day.caption}
              message={day.message}
              storageKey={`avent-puzzle-${day.day}`}
            />
          )}

          {day.reveal && (
            <RevealMessage
              day={day.day}
              reveal={day.reveal}
              hint={day.revealHint}
              caption={day.revealHintCaption}
              fromHour={day.revealFromHour}
              atHour={day.revealAtHour}
              preview={preview}
            />
          )}

          {!day.puzzle && !day.reveal && day.image && (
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
            ) : day.poster && !videoStarted ? (
              <button
                type="button"
                className="video-thumb"
                style={{ backgroundImage: `url(${day.poster})` }}
                onClick={() => setVideoStarted(true)}
                aria-label="Lire la vidéo"
              >
                <span className="play-badge" aria-hidden="true" />
              </button>
            ) : (
              <video
                src={day.video}
                poster={day.poster}
                controls
                autoPlay={videoStarted}
                playsInline
              />
            ))}

          {!day.puzzle && !day.reveal && day.caption && (
            <p className="caption">{day.caption}</p>
          )}

          {day.audio && <audio src={day.audio} controls preload="none" />}

          {!day.puzzle && !day.reveal && day.message && (
            <p className="message">{day.message}</p>
          )}

          <button className="close" onClick={onClose}>
            Refermer la case
          </button>
        </div>

        {/* La porte : deux battants qui s'écartent */}
        <div className="leaf l" aria-hidden="true" />
        <div className="leaf r" aria-hidden="true" />
        <span className="cover-num" aria-hidden="true">
          {day.day}
        </span>

        {/* Ce qui sort de la porte (confettis, émojis, cœurs, étoiles filantes, rebonds) */}
        <div className={`fx ${fx.effect}`} aria-hidden="true">
          {fx.particles.map((p, i) => {
            const { _emoji, ...style } = p;
            return (
              <span key={i} style={style}>
                {_emoji}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
