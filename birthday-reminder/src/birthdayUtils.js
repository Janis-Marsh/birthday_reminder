
export function getBirthdayStatus(birthday, now) {
  const DAY = 24 * 60 * 60 * 1000;

  const [, month, day] = birthday.date.split("-").map(Number);
  const [hours, minutes] = birthday.time.split(":").map(Number);

  const year = new Date(now).getFullYear();

  let target = new Date(year, month - 1, day, hours, minutes).getTime();
  let msLeft = target - now;

  if (msLeft <= -DAY) {
    target = new Date(year + 1, month - 1, day, hours, minutes).getTime();
    msLeft = target - now;
  }

  const isToday = msLeft <= 0 && msLeft > -DAY;

  return { msLeft, isToday };
}

export function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}