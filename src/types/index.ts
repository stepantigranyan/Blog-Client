export interface ApiResponse<TData = any, TErrors = any> {
    status: number;
    message: string;
    success: boolean;
    data?: TData;
    errors?: TErrors;
}

export type Visibility = 'all' | 'guest' | 'user';
