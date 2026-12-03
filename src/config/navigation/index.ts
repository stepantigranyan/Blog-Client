import { ROUTES } from '@config/routes';
import { Visibility } from '@/types';

interface NavItem {
    label: string;
    path: string;
    visibility: Visibility;
    variant: 'link' | 'default';
}

export const navItems: NavItem[] = [
    {
        label: 'All Posts',
        path: ROUTES.LANDING_PAGE,
        visibility: 'all',
        variant: 'link',
    },
    {
        label: 'New Post',
        path: ROUTES.NEW_POST_PAGE,
        visibility: 'user',
        variant: 'link',
    },
    {
        label: 'Sign In',
        path: ROUTES.SIGN_IN,
        visibility: 'guest',
        variant: 'default',
    },
    {
        label: 'Sign Up',
        path: ROUTES.SIGN_UP,
        visibility: 'guest',
        variant: 'default',
    },
] as const;
