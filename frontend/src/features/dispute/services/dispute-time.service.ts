export function formatDisputeDateTime(isoTime: string): string {
  return new Date(isoTime).toLocaleString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Jakarta',
  });
}

export function isDeadlinePassed(deadlineIso: string, now: number = Date.now()): boolean {
  return new Date(deadlineIso).getTime() <= now;
}
