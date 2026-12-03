import {ApiResponse} from "@/types";

export interface PostsSearchParams {
    page?: string;
    limit?: number;
    sort?: string;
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

    createdAt: string;
    updatedAt: string;
}

export type PostCardAttributes = Omit<
    PostAttributes,
    'id' | 'updatedAt' | 'content'
>;

export interface AllPostsAttributes {
    rows: PostAttributes[];
    count: number;
}

export type AllPostsResponse =  ApiResponse<AllPostsAttributes, never>;