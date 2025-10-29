export function isToday(date: Date | string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);

  return checkDate.getTime() === today.getTime();
}

export function getTomorrowDate(): Date {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // nultišanje vremena
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  return tomorrow;
}

export function isTomorrow(date: Date | string): boolean {
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);
  const tomorrow = getTomorrowDate();
  return checkDate.getTime() === tomorrow.getTime();
}

export function formatDate(date: Date): string {
  const d = date.getDate().toString().padStart(2, '0');
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const y = date.getFullYear();
  return `${y}-${m}-${d}`;
}