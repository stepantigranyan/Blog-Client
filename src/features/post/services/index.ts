import { api } from '@/http';

import {
    AllPostsResponse,
    CommentResponse,
    CommentsResponse,
    CommentWithAuthorAttributes,
    DeletedPostResponse,
    LikedPostResponse,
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
            values: rawData,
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
    slug: string
) => {
    const title = form.get('title') as string;
    const description = form.get('description') as string;
    const content = form.get('content') as string;

    const rawData = { title, description, content };

    try {
        const response = await api.put<OnePostResponse>(
            `/post/${slug}`,
            rawData,
            {
                withCredentials: true,
            }
        );

        return {
            values: rawData,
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

export const deletePost = async (slug: string) => {
    try {
        return await api.delete<DeletedPostResponse>(`/post/${slug}`);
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

export const likePost = async (postId: string) => {
    try {
        await api.post(
            `/post/like`,
            {
                postId: postId,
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

export const removeLikePost = async (postId: string) => {
    try {
        await api.post(
            `/post/removeLike`,
            {
                postId: postId,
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

export const getLikedPosts = async (currentPage: number) => {
    try {
        const response = await api.get<LikedPostResponse>(`/post/liked`, {
            params: {
                offset: (currentPage - 1) * 4,
            },
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        return null;
    }
};

export const getComments = async (postId: string, offset: number) => {
    try {
        const response = await api.get<CommentsResponse>(`/comment/${postId}`, {
            params: {
                offset,
            },
        });

        return response.data;
    } catch (error) {
        return null;
    }
};

export const writeComment = async (
    content: string,
    postId: string,
    parentId?: string
) => {
    try {
        const response = await api.post<CommentResponse>(
            `/comment`,
            {
                content: content,
                postId,
                parentId,
            },
            { withCredentials: true }
        );

        return response.data;
    } catch (error) {
        return null;
    }
};

export const editComment = async (content: string, commentId: string) => {
    try {
        const response = await api.put<CommentResponse>(
            `/comment/${commentId}`,
            {
                content,
            },
            { withCredentials: true }
        );

        return response.data;
    } catch (error) {
        return null;
    }
};

export const deleteComment = async (id: string) => {
    try {
        await api.delete(`/comment/${id}`, { withCredentials: true });
    } catch (error) {
        return null;
    }
};

export const checkLike = async (postId: string) => {
    try {
        const { data } = await api.get(`/post/checkLike/${postId}`, {
            withCredentials: true,
        });
        return data.data as boolean;
    } catch (error) {
        return false;
    }
};

export const getReplies = async (postId: string, offset: number) => {
    try {
        const { data } = await api.get<CommentsResponse>(
            `/comment/replies/${postId}`,
            {
                params: {
                    offset,
                },
            }
        );

        return data;
    } catch (error) {
        return null;
    }
};
