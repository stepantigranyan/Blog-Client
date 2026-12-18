import { Skeleton } from '@components/ui/skeleton';
import PostItemLoading from "@features/post/loadings/PostItemLoading";

const PostsLoading = () => {
    return (
        <section className="w-full space-y-4 grid grid-rows-[auto_1fr]">
            <div className="flex items-center gap-2">
                <Skeleton className="h-6 w-14" />
                <Skeleton className="h-5 w-8 rounded-full" />
            </div>

            <div className="grid gap-3 border rounded-md p-5 max-h-150">
                {Array.from({ length: 7 }).map((_, index) => (
                    <PostItemLoading key={index}/>
                ))}
            </div>
        </section>
    );
};

export default PostsLoading;
