import { ApiResponse } from '@/types';
import { AuthResponse, UserAttributes } from '@features/auth/types';

export interface UserWithPostsAttributes extends UserAttributes {
    posts: {
        id: string;
        title: string;
        description: string;
        createdAt: string;
        updatedAt: string;
    }
}

export interface PublicInformationChangingAttributes {
    username: string;
    firstName: string;
    lastName: string;
}

export interface SecureInformationChangingAttributes {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

export type ChangingPublicInformationErrorAttributes =
    Partial<PublicInformationChangingAttributes>;
export type ChangingPublicInformationResponseAttributes = ApiResponse<
    AuthResponse,
    ChangingPublicInformationErrorAttributes
>;

export type ChangePasswordErrorAttributes =
    Partial<SecureInformationChangingAttributes>;
export type ChangeSecureInformationResponse = ApiResponse<
    { success: boolean; status: string; message: string },
    ChangePasswordErrorAttributes
>;

export type PublicProfileResponse = ApiResponse<UserWithPostsAttributes, never>;
