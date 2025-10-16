const DATE_TIME_FORMAT = new Intl.DateTimeFormat(undefined, {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

const RELATIVE_FORMAT = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' });

export function formatDateTime(value) {
  try {
    return DATE_TIME_FORMAT.format(new Date(value));
  } catch (error) {
    return value;
  }
}

export function formatRelativeTime(value) {
  try {
    const date = new Date(value);
    const now = Date.now();
    const diff = date.getTime() - now;
    const minutes = Math.round(diff / (1000 * 60));
    const hours = Math.round(diff / (1000 * 60 * 60));
    const days = Math.round(diff / (1000 * 60 * 60 * 24));

    if (Math.abs(minutes) < 60) {
      return RELATIVE_FORMAT.format(minutes, 'minute');
    }
    if (Math.abs(hours) < 24) {
      return RELATIVE_FORMAT.format(hours, 'hour');
    }
    return RELATIVE_FORMAT.format(days, 'day');
  } catch (error) {
    return '';
  }
}

export function formatCredits(value) {
  const formatter = new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return formatter.format(value);
}

export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
