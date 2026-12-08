import { api } from '@/http';
import {
    AllPostsResponse,
    DeletedPostResponse,
    MyPostsResponse,
    OnePostResponse,
    PostCreationAttributes,
    PostsSearchParams,
} from '@features/post/types';
import { isAxiosError } from 'axios';

export interface CreatePostAttributes {
    values: PostCreationAttributes;
    api: OnePostResponse;
}

export const getAllPosts = async (query: PostsSearchParams) => {
    try {
        const page = query.page ? Number(query.page) : 1;
        const limit = query.limit ? Number(query.limit) : 8;
        const sort = query.sort ?? 'DESC';
        const content = query.content ?? '';

        const offset = (page - 1) * limit;

        const { data } = await api.get<AllPostsResponse>('/post', {
            params: {
                offset,
                limit,
                sort,
                content,
            },
        });

        return {
            data,
            page,
            limit,
            sort,
        };
    } catch (error) {

        console.error(error);

        return null;
    }
};

export const getOnePost = async (slug: string) => {
    try {
        const post = await api.get<OnePostResponse>(`/post/${slug}`);
        return post.data.data;
    } catch (error) {
        return null;
    }
};

export const createPost = async (
    prevState: CreatePostAttributes,
    form: FormData
) => {
    const title = form.get('title') as string;
    const description = form.get('description') as string;
    const content = form.get('content') as string;

    const rawData = { title, description, content };

    try {
        const response = await api.post<OnePostResponse>('/post', rawData, {
            withCredentials: true,
        });

        return {
            values: {},
            api: response.data,
        } as CreatePostAttributes;
    } catch (error) {
        if (isAxiosError<OnePostResponse>(error) && error.response?.data) {
            return {
                values: rawData,
                api: error.response.data,
            } as CreatePostAttributes;
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            },
        } as CreatePostAttributes;
    }
};

export const editPost = async (
    prevState: CreatePostAttributes,
    form: FormData,
    id: string
) => {
    const title = form.get('title') as string;
    const description = form.get('description') as string;
    const content = form.get('content') as string;

    const rawData = { title, description, content };

    try {
        const response = await api.put<OnePostResponse>(
            `/post/${id}`,
            rawData,
            {
                withCredentials: true,
            }
        );

        return {
            values: {},
            api: response.data,
        } as CreatePostAttributes;
    } catch (error) {
        if (isAxiosError<OnePostResponse>(error) && error.response?.data) {
            return {
                values: rawData,
                api: error.response.data,
            } as CreatePostAttributes;
        }

        return {
            values: rawData,
            api: {
                success: false,
                status: 500,
                message: 'Internal Server Error',
            },
        } as CreatePostAttributes;
    }
};

export const getMyPosts = async () => {
    const response = await api.get<MyPostsResponse>('/post/my');

    return response.data;
};

export const deletePost = async (id: string) => {
    try {
        const response = await api.delete<DeletedPostResponse>(`/post/${id}`);

        return response;
    } catch (error) {
        if (isAxiosError<DeletedPostResponse>(error)) {
            return error.response!;
        }

        return {
            success: false,
            status: 500,
            message: 'Internal Server Error',
        };
    }
};
