import { ReadonlyURLSearchParams } from 'next/navigation';

export { cn } from 'cn';

export function getQueryObject<T>(
    searchParams: ReadonlyURLSearchParams | URLSearchParams
) {
    return Object.fromEntries(searchParams.entries()) as T;
}
