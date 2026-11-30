import { YEAR, MONTH } from "./calendar-config";

/**
 * Une case du jour N se déverrouille le N décembre à 00h00 (heure locale de
 * l'appareil). On compare simplement « maintenant » à cette date.
 */
export function isDayUnlocked(day: number, preview = false): boolean {
  if (preview) return true;
  const now = new Date();
  const unlockDate = new Date(YEAR, MONTH - 1, day, 0, 0, 0, 0);
  return now.getTime() >= unlockDate.getTime();
}

/**
 * Le numéro du jour « d'aujourd'hui » s'il tombe dans la période du calendrier,
 * sinon null. Sert à mettre en avant la case du jour.
 */
export function currentDayNumber(): number | null {
  const now = new Date();
  if (now.getFullYear() !== YEAR || now.getMonth() + 1 !== MONTH) return null;
  const d = now.getDate();
  return d >= 1 && d <= 31 ? d : null;
}
