const monthFormatter = new Intl.DateTimeFormat('es', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatMonth = (yearMonth: string) =>
  monthFormatter.format(new Date(`${yearMonth}-01T00:00:00Z`));

export const formatPeriod = (start: string, end: string | null) =>
  `${formatMonth(start)} – ${end ? formatMonth(end) : 'presente'}`;
