import { FC } from 'react';

import PostsList from '@features/post/components/PostsList';
import PostPagination from '@features/post/pagination/PostPagination';

import { PostsSearchParams } from '@features/post/types';
import { getAllPosts } from '@features/post/services';

interface AllPostsProps {
    searchParams: Promise<PostsSearchParams>;
}

const AllPosts: FC<AllPostsProps> = async ({ searchParams }) => {
    const query = await searchParams;
    const response = await getAllPosts(query);

    if (!response) {
        return <>Error</>;
    }

    const { data, page, limit, sort } = response;
    const allPages = Math.ceil(data.data.count / limit);

    return (
        <div className="flex flex-col items-center gap-y-5">
            <PostsList data={data.data.rows} />
            <PostPagination allPages={allPages} currentPage={page} />
        </div>
    );
};

export default AllPosts;
