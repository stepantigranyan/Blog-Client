import { Skeleton } from '@components/ui/skeleton';
import { Card, CardContent } from '@components/ui/card';

const ProfileLoading = () => (
    <div>
        <Card className="w-full max-w-md overflow-hidden border-border/60 shadow-lg">
            <Skeleton className="h-28 w-full rounded-none" />

            <CardContent className="relative px-6 pb-6 pt-6">
                <div className="mb-6 space-y-2">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-28" />
                </div>

                <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3.5 rounded-xl border border-border/50 bg-muted/40 p-3"
                        >
                            <Skeleton className="h-9 w-9 shrink-0 rounded-lg" />

                            <div className="min-w-0 flex-1 space-y-1.5">
                                <Skeleton className="h-3 w-20" />
                                <Skeleton className="h-4 w-40" />
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    </div>
);

export default ProfileLoading;
