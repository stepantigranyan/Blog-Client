import 'dotenv/config';

import {redirect} from "next/navigation";

import axios, {InternalAxiosRequestConfig} from "axios";

import {getAccessToken, setAccessToken} from "@http/store";
import {ApiResponse, TokensAttributes} from "@/types";

import { ROUTES } from "@config/routes";

const BASE_URL = `${process.env.SERVER_URL}/${process.env.API_KEY}`;

export type AuthAttributes = ApiResponse<TokensAttributes, never>

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

export const api = axios.create({
    withCredentials: true,
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    }
});

api.interceptors.request.use(
    (config) => {
        config.headers.Authorization = `Bearer ${getAccessToken()}`;
        return config;
    }
);

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.request as CustomAxiosRequestConfig;

        if (error.response.status === 401 && originalRequest && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const { data } = await axios.post<AuthAttributes>(
                    `${BASE_URL}/user/refresh`,
                    { withCredentials: true }
                );

                api.defaults.headers.common['Authorization'] = `Bearer ${data.data!.accessToken}`;
                originalRequest.headers.Authorization = `Bearer ${data.data!.accessToken}`;

                setAccessToken(data.data!.accessToken);

                return api(originalRequest);
            } catch (refreshError) {
                delete api.defaults.headers.common['Authorization'];
                redirect(ROUTES.SIGN_IN);
            }
        }

        return Promise.reject(error);
    }
)
