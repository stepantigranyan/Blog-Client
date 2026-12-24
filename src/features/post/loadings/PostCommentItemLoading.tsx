import { Skeleton } from '@components/ui/skeleton';

const PostCommentItemComponent = () => (
    <div className="flex gap-3 p-3">
        <Skeleton className="h-8 w-8 shrink-0 rounded-full" />

        <div className="flex-1 space-y-1.5">
            <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3.5 w-20" />
                <span className="text-xs text-muted-foreground">•</span>
                <Skeleton className="h-3.5 w-24" />
            </div>

            <div className="space-y-1.5 pt-0.5">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
            </div>

            <div className="flex items-center gap-x-1 pt-1">
                <Skeleton className="h-7 w-16 rounded-md" />
            </div>
        </div>
    </div>
);

export default PostCommentItemComponent;
