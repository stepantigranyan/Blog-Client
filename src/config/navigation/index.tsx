import Link from 'next/link';
import { ReactNode } from 'react';

import { Visibility } from '@/types';

import { PlusCircle, User } from 'lucide-react';

import { ROUTES } from '@config/routes';

interface NavItem {
    label: ReactNode;
    visibility: Visibility;
}

export const navItems: NavItem[] = [
    {
        label: (
            <span className="inline-flex items-center gap-x-2 transition-all duration-200 hover:scale-1.1">
                <Link href={ROUTES.LANDING_PAGE}>All Posts</Link>
            </span>
        ),
        visibility: 'all',
    },
    {
        label: (
            <span className="group inline-flex items-center gap-x-2 transition-all duration-200 hover:scale-1.1">
                <Link href={ROUTES.NEW_POST_PAGE}>New Post</Link>
                <PlusCircle
                    size={15}
                    className="transition-all duration-200 group-hover:fill-yellow-600"
                />
            </span>
        ),
        visibility: 'user',
    },
    {
        label: (
            <span className="group inline-flex items-center gap-x-2">
                <Link href={ROUTES.MY_ACCOUNT}>Account</Link>
                <User
                    size={15}
                    className="transition-all duration-200 group-hover:fill-blue-600"
                />
            </span>
        ),
        visibility: 'user',
    },
    {
        label: (
            <span className="inline-flex items-center gap-x-2 transition-all duration-200 hover:scale-1.1">
                <Link href={ROUTES.SIGN_IN}>Sign In</Link>
            </span>
        ),
        visibility: 'guest',
    },
    {
        label: (
            <span className="inline-flex items-center gap-x-2 transition-all duration-200 hover:scale-1.1">
                <Link href={ROUTES.SIGN_UP}>Sign Up</Link>
            </span>
        ),
        visibility: 'guest',
    },
] as const;
