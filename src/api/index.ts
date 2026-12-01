'use server';

import axios, { InternalAxiosRequestConfig } from 'axios';
import { getAccessToken, setAccessToken } from '@/api/token';
import { redirect } from 'next/navigation';


export interface AuthResponse {
    status: number;
    success: boolean;
    message: string;
    data: {
        accessToken: string;
        refreshToken: string;
    };
}

interface CustomResponseConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

export const apiClient = axios.create({
    baseURL: `http://localhost:5000/${process.env.DB_KEY}`,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.request.use(
    (config) => {
        const token = getAccessToken();

        if (typeof window !== 'undefined') {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);

apiClient.interceptors.response.use(
    (response) => response.data,
    async (error) => {
        const originalRequest = error.config as CustomResponseConfig;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const { data } = await axios.post(
                    `${process.env.DB_KEY}/user/refresh`,
                    {},
                    { withCredentials: true }
                );

                const token = setAccessToken(data.accessToken);

                originalRequest.headers.Authorization = `Bearer ${token}`;
                return apiClient(originalRequest);
            } catch (refreshError) {
                setAccessToken('')
                if (typeof window !== 'undefined') {
                    redirect('/sign-in')
                }

                return refreshError.response.data;
            }
        }

        return error.response.data;
    }
);
