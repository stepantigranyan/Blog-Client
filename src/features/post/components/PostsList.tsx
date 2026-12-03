import { FC } from 'react';
import { PostsSearchParams } from '@features/post/types';

import { getAllPosts } from '@features/post/services';

import PostCard from '@features/post/components/PostCard';

const PostsList: FC<PostsSearchParams> = async ({ page, limit, sort }) => {
    const data = await getAllPosts({ page, limit, sort });

    if (!data) {
        return <h1>Error</h1>
    }

    if (data.data!.count === 0) {
        return <h1>No Posts</h1>
    }

    return (
        <div className="grid grid-cols-1 gap-4 w-full sm:grid-cols-2 sm:justify-self-center lg:grid-cols-3 xl:grid-cols-4">
            {data.data!.rows &&
                data.data!.rows.map((post) => (
                    <PostCard
                        key={post.id}
                        author={post.author}
                        title={post.title}
                        description={post.description}
                        slug={post.slug}
                        createdAt={post.createdAt}
                    />
                ))}
        </div>
    );
};

export default PostsList;
