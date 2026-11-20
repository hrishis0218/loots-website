export const path = (route = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${route.replace(/^\//, '')}`;
export const date = (value: string) =>
  new Date(value + 'T12:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
export const status = (p: { start: string | null; end: string | null }) =>
  p.end && p.end < new Date().toISOString().slice(0, 10)
    ? 'Completed'
    : p.start && p.start > new Date().toISOString().slice(0, 10)
      ? 'Upcoming'
      : 'Active';
