import { FC } from 'react';

import PostCard from '@features/post/components/PostCard';
import { PostAttributes } from '@features/post/types';
import { Bookmark } from 'lucide-react';

interface PostsListProps {
    data: PostAttributes[];
}

const PostsList: FC<PostsListProps> = ({ data }) => {
    if (data.length === 0) {
        return (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-lg border border bg-card p-8 text-center animate-in fade-in-50">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                    <Bookmark className="h-6 w-6 text-muted-foreground" />
                </div>

                <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    No favorite posts yet
                </h3>

                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    You haven&#39;t added any posts to your favorites yet. Save
                    posts you want to revisit later.
                </p>
            </div>
        );
    }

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
                        likesCount={post.likesCount}
                        commentsCount={post.commentsCount}
                        createdAt={post.createdAt}
                        isLiked={post.isLiked}
                    />
                ))}
        </div>
    );
};

export default PostsList;
