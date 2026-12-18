import { ApiResponse } from '@/types';

export interface PostsSearchParams {
    page?: string;
    limit?: number;
    sort?: string;
    content?: string;
}

export interface PostLikesAttributes {
    userId: string;
    postId: never;
}

export interface PostAttributes {
    id: string;

    title: string;
    description: string;
    content: string;

    slug: string;

    author: {
        id: string;
        username: string;
    };

    likes: PostLikesAttributes[];

    userId: string;

    createdAt: string;
    updatedAt: string;
}

export type PostCardAttributes = Omit<
    PostAttributes,
    'updatedAt' | 'content' | 'userId'
>;

export interface AllPostsAttributes {
    rows: PostAttributes[];
    count: number;
}

export type AllPostsResponse = ApiResponse<AllPostsAttributes, never>;
export type OnePostResponse = ApiResponse<PostAttributes, never>;
export type DeletedPostResponse = ApiResponse<never, never>;

export interface PostCreationAttributes {
    title: string;
    description: string;
    content: string;
}

export type PostCreationAttributesErrors = Partial<PostCreationAttributes>;
