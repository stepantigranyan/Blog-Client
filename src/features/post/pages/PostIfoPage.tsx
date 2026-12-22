import { FC } from 'react';

import PostInfo from '@features/post/components/PostInfo';
import { getOnePost } from '@features/post/services';

import { notFound } from 'next/navigation';

interface PostInfoPageProps {
    slug: string;
}

const PostIfoPage: FC<PostInfoPageProps> = async ({ slug }) => {
    const data = await getOnePost(slug);

    console.log(data);

    if (!data) {
        notFound();
    }

    return <PostInfo post={data} />;
};

export default PostIfoPage;
