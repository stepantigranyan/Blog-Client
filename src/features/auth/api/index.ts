'use server';

import { redirect } from 'next/navigation';

import { SignUpShema } from '@/features/auth/shemas';
import { apiClient, AuthResponse } from '@/api';

import { UserAttributes } from '@/features/auth/types';
import { ROUTES } from '@/routes';
import { setAccessToken } from '@/api/token';

export const signUp = async (_, formData: FormData) => {
    const rawData = {
        username: formData.get('username') as string,
        email: formData.get('email') as string,
        password: formData.get('password') as string,
        confirmPassword: formData.get('confirmPassword') as string,
    };

    const parsed = SignUpShema.safeParse(rawData);

    if (!parsed.success) {
        return {
            success: false,
            message: 'Please fix the highlighted errors below.',
            values: rawData,
            errors: parsed.error.flatten().fieldErrors,
        };
    }

    try {
        const newUser = await apiClient.post<UserAttributes, AuthResponse>(
            '/user/registration',
            {
                username: rawData.username,
                email: rawData.email,
                password: rawData.password,
            }
        );

        if (!newUser.success) {
            return {
                success: false,
                values: rawData,
                errors: {
                    incorrect: newUser.message,
                }
            }
        }

        setAccessToken(newUser.data.accessToken);
    } catch (error) {
        return {
            success: false,
            message: 'Unknown error',
        };
    }

    redirect(ROUTES.MAIN);
};

export const signIn = async (_, formData: FormData) => {
    try {
        const rawData = {
            username: formData.get('username') as string,
            password: formData.get('password') as string,
        };

        const user = await apiClient.post<UserAttributes, AuthResponse>(
            '/user/login',
            {
                username: rawData.username,
                password: rawData.password,
            }
        );

        if (!user.success) {
            return {
                success: false,
                message: 'Please fix the highlighted errors below.',
                errors: {
                    incorrect: user.message
                }
            };
        }
    } catch (error) {
        return {
            success: false,
            message: 'Please fix the highlighted errors below.',
        };
    }

    redirect(ROUTES.MAIN);
};
