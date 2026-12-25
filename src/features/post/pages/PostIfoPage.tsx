import { FC } from 'react';

import PostInfo from '@features/post/components/PostInfo';
import { getOnePost } from '@features/post/services';

import { notFound } from 'next/navigation';
import PostComments from '@features/post/components/PostComments';

interface PostInfoPageProps {
    slug: string;
}

const PostIfoPage: FC<PostInfoPageProps> = async ({ slug }) => {
    const data = await getOnePost(slug);

    if (!data) {
        notFound();
    }

    console.log(data);

    return (
        <div className="space-y-20">
            <section id="info">
                <PostInfo post={data} />
            </section>
            <section id="comments">
                <PostComments postId={data.id} />
            </section>
        </div>
    );
};

export default PostIfoPage;
