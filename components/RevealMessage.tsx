"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { YEAR, MONTH } from "@/lib/calendar-config";

// ────────────────────────────────────────────────────────────────────────────
//  Un message qui se dévoile tout seul au fil de la journée.
//
//  Les textes (le message, le chemin de la photo-indice, la légende) sont
//  stockés ENCODÉS dans data/days.ts : impossible de les lire en inspectant le
//  code source ou le DOM. Les lettres pas encore révélées ne sont JAMAIS
//  rendues : à leur place, un simple bloc « ▓ ». On ne décode la vraie lettre
//  que lorsque l'horloge l'a « débloquée ».
//
//  Déroulé : rien avant `fromHour` (6h), puis révélation progressive
//  lettre par lettre jusqu'à `atHour` (14h). À 14h, message entier + un bouton
//  qui dévoile la photo-indice.
// ────────────────────────────────────────────────────────────────────────────

const KEY = "ndrn-av3nt-5";

// Décode une chaîne encodée (XOR + base64), à l'exécution uniquement.
function dec(b64: string): string {
  if (typeof atob === "undefined") return "";
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    out[i] = bin.charCodeAt(i) ^ KEY.charCodeAt(i % KEY.length);
  }
  return new TextDecoder().decode(out);
}

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

function formatLeft(ms: number): string {
  if (ms <= 0) return "";
  const totalMin = Math.floor(ms / 60000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const s = Math.floor((ms % 60000) / 1000);
  if (h > 0) return `${h} h ${String(m).padStart(2, "0")}`;
  if (totalMin > 0) return `${m} min`;
  return `${s} s`;
}

export default function RevealMessage({
  day,
  reveal,
  hint,
  caption,
  fromHour = 6,
  atHour = 14,
  preview = false,
}: {
  day: number;
  reveal: string;
  hint?: string;
  caption?: string;
  fromHour?: number;
  atHour?: number;
  preview?: boolean;
}) {
  const text = useMemo(() => dec(reveal), [reveal]);
  const hintSrc = useMemo(() => (hint ? dec(hint) : ""), [hint]);
  const hintCaption = useMemo(() => (caption ? dec(caption) : ""), [caption]);

  const start = useMemo(
    () => new Date(YEAR, MONTH - 1, day, fromHour, 0, 0, 0).getTime(),
    [day, fromHour]
  );
  const target = useMemo(
    () => new Date(YEAR, MONTH - 1, day, atHour, 0, 0, 0).getTime(),
    [day, atHour]
  );

  // L'heure « maintenant », rafraîchie chaque seconde pour que la révélation
  // (et le compte à rebours) avancent en direct si elle laisse la case ouverte.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const [hintShown, setHintShown] = useState(false);

  // Aperçu uniquement : rejouer l'animation « en accéléré » (masqué →
  // révélation lettre par lettre → indice), sans attendre l'horloge.
  const [sim, setSim] = useState<number | null>(null);
  const simTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const simulating = sim !== null;

  useEffect(() => () => {
    if (simTimer.current) clearInterval(simTimer.current);
  }, []);

  function playAnimation() {
    if (simTimer.current) clearInterval(simTimer.current);
    setHintShown(false);
    const total = Math.max(1, text.length);
    let i = 0;
    setSim(0);
    simTimer.current = setInterval(() => {
      i += 1;
      setSim(Math.min(1, i / total));
      if (i >= total && simTimer.current) {
        clearInterval(simTimer.current);
        simTimer.current = null;
      }
    }, 130);
  }

  const t = now ?? start - 1;
  const fraction = simulating
    ? (sim as number)
    : preview
    ? 1
    : clamp01((t - start) / (target - start));
  const revealedCount = Math.floor(fraction * text.length);

  const beforeStart = !preview && !simulating && t < start;
  const done = fraction >= 1;
  const pct = Math.round(fraction * 100);

  // Découpe en mots (jamais coupés) tout en gardant l'index global des lettres
  // pour savoir lesquelles sont déjà révélées.
  const tokens = useMemo(() => text.split(/(\s+)/), [text]);

  let pos = 0;

  return (
    <div className="reveal">
      {!done && (
        <p className="reveal-intro">
          Chut… ce petit message se dévoile tout seul, au fil de la journée 🤫
        </p>
      )}

      <p className="reveal-text" aria-hidden="true">
        {tokens.map((tok, ti) => {
          if (/^\s+$/.test(tok)) {
            pos += tok.length;
            return " ";
          }
          const startIdx = pos;
          pos += tok.length;
          return (
            <span className="rv-word" key={ti}>
              {Array.from(tok).map((ch, ci) => {
                const shown = startIdx + ci < revealedCount;
                return shown ? (
                  <span className="rv-char in" key={ci}>
                    {ch}
                  </span>
                ) : (
                  <span
                    className="rv-char masked"
                    key={ci}
                    style={{ animationDelay: `${((startIdx + ci) % 9) * 0.12}s` }}
                  >
                    ▓
                  </span>
                );
              })}
            </span>
          );
        })}
      </p>

      {beforeStart && (
        <p className="reveal-status">
          Il commence à se dévoiler à {fromHour}h ⏳
          {now && formatLeft(start - t) && ` — encore ${formatLeft(start - t)}`}
        </p>
      )}

      {simulating && !done && (
        <p className="reveal-status">Révélation en cours… {pct}%</p>
      )}

      {!simulating && !beforeStart && !done && (
        <p className="reveal-status">
          Déjà {pct}% dévoilé — entier à {atHour}h
          {now && formatLeft(target - t) && ` (encore ${formatLeft(target - t)})`}
        </p>
      )}

      {done && (
        <div className="reveal-hintzone">
          <p className="reveal-cue">Ça y est, il est entier. Et voilà ton indice 👀</p>
          {hintSrc && !hintShown && (
            <button
              type="button"
              className="reveal-hint-btn"
              onClick={() => setHintShown(true)}
            >
              Voir l'indice 👀
            </button>
          )}
          {hintSrc && hintShown && (
            <div className="reveal-hint-reveal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="photo reveal-hint-img" src={hintSrc} alt="Indice" />
              {hintCaption && <p className="caption">{hintCaption}</p>}
            </div>
          )}
        </div>
      )}

      {preview && (
        <div className="reveal-preview">
          <span className="reveal-preview-tag">Aperçu</span>
          <button
            type="button"
            className="reveal-replay-btn"
            onClick={playAnimation}
            disabled={simulating}
          >
            {simulating ? "Animation…" : "▶ Rejouer l'animation"}
          </button>
        </div>
      )}
    </div>
  );
}
