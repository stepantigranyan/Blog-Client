import { FC } from 'react';

import PostsList from '@features/post/components/PostsList';
import PostPagination from '@features/post/pagination/PostPagination';

import { PostsSearchParams } from '@features/post/types';
import { getAllPosts } from '@features/post/services';
import AllPostsEmpty from '@features/post/empty/AllPostsEmpty';
import { notFound } from 'next/navigation';

interface AllPostsProps {
    searchParams: Promise<PostsSearchParams>;
}

const AllPosts: FC<AllPostsProps> = async ({ searchParams }) => {
    const query = await searchParams;
    const response = await getAllPosts(query);

    if (!response) {
        notFound();
    }

    const { data, page, limit } = response;

    if (data.data?.rows.length === 0) {
        return <AllPostsEmpty content={query.content ?? ''} />;
    }

    const allPages = Math.ceil(data.data!.count / limit);

    return (
        <div className="flex flex-col items-center gap-y-5">
            <PostsList data={data.data!.rows} />
            {allPages > 1 && (
                <PostPagination allPages={allPages} currentPage={page} />
            )}
        </div>
    );
};

export default AllPosts;
