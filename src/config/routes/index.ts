export const ROUTES = {
    LANDING_PAGE: '/',

    // Post
    ALL_POSTS_PAGE: '/post',
    ONE_POST_PAGE: (slug: string) => `/post/${slug}`,

    // Auth
    SIGN_IN: '/sign-in',
    SIGN_UP: '/sign-up',

    //Account
    ACCOUNT_SETTINGS: '/account/settings',
    NEW_POST_PAGE: '/account/me/new-post',
    EDIT_POST_PAGE: (slug: string) => `/account/me/edit-post/${slug}`,
    EDIT_NO_ACCESS: '/account/me/edit-post/no-access',

    //Public account
    PUBLIC_ACCOUNT: (username: string) => `/account/${username}`,
} as const;
