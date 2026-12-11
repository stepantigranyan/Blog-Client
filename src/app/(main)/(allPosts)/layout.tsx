import { Suspense } from 'react';

import PostListSearch from '@features/post/components/PostListSearch';
import { Skeleton } from '@components/ui/skeleton';
import PostListSort from '@features/post/components/PostListSort';

const AllPostsLayout = ({ children }: LayoutProps<'/'>) => {
    return (
        <div className="flex flex-col gap-y-5">
            <Suspense
                fallback={
                    <div className="flex flex-col gap-y-2 md:items-center md:flex-row md:justify-between">
                        <Skeleton className="w-full h-8 md:w-1/3" />
                        <Skeleton className="w-25 h-8" />
                    </div>
                }
            >
                <div className="flex flex-col gap-y-2 md:items-center md:flex-row md:justify-between">
                    <PostListSearch />
                    <PostListSort />
                </div>
            </Suspense>
            <div>{children}</div>
        </div>
    );
};

export default AllPostsLayout;
