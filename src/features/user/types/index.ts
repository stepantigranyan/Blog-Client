import { ApiResponse } from '@/types';
import { AuthResponse, SignUpAttributes } from '@features/auth/types';

export interface UsernameChangingAttributes {
    username: string;
}

export interface PasswordChangingAttributes {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

export type ChangeUsernameErrorAttributes = Partial<UsernameChangingAttributes>;
export type ChangeUsernameResponse = ApiResponse<
    AuthResponse,
    ChangeUsernameErrorAttributes
>;

export type ChangePasswordErrorAttributes = Partial<PasswordChangingAttributes>;
export type ChangePasswordResponse = ApiResponse<
    { success: boolean; status: string; message: string },
    ChangePasswordErrorAttributes
>;
