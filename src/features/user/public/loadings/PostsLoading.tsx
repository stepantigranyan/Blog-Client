'use client';

import PostItemLoading from '@features/post/loadings/PostItemLoading';

const PostsLoading = () => {
    return (
            <div className="grid gap-3 border rounded-md p-5 max-h-150">
                {Array.from({ length: 7 }).map((_, index) => (
                    <PostItemLoading key={index} />
                ))}
            </div>
    );
};

export default PostsLoading;
