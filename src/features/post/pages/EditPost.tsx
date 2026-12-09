'use client';

import { FC } from 'react';

import { useAuth } from '@/context/auth.context';

import PostForm from '@features/post/components/PostForm';

import { PostAttributes, PostCreationAttributes } from '@features/post/types';
import NoEditAccessPost from '@features/post/noAccess/NoAccessEditPost';

interface PostInfoPageProps {
    editingData: PostAttributes;
    slug: string;
}

const EditPost: FC<PostInfoPageProps> = ({ editingData, slug }) => {
    const { user } = useAuth();

    if (!user || user.id !== editingData.userId) {
        return <NoEditAccessPost />;
    }

    const rows = {
        title: editingData.title,
        description: editingData.description,
        content: editingData.content,
    } as PostCreationAttributes;

    return <PostForm initialData={rows} slug={slug} />;
};

export default EditPost;
