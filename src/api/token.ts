let accessToken: string | undefined;

export const getAccessToken = () => {
    return accessToken;
}

export const setAccessToken = (token: string) => {
    accessToken = token;
    return accessToken;
}