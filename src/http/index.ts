import axios, { InternalAxiosRequestConfig } from 'axios';

import { ApiResponse } from '@/types';
import { AuthResponse } from '@features/auth/types';

import { ROUTES } from '@config/routes';

const BASE_URL = `${process.env.NEXT_PUBLIC_APP_URL}/api`;

export type AuthAttributes = ApiResponse<AuthResponse, never>;

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

let accessToken: string | null = null;

export const getAccessToken = () => accessToken;

export const setAccessToken = (token: string | null) => {
    accessToken = token;
};

export const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use((config) => {
    if (getAccessToken() !== undefined) {
        config.headers.Authorization = `Bearer ${getAccessToken()}`;
    }

    return config;
});

api.interceptors.request.use((config) => {
    const token = getAccessToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    } else {
        delete config.headers.Authorization;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config as CustomAxiosRequestConfig;

        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !originalRequest.url?.includes('/auth/refresh')
        ) {
            originalRequest._retry = true;

            try {
                const { data } = await axios.post<AuthAttributes>(
                    `${BASE_URL}/auth/refresh`,
                    {},
                    { withCredentials: true }
                );

                const newToken = data.data!.tokens.accessToken;

                api.defaults.headers.common['Authorization'] =
                    `Bearer ${newToken}`;
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                setAccessToken(newToken);

                return api(originalRequest);
            } catch (refreshError) {
                setAccessToken(null);
                delete api.defaults.headers.common['Authorization'];
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);
