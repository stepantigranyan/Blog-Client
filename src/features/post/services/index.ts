import { api } from '@/http';
import {AllPostsResponse, PostsSearchParams} from '@features/post/types';

export const getAllPosts = async (searchParams: PostsSearchParams) => {
    try {
        const { data } = await api.get<AllPostsResponse>('/post');

        return data;
    } catch (error) {
        return null;
    }
};
