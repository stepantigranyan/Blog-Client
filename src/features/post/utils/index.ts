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
