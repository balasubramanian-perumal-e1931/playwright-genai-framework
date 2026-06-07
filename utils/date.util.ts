export function formatDate(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

export function formatTimestamp(date: Date = new Date()): string {
  return date.toISOString();
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}
