"use client";

import { useEffect, useState } from "react";

// ────────────────────────────────────────────────────────────────────────────
//  Un petit puzzle : l'image est découpée en pièces, mélangées. On touche deux
//  pièces pour les échanger. Quand tout est à sa place, la photo « suivante »
//  se dévoile en fondu. Toujours résoluble (simple échange, pas de taquin).
// ────────────────────────────────────────────────────────────────────────────

const COLS = 3;
const ROWS = 3;
const COUNT = COLS * ROWS;

// Mélange de Fisher-Yates qui garantit un ordre différent de la solution
// (et pas trop proche : au moins la moitié des pièces déplacées).
function shuffled(): number[] {
  const base = Array.from({ length: COUNT }, (_, i) => i);
  for (let attempt = 0; attempt < 50; attempt++) {
    const arr = [...base];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const displaced = arr.filter((piece, slot) => piece !== slot).length;
    if (displaced >= COUNT - 2) return arr;
  }
  return base.reverse();
}

function tilePosition(piece: number) {
  const col = piece % COLS;
  const row = Math.floor(piece / COLS);
  return {
    backgroundPosition: `${(col / (COLS - 1)) * 100}% ${
      (row / (ROWS - 1)) * 100
    }%`,
  };
}

export default function Puzzle({
  puzzleSrc,
  revealSrc,
  intro,
  caption,
  message,
  storageKey,
}: {
  puzzleSrc: string;
  revealSrc?: string;
  intro?: string;
  caption?: string;
  message?: string;
  storageKey?: string;
}) {
  const [order, setOrder] = useState<number[]>(() =>
    Array.from({ length: COUNT }, (_, i) => i)
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [showModel, setShowModel] = useState(false);

  // Au montage : si déjà résolu une fois, on affiche directement la photo ;
  // sinon on mélange.
  useEffect(() => {
    const done = storageKey
      ? typeof window !== "undefined" &&
        window.localStorage.getItem(storageKey) === "1"
      : false;
    if (done) {
      setOrder(Array.from({ length: COUNT }, (_, i) => i));
      setSolved(true);
      setRevealed(true);
    } else {
      setOrder(shuffled());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Quand c'est résolu : on fige, puis on dévoile la photo en fondu.
  useEffect(() => {
    if (!solved || revealed) return;
    if (storageKey) {
      try {
        window.localStorage.setItem(storageKey, "1");
      } catch {}
    }
    const t = setTimeout(() => setRevealed(true), revealSrc ? 950 : 600);
    return () => clearTimeout(t);
  }, [solved, revealed, revealSrc, storageKey]);

  function tap(slot: number) {
    if (solved) return;
    if (selected === null) {
      setSelected(slot);
      return;
    }
    if (selected === slot) {
      setSelected(null);
      return;
    }
    setOrder((prev) => {
      const next = [...prev];
      [next[slot], next[selected]] = [next[selected], next[slot]];
      if (next.every((piece, i) => piece === i)) setSolved(true);
      return next;
    });
    setSelected(null);
  }

  function replay() {
    if (storageKey) {
      try {
        window.localStorage.removeItem(storageKey);
      } catch {}
    }
    setRevealed(false);
    setSolved(false);
    setSelected(null);
    setShowModel(false);
    setOrder(shuffled());
  }

  return (
    <div className="puzzle">
      {intro && !revealed && <p className="puzzle-intro">{intro}</p>}

      <div className="puzzle-stage">
        <div
          className={`puzzle-board ${solved ? "solved" : ""} ${
            revealed ? "gone" : ""
          }`}
          style={{ backgroundImage: `url(${puzzleSrc})` }}
        >
          {order.map((piece, slot) => (
            <button
              key={slot}
              type="button"
              className={`piece ${selected === slot ? "sel" : ""}`}
              style={{
                backgroundImage: `url(${puzzleSrc})`,
                ...tilePosition(piece),
              }}
              onClick={() => tap(slot)}
              aria-label={`Pièce ${slot + 1}`}
              disabled={solved}
            />
          ))}

          {/* Aperçu du modèle (image complète par-dessus) quand on le demande */}
          {showModel && !solved && (
            <div
              className="puzzle-model"
              style={{ backgroundImage: `url(${puzzleSrc})` }}
              aria-hidden="true"
            />
          )}
        </div>

        {/* La photo qui se dévoile une fois le puzzle terminé */}
        {revealSrc && (
          <img
            className={`puzzle-reveal ${revealed ? "in" : ""}`}
            src={revealSrc}
            alt={caption || ""}
          />
        )}
      </div>

      {!solved && (
        <div className="puzzle-tools">
          <p className="puzzle-hint">
            Touche deux pièces pour les échanger et reconstituer l'image 🧩
          </p>
          <button
            type="button"
            className="puzzle-model-btn"
            onClick={() => setShowModel((v) => !v)}
          >
            {showModel ? "Cacher le modèle" : "Voir le modèle 👁"}
          </button>
        </div>
      )}

      {revealed && (
        <div className="puzzle-done">
          <p className="puzzle-bravo">Bravo, mon amour 💛</p>
          {caption && <p className="caption">{caption}</p>}
          {message && <p className="message">{message}</p>}
          <button type="button" className="puzzle-replay" onClick={replay}>
            Rejouer le puzzle
          </button>
        </div>
      )}
    </div>
  );
}
