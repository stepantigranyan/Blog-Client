'use server';

import { api } from '@/http';
import {
    ChangePasswordResponse,
    ChangeUsernameResponse,
    PasswordChangingAttributes,
    UsernameChangingAttributes,
} from '@features/user/types';

export interface ChangeUsernameAttributes {
    values: UsernameChangingAttributes;
    api: ChangeUsernameResponse;
}

export interface ChangePasswordAttributes {
    values: PasswordChangingAttributes;
    api: ChangePasswordResponse;
}

import { cookies } from 'next/headers';
import { isAxiosError } from 'axios';

export const changeUsername = async (
    prevState: ChangeUsernameAttributes,
    formData: FormData
) => {
    const username = formData.get('username') as string;
    const rawData = { username };

    try {
        const cookieStore = await cookies();
        const currentRefreshToken = cookieStore.get('refreshToken')?.value;

        const response = await api.put<ChangeUsernameResponse>(
            `/user/username`,
            rawData,
            {
                headers: {
                    ...(currentRefreshToken
                        ? { Cookie: `refreshToken=${currentRefreshToken}` }
                        : {}),
                },
            }
        );

        const rawSetCookie = response.headers['set-cookie'];
        const setCookieList = Array.isArray(rawSetCookie)
            ? rawSetCookie
            : rawSetCookie
              ? [rawSetCookie]
              : [];

        const refreshCookieStr = setCookieList.find((c) =>
            c.trim().startsWith('refreshToken=')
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

        return {
            values: rawData,
            api: response.data,
        } as ChangeUsernameAttributes;
    } catch (error) {
        if (
            isAxiosError<ChangeUsernameResponse>(error) &&
            error.response?.data
        ) {
            return {
                values: rawData,
                api: error.response.data,
            } as ChangeUsernameAttributes;
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            },
        } as ChangeUsernameAttributes;
    }
};

export const changePassword = async (
    prevState: ChangePasswordAttributes,
    formData: FormData
) => {
    const currentPassword = formData.get('currentPassword') as string;
    const newPassword = formData.get('newPassword') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    const rawData = { currentPassword, newPassword, confirmPassword };

    try {
        const cookieStore = await cookies();
        const currentRefreshToken = cookieStore.get('refreshToken')?.value;

        const response = await api.put<ChangePasswordResponse>(
            '/user/password',
            rawData,
            {
                headers: {
                    ...(currentRefreshToken
                        ? { Cookie: `refreshToken=${currentRefreshToken}` }
                        : {}),
                },
            }
        );

        return {
            values: {},
            api: response.data,
        } as ChangePasswordAttributes;
    } catch (error) {
        if (
            isAxiosError<ChangePasswordResponse>(error) &&
            error.response?.data
        ) {
            return {
                values: {},
                api: error.response.data,
            } as ChangePasswordAttributes;
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            },
        } as ChangePasswordAttributes;
    }
};
