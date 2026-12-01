export const ROUTES = {
    MAIN: '/',
    CREATE_POST: '/post/new',
    EDIT_POST: (id: string) => `/post/${id}/edit`,
    GET_POST: (id: string) => `/post/${id}`,

    SIGN_IN: '/sign-in',
    SIGN_UP: '/sign-up',
} as const;
