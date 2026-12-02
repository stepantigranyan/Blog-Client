import { ApiResponse, TokensAttributes } from "@/types";

export interface SignUpAttributes {
    email: string;
    username: string;
    password: string;
    confirmPassword: string;
}

export type SignUpErrorAttributes = Partial<SignUpAttributes>;
export type SignUpResponse = ApiResponse<TokensAttributes, SignUpErrorAttributes>;

export interface SignInAttributes {
    email: string;
    password: string;
}

export type SignInErrorAttributes = Partial<SignInAttributes>;
export type SignInResponse = ApiResponse<TokensAttributes, SignInAttributes>;