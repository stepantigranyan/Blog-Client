import { ApiResponse } from '@/types';
import { UserAttributes } from '@features/auth/types';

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

export interface CommentAttributes {
    id: string;

    userId: string;
    postId: string;
    content: string;

    createdAt: string;
    updatedAt: string;
}

export interface CommentWithAuthorAttributes extends CommentAttributes {
    author: UserAttributes;
    repliesCount: number;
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
        firstName: string;
        lastName: string;
    };

    commentsCount: number;

    likesCount: number;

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
export type LikedPostResponse = ApiResponse<
    { rows: { post: PostAttributes }[]; count: number },
    never
>;
export type CommentsResponse = ApiResponse<
    { rows: CommentWithAuthorAttributes[]; count: number },
    never
>;
export type CommentResponse = ApiResponse<CommentWithAuthorAttributes, never>;

export interface PostCreationAttributes {
    title: string;
    description: string;
    content: string;
}

export type PostCreationAttributesErrors = Partial<PostCreationAttributes>;
