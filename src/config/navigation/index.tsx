import Link from 'next/link';
import { ReactNode } from 'react';
import { redirect } from "next/navigation";

import { Visibility } from '@/types';

import { Button } from '@components/ui/button'
import { LogIn } from 'lucide-react';


import { ROUTES } from '@config/routes';

interface NavItem {
    label: ReactNode;
    visibility: Visibility;
}

export const navItems: NavItem[] = [
    {
        label: (
            <span className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                <Link href={ROUTES.LANDING_PAGE} className='h-full inline-flex items-center justify-center px-3'>
                    <span>All Posts</span>
                </Link>
            </span>
        ),
        visibility: 'all',
    },
    {
        label: (
            <span className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                <Link href={ROUTES.NEW_POST_PAGE} className='h-full inline-flex items-center justify-center px-3'>
                    <span>New Posts</span>
                </Link>
            </span>
        ),
        visibility: 'user',
    },
    {
        label: (
            <span className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                <Link href={ROUTES.MY_ACCOUNT} className='h-full inline-flex items-center justify-center px-3'>
                    <span>Account</span>
                </Link>
            </span>
        ),
        visibility: 'user',
    },
    {
        label: (
            <span className="h-full inline-flex items-center justify-center transition-all duration-200">
                <Button variant='default' className="inline-flex items-center gap-x-2 transition-all duration-200" onClick={() => redirect(ROUTES.SIGN_IN)}>
                    <LogIn />
                    <span>Sign In</span>
                </Button>
            </span>
        ),
        visibility: 'guest',
    },
] as const;
