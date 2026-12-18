import { ApiResponse } from '@/types';
import { AuthResponse, UserAttributes } from '@features/auth/types';
import { PostAttributes } from '@features/post/types';
import { strict } from 'node:assert';

export interface UserWithPostsAttributes extends Omit<
    UserAttributes,
    'password'
> {
    posts: PostAttributes[];
    followers: Omit<UserAttributes, 'password'>[];
    followings: Omit<UserAttributes, 'password'>[];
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

export interface Follows {
    followerId: string;
    followingId: string;
    createdAt: string;
    updatedAt: string;
}

export type FollowsResponse = ApiResponse<Follows[], never>;

export type SubscribersResponse = ApiResponse<
    Omit<UserAttributes, 'password'>[],
    never
>;
