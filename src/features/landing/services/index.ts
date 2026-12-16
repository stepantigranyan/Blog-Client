import { api } from '@/http';
import { AllPostsResponse } from '@features/post/types';

export const getFollowersPosts = async () => {
    try {
        const response = await api.get<AllPostsResponse>(`/post/followers`);
        return response.data;
    } catch (error) {
        return null;
    }
};
