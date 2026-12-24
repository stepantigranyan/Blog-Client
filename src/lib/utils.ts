import { ZodError } from 'zod';
import { UserAttributes } from '@features/auth/types';
export { cn } from 'cn';

export const debounce = <T extends (...args: any) => any>(
    fn: T,
    delay: number
): ((...args: Parameters<T>) => void) => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    return (...args: Parameters<T>): void => {
        if (timeoutId) {
            clearTimeout(timeoutId);
        }

        timeoutId = setTimeout(() => {
            fn(...args);
        }, delay);
    };
};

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

export const formatFieldErrors = (error: ZodError): Record<string, string> => {
    const errors: Record<string, string> = {};

    for (const issue of error.issues) {
        const field = issue.path[0] ? String(issue.path[0]) : 'form';
        if (!errors[field]) {
            errors[field] = issue.message;
        }
    }

    return errors;
};
export const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
};
