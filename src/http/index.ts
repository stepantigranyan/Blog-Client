import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { ApiResponse } from '@/types';
import { AuthResponse } from '@features/auth/types';

const BASE_URL = `${process.env.NEXT_PUBLIC_APP_URL}/api`;

export type AuthAttributes = ApiResponse<AuthResponse, never>;

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

let inMemoryAccessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
    inMemoryAccessToken = token;
};

export const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    withCredentials: true,
});

api.interceptors.request.use(async (config) => {
    if (typeof window === 'undefined') {
        const { cookies } = await import('next/headers');
        const cookieStore = await cookies();
        const accessToken = cookieStore.get('accessToken')?.value;

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
    } else {
        if (inMemoryAccessToken) {
            config.headers.Authorization = `Bearer ${inMemoryAccessToken}`;
        }
    }

    return config;
});

let clientRefreshPromise: Promise<string> | null = null;

api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as CustomAxiosRequestConfig;

        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !originalRequest.url?.includes('/auth/refresh')
        ) {
            originalRequest._retry = true;

            if (typeof window === 'undefined') {
                try {
                    const { cookies } = await import('next/headers');
                    const cookieStore = await cookies();
                    const refreshToken = cookieStore.get('refreshToken')?.value;

                    if (!refreshToken) return Promise.reject(error);

                    const { data } = await axios.post<AuthAttributes>(
                        `${BASE_URL}/auth/refresh`,
                        {},
                        { headers: { Cookie: `refreshToken=${refreshToken}` } }
                    );

                    const newAccessToken = data.data?.tokens.accessToken;
                    const newRefreshToken = data.data?.tokens.refreshToken;

                    if (!newAccessToken) return Promise.reject(error);

                    try {
                        cookieStore.set('accessToken', newAccessToken, {
                            httpOnly: true,
                            secure: process.env.NODE_ENV === 'production',
                            sameSite: 'lax',
                            path: '/',
                        });

                        if (newRefreshToken) {
                            cookieStore.set('refreshToken', newRefreshToken, {
                                httpOnly: true,
                                secure: process.env.NODE_ENV === 'production',
                                sameSite: 'lax',
                                path: '/',
                            });
                        }
                    } catch {}

                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    return api(originalRequest);
                } catch (refreshError) {
                    return Promise.reject(refreshError);
                }
            }

            try {
                if (!clientRefreshPromise) {
                    clientRefreshPromise = axios
                        .post<AuthAttributes>(
                            `${BASE_URL}/auth/refresh`,
                            {},
                            { withCredentials: true }
                        )
                        .then(({ data }) => {
                            const newAccessToken =
                                data.data?.tokens.accessToken;
                            if (!newAccessToken) {
                                throw new Error('No access token returned');
                            }
                            setAccessToken(newAccessToken);
                            return newAccessToken;
                        })
                        .finally(() => {
                            clientRefreshPromise = null;
                        });
                }

                const newToken = await clientRefreshPromise;
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                setAccessToken(null);
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);
