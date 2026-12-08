import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const AUTH_ROUTES = ['/post/new', '/post/:slug/edit', '/account/me'];

const GUEST_ROUTES = ['/sign-in', '/sign-up'];

export const proxy = (req: NextRequest) => {
    const token = req.cookies.get('refreshToken');

    if (token) {
        if (
            GUEST_ROUTES.some((route) => req.nextUrl.pathname.startsWith(route))
        ) {
            return NextResponse.redirect(new URL('/', req.url));
        }
    } else {
        if (
            AUTH_ROUTES.some((route) => req.nextUrl.pathname.startsWith(route))
        ) {
            return NextResponse.redirect(new URL('/sign-in', req.url));
        }
    }

    if (req.nextUrl.pathname === '/') {
        let redirected = false;

        const url = req.nextUrl.clone();

        const allowedQueryParams: string[] = ['page', 'limit', 'sort', 'content'];
        const removedKeys: string[] = [];

        const searchParams = url.searchParams;
        const params = new URLSearchParams(searchParams);

        const obj = Object.fromEntries(params);

        const page = searchParams.get('page');
        const limit = searchParams.get('limit');
        const sort = searchParams.get('sort');

        for (const key in obj) {
            if (!allowedQueryParams.includes(key)) {
                delete obj[key];
                redirected = true;
            }
        }

        if (page && +page < 1) {
            removedKeys.push('page');
            redirected = true;
        }

        if (limit && +limit < 1) {
            removedKeys.push('limit');
            redirected = true;
        }

        if (sort && !(sort === 'ASC' || sort === 'DESC')) {
            removedKeys.push('sort');
            redirected = true;
        }

        for (const key in obj) {
            if (removedKeys.includes(key)) {
                delete obj[key];
            }
        }

        const queryString = new URLSearchParams(obj).toString();

        if (redirected) {
            return NextResponse.redirect(new URL(`/?${queryString}`, req.url));
        }
    }

    return NextResponse.next();
};

export const config = {
    matcher: ['/sign-in', '/sign-up', '/', '/account/me', '/post/:id/edit'],
};
