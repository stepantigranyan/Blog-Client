import { api } from '@/http';
import { AllPostsResponse } from '@features/post/types';

export const getFollowersPosts = async (page: number) => {
    const p = page ? page : 1;
    const offset = (page - 1) * 4;

    try {
        const response = await api.get<AllPostsResponse>(`/post/followers`, {
            params: {
                page: p,
                offset,
            },
        });
        return response.data;
    } catch (error) {
        return null;
    }
};
