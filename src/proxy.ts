import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SORT_TYPES, SORT_VARIANTS } from '@/lib/consts';

const GUEST_ROUTES = ['/sign-in', '/sign-up'];
const AUTH_ROUTES = [
    '/account/settings',
    '/account/new-post',
    '/account/edit-post',
    '/account/likes',
    '/messages',
];
const ALLOWED_QUERY_PARAMS = new Set(['page', 'limit', 'sort', 'content']);

export const proxy = (req: NextRequest) => {
    const { pathname } = req.nextUrl;
    const token = req.cookies.get('refreshToken');

    if (token) {
        if (GUEST_ROUTES.some((route) => pathname.startsWith(route))) {
            return NextResponse.redirect(new URL('/', req.url));
        }
    } else {
        if (AUTH_ROUTES.some((route) => pathname.startsWith(route))) {
            return NextResponse.redirect(new URL('/sign-in', req.url));
        }
    }

    if (pathname === '/') {
        const url = req.nextUrl.clone();
        const nextParams = new URLSearchParams();
        let redirected = false;

        for (const [key, value] of url.searchParams.entries()) {
            if (!ALLOWED_QUERY_PARAMS.has(key)) {
                redirected = true;
                continue;
            }

            if (key === 'page' && Number(value) < 1) {
                redirected = true;
                continue;
            }

            if (key === 'limit' && Number(value) < 1) {
                redirected = true;
                continue;
            }

            if (
                key === 'sort' &&
                !SORT_VARIANTS.includes(value as SORT_TYPES)
            ) {
                redirected = true;
                continue;
            }

            nextParams.append(key, value);
        }

        if (redirected) {
            const queryString = nextParams.toString();
            const destination = queryString ? `/?${queryString}` : '/';
            return NextResponse.redirect(new URL(destination, req.url));
        }
    }

    return NextResponse.next();
};

export const config = {
    matcher: ['/sign-in', '/sign-up', '/', '/account/settings', '/messages'],
};
