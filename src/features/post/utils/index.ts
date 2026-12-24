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

export const likesCount = (count: number) => {
    const intervals = [
        { unit: 'B', value: 1000000000 },
        { unit: 'M', value: 1000000 },
        { unit: 'K', value: 1000 },
    ];

    for (const { unit, value } of intervals) {
        const val = Math.round(count / value);

        if (val >= 1) {
            return `${val}${unit}`;
        }
    }

    return `${count}`;
};
