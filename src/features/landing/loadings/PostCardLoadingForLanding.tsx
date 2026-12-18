import { Card, CardFooter, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const PostCardSkeletonForLanding = () => {
    return (
        <Card className="flex flex-col justify-between">
            <CardHeader>
                <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-6 w-6 rounded-full" />
                        <Skeleton className="h-3.5 w-24" />
                    </div>

                    <div className="flex items-center gap-1">
                        <Skeleton className="h-3 w-3 rounded-sm" />
                        <Skeleton className="h-3.5 w-20" />
                    </div>
                </div>

                <div className="space-y-1.5 pt-1">
                    <Skeleton className="h-6 w-4/5" />
                    <Skeleton className="h-6 w-3/5" />
                </div>

                <div className="space-y-1.5 pt-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                </div>
            </CardHeader>

            <CardFooter>
                <Skeleton className="ml-auto h-8 w-24 rounded-md" />
            </CardFooter>
        </Card>
    );
};

export default PostCardSkeletonForLanding;
