import { FC } from 'react';

import PostCard from '@features/post/components/PostCard';
import { PostAttributes } from '@features/post/types';

interface PostsListProps {
    data: PostAttributes[];
}

const PostsList: FC<PostsListProps> = ({ data }) => {
    return (
        <div className="grid grid-cols-1 grid-rows-1 gap-4 w-full sm:grid-cols-2 sm:justify-self-center">
            {data &&
                data.map((post) => (
                    <PostCard
                        key={post.id}
                        id={post.id}
                        author={post.author}
                        title={post.title}
                        description={post.description}
                        slug={post.slug}
                        likes={post.likes}
                        comments={post.comments}
                        createdAt={post.createdAt}
                    />
                ))}
        </div>
    );
};

export default PostsList;
