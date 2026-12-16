import { Skeleton } from '@components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@components/ui/card';

const PostsLoading = () => {
    return (
        <section className="w-full space-y-4">
            <div className="flex items-center gap-2">
                <Skeleton className="h-6 w-14" />
                <Skeleton className="h-5 w-8 rounded-full" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, index) => (
                    <Card key={index} className="border-border/60">
                        <CardHeader className="space-y-2 pb-3">
                            <Skeleton className="h-5 w-3/4" />
                            <div className="space-y-1.5">
                                <Skeleton className="h-3.5 w-full" />
                                <Skeleton className="h-3.5 w-5/6" />
                            </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <Skeleton className="h-3.5 w-24" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
};

export default PostsLoading;
