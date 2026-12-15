import { FC, Suspense } from 'react';

import { PostsSearchParams } from '@features/post/types';

import AllPosts from '@features/post/pages/AllPosts';
import PostsListLoading from '@features/post/loadings/PostsListLoading';

interface PostsPageProps {
    searchParams: Promise<PostsSearchParams>;
}

const AllPostsPage: FC<PostsPageProps> = async ({ searchParams }) => {
    return (
        <>
            <Suspense
                key={JSON.stringify(await searchParams)}
                fallback={<PostsListLoading />}
            >
                <AllPosts searchParams={searchParams} />
            </Suspense>
        </>
    );
};

export default AllPostsPage;
