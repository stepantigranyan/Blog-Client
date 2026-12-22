import { ZodError } from 'zod';
import {UserAttributes} from "@features/auth/types";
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
export const getInitials = (user: Omit<UserAttributes, 'password'>) => {
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
}

