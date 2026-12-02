import { ROUTES } from "@config/routes";

interface NavItem {
    label: string;
    path: string;
    visibility: 'all' | 'authorized' | 'guest',
    variant: 'link' | 'default'
}

export const navItems: NavItem[] = [
    { label: 'All Posts', path: ROUTES.ALL_POSTS_PAGE, visibility: 'all', variant: 'link' },
    { label: 'New Post', path: ROUTES.NEW_POST_PAGE, visibility: 'authorized', variant: 'link' },
    { label: 'Sign In', path: ROUTES.SIGN_IN, visibility: 'guest', variant: 'default' },
    { label: 'Sign Up', path: ROUTES.SIGN_UP, visibility: 'guest', variant: 'default' },
] as const;

