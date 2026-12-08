import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const GUEST_ROUTES = ['/sign-in', '/sign-up'];
const ALLOWED_QUERY_PARAMS = new Set(['page', 'limit', 'sort', 'content']);

function isAuthRoute(pathname: string): boolean {
    return (
        pathname === '/post/new' ||
        pathname.startsWith('/account/me') ||
        /^\/post\/[^/]+\/edit$/.test(pathname)
    );
}

export const proxy = (req: NextRequest) => {
    const { pathname } = req.nextUrl;
    const token = req.cookies.get('refreshToken');

    console.log(req.url, req.nextUrl.pathname);

    if (token) {
        if (GUEST_ROUTES.some((route) => pathname.startsWith(route))) {
            return NextResponse.redirect(new URL('/', req.url));
        }
    } else {
        if (isAuthRoute(pathname)) {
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

            if (key === 'sort' && value !== 'ASC' && value !== 'DESC') {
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
    matcher: [
        '/sign-in',
        '/sign-up',
        '/',
        '/account/me',
        '/post/new',
        '/post/:slug/edit',
    ],
};