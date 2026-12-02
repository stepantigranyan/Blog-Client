'use server';

import { api } from '@/http'
import {SignInAttributes, SignInResponse, SignUpAttributes, SignUpResponse} from "@features/auth/types";

import { isAxiosError } from "axios";
import {setAccessToken} from "@http/store";

export interface SignUpStateAttributes {
    values: SignUpAttributes;
    api: SignUpResponse;
}

export interface SignInStateAttributes {
    values: SignInAttributes;
    api: SignInResponse;
}

export const signUp = async (prevState: SignUpStateAttributes, formData: FormData) => {
    const email = formData.get('email') as string;
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    const rawData = { email, username, password, confirmPassword };

    if (password !== confirmPassword) {
        const err: SignUpStateAttributes = {
            values: rawData,
            api: {
                status: 400,
                success: false,
                message: 'Registration failed. Please fix the highlighted fields.',
                errors: {
                    confirmPassword: 'Passwords dont match',
                },
            }
        }

        return err;
    }

    try {
        const response = await api.post<SignUpResponse>('/user/registration', { email, username, password });

        const accessToken = response.data.data!.accessToken;

        setAccessToken(accessToken);

        return {
            values: {},
            api: response.data,
        } as SignUpStateAttributes;
    } catch (error) {
        if (isAxiosError<SignUpResponse>(error) && error.response?.data) {
            return ({
                values: rawData,
                api: error.response.data,
            } as SignUpStateAttributes);
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            }
        } as SignUpStateAttributes;
    }
};

export const signIn = async (prevState: SignInStateAttributes, formData: FormData) => {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const rawData = { email, password };

    try {
        const response = await api.post<SignInResponse>('/user/login', rawData);

        const accessToken = response.data.data!.accessToken;

        setAccessToken(accessToken);

        return {
            values: {},
            api: response.data,
        } as SignInStateAttributes;
    } catch (error) {
        if (isAxiosError<SignInResponse>(error) && error.response?.data) {
            return ({
                values: rawData,
                api: error.response.data,
            } as SignInStateAttributes);
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            }
        } as SignInStateAttributes;
    }
}
