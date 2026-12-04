export const ROUTES = {
    LANDING_PAGE: '/',

    // Post
    NEW_POST_PAGE: '/post/new',
    ONE_POST_PAGE: (slug: string) => `/post/${slug}`,
    EDIT_POST_PAGE: (slug: string) => `/post/${slug}/edit`,

    // Auth
    SIGN_IN: '/sign-in',
    SIGN_UP: '/sign-up',

    //Account
    MY_ACCOUNT: '/account/me',
} as const;
