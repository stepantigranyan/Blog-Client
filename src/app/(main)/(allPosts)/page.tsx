import { FC, Suspense } from 'react';

import { PostsSearchParams } from '@features/post/types';

import AllPosts from '@features/post/pages/AllPosts';

interface PostsPageProps {
    searchParams: Promise<PostsSearchParams>;
}

const AllPostsPage: FC<PostsPageProps> = async ({ searchParams }) => {
    return (
        <>
            <Suspense fallback={null}>
                <AllPosts searchParams={searchParams} />
            </Suspense>
        </>
    );
};

export default AllPostsPage;
