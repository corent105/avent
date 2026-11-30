"use client";

import { useEffect, useState } from "react";

type Flake = {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
};

/**
 * Neige douce en fond. Les flocons sont générés après le montage côté client
 * (pour éviter toute différence avec le rendu serveur).
 */
export default function Snow() {
  const [flakes, setFlakes] = useState<Flake[]>([]);

  useEffect(() => {
    const count = window.innerWidth < 600 ? 28 : 55;
    const next: Flake[] = Array.from({ length: count }, () => ({
      left: Math.random() * 100,
      size: 2 + Math.random() * 5,
      duration: 9 + Math.random() * 12,
      delay: -Math.random() * 20,
      drift: -40 + Math.random() * 80,
      opacity: 0.4 + Math.random() * 0.6,
    }));
    setFlakes(next);
  }, []);

  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            // la dérive horizontale est passée via une variable CSS
            ["--drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
      <style jsx>{`
        .snow {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }
        span {
          position: absolute;
          top: -10px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            #ffffff 0%,
            rgba(255, 255, 255, 0.5) 70%,
            transparent 100%
          );
          animation-name: fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @keyframes fall {
          0% {
            transform: translate(0, -10px);
          }
          100% {
            transform: translate(var(--drift), 105vh);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          span {
            animation: none;
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
