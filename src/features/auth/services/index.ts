'use server';

import { api } from '@/http';
import {
    SignInAttributes,
    SignInResponse,
    SignUpAttributes,
    SignUpResponse,
} from '@features/auth/types';
import { isAxiosError } from 'axios';
import { cookies } from 'next/headers';

export interface SignUpStateAttributes {
    values: Partial<SignUpAttributes>;
    api: SignUpResponse;
}

export interface SignInStateAttributes {
    values: Partial<SignInAttributes>;
    api: SignInResponse;
}

const setRefreshCookie = async (setCookieHeader?: string[]) => {
    if (!setCookieHeader) return;

    const refreshCookieStr = setCookieHeader.find((c) =>
        c.startsWith('refreshToken=')
    );

    if (refreshCookieStr) {
        const tokenValue = refreshCookieStr
            .split(';')[0]
            .slice('refreshToken='.length);

        const cookieStore = await cookies();
        cookieStore.set('refreshToken', tokenValue, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24 * 30,
        });
    }
};

export const signUp = async (
    prevState: SignUpStateAttributes,
    formData: FormData
): Promise<SignUpStateAttributes> => {
    const rawData = {
        email: formData.get('email') as string,
        username: formData.get('username') as string,
        password: formData.get('password') as string,
        confirmPassword: formData.get('confirmPassword') as string,
    };

    try {
        const response = await api.post<SignUpResponse>(
            '/auth/registration',
            rawData
        );

        await setRefreshCookie(response.headers['set-cookie']);

        return {
            values: {},
            api: response.data,
        };
    } catch (error) {
        if (isAxiosError<SignUpResponse>(error) && error.response?.data) {
            return {
                values: rawData,
                api: error.response.data,
            };
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            } as SignUpResponse,
        };
    }
};

export const signIn = async (
    prevState: SignInStateAttributes,
    formData: FormData
): Promise<SignInStateAttributes> => {
    const rawData = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    };

    try {
        const response = await api.post<SignInResponse>('/auth/login', rawData);

        await setRefreshCookie(response.headers['set-cookie']);

        return {
            values: {},
            api: response.data,
        };
    } catch (error) {
        if (isAxiosError<SignInResponse>(error) && error.response?.data) {
            return {
                values: rawData,
                api: error.response.data,
            };
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            } as SignInResponse,
        };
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
        return { success: true };
    } catch {
        return { success: false };
    } finally {
        cookieStore.delete({ name: 'refreshToken', path: '/' });
    }
};
