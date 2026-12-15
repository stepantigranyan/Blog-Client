import { ApiResponse } from '@/types';

export interface TokensAttributes {
    accessToken: string;
    refreshToken: string;
}

export interface UserAttributes {
    id: string;
    email: string;
    username: string;

    firstName: string;
    lastName: string;

    createdAt: string;
}

export interface AuthResponse {
    tokens: TokensAttributes;
    user: UserAttributes;
}

export interface SignUpAttributes {
    email: string;
    username: string;
    password: string;
    firstName: string;
    lastName: string;
    confirmPassword: string;
}

export type SignUpErrorAttributes = Partial<SignUpAttributes>;
export type SignUpResponse = ApiResponse<AuthResponse, SignUpErrorAttributes>;

export interface SignInAttributes {
    emailOrUsername: string;
    password: string;
}

export type SignInErrorAttributes = Partial<SignInAttributes>;
export type SignInResponse = ApiResponse<AuthResponse, SignInErrorAttributes>;
