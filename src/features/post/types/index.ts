export interface PostAttributes {
    id: string;

    title: string;
    description: string;
    content: string;

    slug: string;

    author: {
        name: string;
    };

    createdAt: string;
    updatedAt: string;
}

export type PostCardAttributes = Omit<PostAttributes, 'id' | 'updatedAt' | 'content'>