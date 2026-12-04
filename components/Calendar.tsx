"use client";

import { useEffect, useState } from "react";
import { LAYOUT } from "@/lib/calendar-config";
import { isDayUnlocked, currentDayNumber } from "@/lib/date";
import { getDay } from "@/data/days";
import DayModal from "./DayModal";

const STORAGE_KEY = "avent-sandrine-opened";

const ribbon =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'><g fill='none' stroke='%23c98bb3' stroke-width='1.4'><path d='M10 9 C 5 4 5 12 10 10 C 15 12 15 4 10 9 Z'/><path d='M10 10 l-3 7 M10 10 l3 7'/></g></svg>`
  );

export default function Calendar() {
  const [mounted, setMounted] = useState(false);
  const [preview, setPreview] = useState(false);
  const [opened, setOpened] = useState<Set<number>>(new Set());
  const [selected, setSelected] = useState<number | null>(null);
  const [shakeDay, setShakeDay] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    // Mode aperçu : ?preview=1 dans l'URL déverrouille toutes les cases
    // (pratique pour que TOI tu puisses tout tester avant le jour J).
    const params = new URLSearchParams(window.location.search);
    setPreview(params.get("preview") === "1");
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setOpened(new Set(JSON.parse(raw)));
    } catch {
      /* ignore */
    }
  }, []);

  const markOpened = (day: number) => {
    setOpened((prev) => {
      const next = new Set(prev);
      next.add(day);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const handleClick = (day: number, unlocked: boolean) => {
    if (!unlocked) {
      setShakeDay(day);
      setTimeout(() => setShakeDay((d) => (d === day ? null : d)), 450);
      return;
    }
    setSelected(day);
    markOpened(day);
  };

  const today = mounted ? currentDayNumber() : null;
  const selectedDay = selected != null ? getDay(selected) : undefined;

  return (
    <>
      <div className="grid">
        {LAYOUT.map((day) => {
          const unlocked = mounted ? isDayUnlocked(day, preview) : false;
          const isOpened = opened.has(day);
          const isToday = today === day && unlocked;
          const cls = [
            "door",
            !mounted ? "" : unlocked ? "" : "locked",
            isOpened ? "opened" : "",
            isToday ? "today" : "",
            shakeDay === day ? "shake" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={day}
              className={cls}
              onClick={() => handleClick(day, unlocked)}
              aria-label={
                mounted && !unlocked
                  ? `Case ${day}, pas encore ouvrable`
                  : `Ouvrir la case ${day}`
              }
            >
              {mounted && unlocked && (
                <img className="ribbon" src={ribbon} alt="" aria-hidden="true" />
              )}
              <span className="num">{day}</span>
              {mounted && !unlocked && <span className="lock">🔒</span>}
              {isOpened && <span className="check">♥</span>}
            </button>
          );
        })}
      </div>

      {selectedDay && (
        <DayModal
          key={selected}
          day={selectedDay}
          preview={preview}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
