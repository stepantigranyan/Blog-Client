import {Suspense} from "react";

import PostListSearch from "@features/post/components/PostListSearch";
import {Skeleton} from "@components/ui/skeleton";

const AllPostsLayout = ({ children }: LayoutProps<'/'>) => {
    return (
        <div className='flex flex-col gap-y-5'>
            <Suspense fallback={<Skeleton className='w-1/3 h-8' />}>
                <PostListSearch />
            </Suspense>
            <div>
                {children}
            </div>
        </div>
    )
};

export default AllPostsLayout;