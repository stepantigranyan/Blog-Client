import { isAxiosError } from 'axios';
import { formatFieldErrors } from '@/lib/utils';
import { api } from '@/http';

import {
    ChangeSecureInformationResponse,
    ChangingPublicInformationResponseAttributes,
    SecureInformationChangingAttributes,
    PublicInformationChangingAttributes,
    PublicProfileResponse,
    SubscribersResponse,
} from '@features/user/types';

import {
    PublicInformationEditingShema,
    PublicInformationInputErrors,
} from '@features/user/shemas/publicInformation.editing.shema';

import { SecureInformationEditingShema } from '@features/user/shemas/secureInformation.editing.shema';
import { UserAttributes } from '@features/auth/types';

export interface ChangePublicInformationAttributes {
    values: PublicInformationChangingAttributes;
    api: ChangingPublicInformationResponseAttributes;
}

export interface ChangeSecureInformationAttributes {
    values: SecureInformationChangingAttributes;
    api: ChangeSecureInformationResponse;
}

export const changePublicInformation = async (
    prevState: ChangePublicInformationAttributes,
    formData: FormData
): Promise<ChangePublicInformationAttributes> => {
    const rawData = {
        username: formData.get('username') as string,
        firstName: formData.get('firstName') as string,
        lastName: formData.get('lastName') as string,
    };

    const parsedData = PublicInformationEditingShema.safeParse(rawData);

    if (!parsedData.success) {
        const fieldError = formatFieldErrors(
            parsedData.error
        ) as PublicInformationInputErrors;
        return {
            values: rawData,
            api: {
                success: false,
                status: 400,
                errors: fieldError,
            },
        } as ChangePublicInformationAttributes;
    }

    try {
        const response =
            await api.put<ChangingPublicInformationResponseAttributes>(
                '/user/publicInfo',
                rawData,
                {
                    withCredentials: true,
                }
            );

        return {
            values: rawData,
            api: response.data,
        } as ChangePublicInformationAttributes;
    } catch (error) {
        if (
            isAxiosError<ChangingPublicInformationResponseAttributes>(error) &&
            error.response?.data
        ) {
            return {
                values: rawData,
                api: error.response.data,
            } as ChangePublicInformationAttributes;
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            },
        } as ChangePublicInformationAttributes;
    }
};

export const changePassword = async (
    prevState: ChangeSecureInformationAttributes,
    formData: FormData
) => {
    const rawData = {
        currentPassword: formData.get('currentPassword') as string,
        newPassword: formData.get('newPassword') as string,
        confirmPassword: formData.get('confirmPassword') as string,
    };

    const parsedData = SecureInformationEditingShema.safeParse(rawData);

    if (!parsedData.success) {
        const fieldError = formatFieldErrors(
            parsedData.error
        ) as PublicInformationInputErrors;
        return {
            values: rawData,
            api: {
                success: false,
                status: 400,
                errors: fieldError,
            },
        } as ChangeSecureInformationAttributes;
    }

    try {
        const response = await api.put<ChangeSecureInformationResponse>(
            '/user/secureInfo',
            rawData,
            {
                withCredentials: true,
            }
        );

        return {
            values: {},
            api: response.data,
        } as ChangeSecureInformationAttributes;
    } catch (error) {
        if (
            isAxiosError<ChangeSecureInformationResponse>(error) &&
            error.response?.data
        ) {
            return {
                values: {},
                api: error.response.data,
            } as ChangeSecureInformationAttributes;
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            },
        } as ChangeSecureInformationAttributes;
    }
};

export const getPublicProfile = async (username: string) => {
    try {
        const response = await api.get<PublicProfileResponse>(
            `/user/${username}`
        );

        return response.data.data;
    } catch (error) {
        console.error(error);
        return null;
    }
};

export const getUserSubscribers = async (
    userId: string,
    type: 'followers' | 'followings',
    username: string
) => {
    try {
        const followers = await api.get<SubscribersResponse>(
            `/user/${type}/${userId}`,
            {
                params: {
                    username: username,
                },
            }
        );
        return followers.data.data;
    } catch (error) {
        return null;
    }
};

export const subscribe = async (followerId: string, followingId: string) => {
    try {
        await api.post(
            '/follow/subscribe',
            {
                followerId,
                followingId,
            },
            {
                withCredentials: true,
            }
        );

        return true;
    } catch (error) {
        return false;
    }
};

export const unsubscribe = async (followerId: string, followingId: string) => {
    try {
        await api.post(
            '/follow/unsubscribe',
            {
                followerId,
                followingId,
            },
            {
                withCredentials: true,
            }
        );

        return true;
    } catch (error) {
        return false;
    }
};

export const checkIsFollowing = async (userId: string) => {
    try {
        const { data } = await api.get(`/follow/checkFollow/${userId}`, {
            withCredentials: true,
        });
        return data.data as boolean;
    } catch (error) {
        return null;
    }
};
