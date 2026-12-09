'use server';

import { api } from '@/http';

import {
    SignInAttributes,
    SignInResponse,
    SignUpAttributes,
    SignUpResponse,
} from '@features/auth/types';

import { isAxiosError } from 'axios';
import { setAccessToken } from '@/http';

import { cookies } from 'next/headers';

export interface SignUpStateAttributes {
    values: SignUpAttributes;
    api: SignUpResponse;
}

export interface SignInStateAttributes {
    values: SignInAttributes;
    api: SignInResponse;
}

export const signUp = async (
    prevState: SignUpStateAttributes,
    formData: FormData
) => {
    const email = formData.get('email') as string;
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    const rawData = { email, username, password, confirmPassword };

    try {
        const response = await api.post<SignUpResponse>(
            '/auth/registration',
            rawData
        );

        const setCookieHeader = response.headers['set-cookie'];

        if (setCookieHeader) {
            const cookieStore = await cookies();
            const refreshCookieStr = setCookieHeader.find((c) =>
                c.startsWith('refreshToken=')
            );

            if (refreshCookieStr) {
                const tokenValue = refreshCookieStr
                    .split(';')[0]
                    .slice('refreshToken='.length);

                cookieStore.set('refreshToken', tokenValue, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === 'production',
                    sameSite: 'lax',
                    path: '/',
                    maxAge: 60 * 60 * 24 * 30,
                });
            }
        }

        const accessToken = response.data.data?.tokens.accessToken || null;

        setAccessToken(accessToken);
        return {
            values: {},
            api: response.data,
        } as SignUpStateAttributes;
    } catch (error) {
        if (isAxiosError<SignUpResponse>(error) && error.response?.data) {
            return {
                values: rawData,
                api: error.response.data,
            } as SignUpStateAttributes;
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            },
        } as SignUpStateAttributes;
    }
};

export const signIn = async (
    prevState: SignInStateAttributes,
    formData: FormData
) => {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const rawData = { email, password };

    try {
        const response = await api.post<SignInResponse>('/auth/login', rawData);

        const setCookieHeader = response.headers['set-cookie'];

        if (setCookieHeader) {
            const cookieStore = await cookies();
            const refreshCookieStr = setCookieHeader.find((c) =>
                c.startsWith('refreshToken=')
            );

            if (refreshCookieStr) {
                const tokenValue = refreshCookieStr
                    .split(';')[0]
                    .slice('refreshToken='.length);

                cookieStore.set('refreshToken', tokenValue, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === 'production',
                    sameSite: 'lax',
                    path: '/',
                    maxAge: 60 * 60 * 24 * 30,
                });
            }
        }

        const accessToken = response.data.data?.tokens.accessToken || null;
        setAccessToken(accessToken);

        return {
            values: {},
            api: response.data,
        } as SignInStateAttributes;
    } catch (error) {
        if (isAxiosError<SignInResponse>(error) && error.response?.data) {
            return {
                values: rawData,
                api: error.response.data,
            } as SignInStateAttributes;
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            },
        } as SignInStateAttributes;
    }
};

export const logout = async () => {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get('refreshToken')?.value;

    try {
        if (refreshToken) {
            await api.post(
                '/auth/logout',
                {},
                {
                    headers: {
                        Cookie: `refreshToken=${refreshToken}`,
                    },
                }
            );
        }

        cookieStore.delete({
            name: 'refreshToken',
            path: '/',
        });

        return { success: true };
    } catch {
        cookieStore.delete({
            name: 'refreshToken',
            path: '/',
        });

        return { success: false };
    }
};
