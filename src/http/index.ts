import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { ApiResponse } from '@/types';
import { AuthResponse } from '@features/auth/types';

const BASE_URL = `${process.env.NEXT_PUBLIC_APP_URL}/api`;

export type AuthAttributes = ApiResponse<AuthResponse, never>;

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

let accessToken: string | null = null;

export const getAccessToken = () => accessToken;
export const setAccessToken = (token: string | null) => {
    if (typeof window !== 'undefined') {
        accessToken = token;
    }
};

export const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    timeout: 10000,
});

api.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
        const token = getAccessToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        } else {
            delete config.headers.Authorization;
        }
    }
    return config;
});

let refreshPromise: Promise<string> | null = null;

api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as CustomAxiosRequestConfig;

        if (
            typeof window !== 'undefined' &&
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !originalRequest.url?.includes('/auth/refresh')
        ) {
            originalRequest._retry = true;

            try {
                if (!refreshPromise) {
                    refreshPromise = axios
                        .post<AuthAttributes>(
                            `${BASE_URL}/auth/refresh`,
                            {},
                            { withCredentials: true }
                        )
                        .then(({ data }) => {
                            const newToken = data.data?.tokens.accessToken;
                            if (!newToken)
                                throw new Error('No access token returned');
                            setAccessToken(newToken);
                            return newToken;
                        })
                        .finally(() => {
                            refreshPromise = null;
                        });
                }

                const newToken = await refreshPromise;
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
