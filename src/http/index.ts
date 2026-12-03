import 'dotenv/config';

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

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config as CustomAxiosRequestConfig;
        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry
        ) {
            originalRequest._retry = true;

            try {
                const { data } = await axios.post<AuthAttributes>(
                    `${BASE_URL}/user/refresh`,
                    {},
                    { withCredentials: true }
                );

                api.defaults.headers.common['Authorization'] =
                    `Bearer ${data.data!.tokens.accessToken}`;
                originalRequest.headers.Authorization = `Bearer ${data.data!.tokens.accessToken}`;

                setAccessToken(data.data!.tokens.accessToken);
                return api(originalRequest);
            } catch (refreshError) {
                delete api.defaults.headers.common['Authorization'];
                if (
                    typeof window !== 'undefined' &&
                    window.location.pathname !== ROUTES.LANDING_PAGE
                ) {
                    window.location.href = ROUTES.LANDING_PAGE;
                }
            }
        }

        return Promise.reject(error);
    }
);
