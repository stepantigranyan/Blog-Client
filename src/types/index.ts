export interface ApiResponse<TData, TErrors> {
    status: number;
    message: string;
    success: boolean;
    data?: TData;
    errors?: TErrors;
}

export interface TokensAttributes {
    accessToken: string;
    refreshToken: string;
}