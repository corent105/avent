import Snow from "@/components/Snow";
import Calendar from "@/components/Calendar";
import { TITLE, SUBTITLE, RECIPIENT } from "@/lib/calendar-config";

export default function Home() {
  return (
    <>
      <Snow />
      <main className="page">
        <header className="header">
          <p className="eyebrow">Décembre 2026</p>
          <h1>
            {TITLE}
            <span className="name">de {RECIPIENT}</span>
          </h1>
          <p className="subtitle">{SUBTITLE}</p>
        </header>

        <Calendar />

        <p className="footer">Fait avec tout mon amour 💛</p>
      </main>
    </>
  );
}
