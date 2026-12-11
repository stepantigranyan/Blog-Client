export const formatToLongDate = (isoString?: string, locale = 'en-US') => {
    if (!isoString) {
        return '';
    }

    const date = Date.parse(isoString);

    return new Intl.DateTimeFormat(locale, {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(date);
};

export const readingTimeMinutes = (str: string) =>
    Math.ceil(str.trim().split(/\s+/).length / 200);

export const timeAgo = (timestamp: number | string | Date) => {
    const pastMs =
        typeof timestamp === 'number'
            ? timestamp
            : new Date(timestamp).getTime();
    const diffInSeconds = Math.floor((Date.now() - pastMs) / 1000);
    if (diffInSeconds < 5) return 'just now';

    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

    const intervals = [
        { unit: 'year', seconds: 31536000 },
        { unit: 'month', seconds: 2592000 },
        { unit: 'week', seconds: 604800 },
        { unit: 'day', seconds: 86400 },
        { unit: 'hour', seconds: 3600 },
        { unit: 'minute', seconds: 60 },
        { unit: 'second', seconds: 1 },
    ] as const;

    for (const { unit, seconds } of intervals) {
        const count = Math.floor(diffInSeconds / seconds);
        if (count >= 1) {
            return rtf.format(-count, unit);
        }
    }

    return 'just now';
};
