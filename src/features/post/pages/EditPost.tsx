import { FC } from 'react';

import PostForm from '@features/post/components/PostForm';

import { getOnePost } from '@features/post/services';
import {notFound} from "next/navigation";

interface PostInfoPageProps {
    slug: string;
}

const EditPost: FC<PostInfoPageProps> = async ({ slug }) => {
    const data = await getOnePost(slug);

    if (!data) {
        notFound()
    }

    const rows = {
        title: data.title,
        description: data.description,
        content: data.content,
    };

    return (
        <PostForm initialData={rows} id={data.id} />
    );
};

export default EditPost;
