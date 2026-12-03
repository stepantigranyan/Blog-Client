import { FC, Suspense } from 'react';

import { PostsSearchParams } from '@features/post/types';
import PostsList from '@features/post/components/PostsList';

interface PostsPageProps {
    searchParams: Promise<PostsSearchParams>;
}

const AllPostsPage: FC<PostsPageProps> = async ({ searchParams }) => {
    const { page, limit, sort } = await searchParams;

    return (
        <>
            <Suspense fallback={null}>
                <PostsList page={page} limit={limit} sort={sort} />
            </Suspense>
        </>
    );
};

export default AllPostsPage;
