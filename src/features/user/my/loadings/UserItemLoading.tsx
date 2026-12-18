import { Item, ItemContent, ItemMedia } from '@/components/ui/item';
import { Skeleton } from '@/components/ui/skeleton';

const UserItemSkeleton = () => {
    return (
        <Item variant="outline" className="py-3">
            <ItemMedia>
                <Skeleton className="size-10 rounded-full" />
            </ItemMedia>

            <ItemContent className="min-w-0 space-y-1.5">
                <Skeleton className="h-4 w-28" />

                <div className="flex items-center gap-1.5">
                    <Skeleton className="size-3.5 shrink-0 rounded-sm" />
                    <Skeleton className="h-3.5 w-44" />
                </div>
            </ItemContent>
        </Item>
    );
};

export default UserItemSkeleton;
