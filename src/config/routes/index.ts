export const ROUTES = {
    LANDING_PAGE: '/',

    // Post
    ALL_POSTS_PAGE: '/posts',
    NEW_POST_PAGE: '/post/new',
    ONE_POST_PAGE: (slug: string) => `/posts/${slug}`,
    EDIT_POST_PAGE: (slug: string) => `/posts/${slug}/edit`,

    // Auth
    SIGN_IN: '/sign-in',
    SIGN_UP: '/sign-up',
} as const;