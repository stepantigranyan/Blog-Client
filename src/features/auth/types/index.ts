import { ApiResponse } from '@/types';

export interface TokensAttributes {
    accessToken: string;
    refreshToken: string;
}

export interface UserAttributes {
    id: string;
    email: string;
    username: string;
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
    confirmPassword: string;
}

export type SignUpErrorAttributes = Partial<SignUpAttributes>;
export type SignUpResponse = ApiResponse<AuthResponse, SignUpErrorAttributes>;

export interface SignInAttributes {
    email: string;
    password: string;
}

export type SignInErrorAttributes = Partial<SignInAttributes>;
export type SignInResponse = ApiResponse<AuthResponse, SignInErrorAttributes>;
