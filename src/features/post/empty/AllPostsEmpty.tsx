import { FC } from 'react';
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@/components/ui/empty';

import { SearchX } from 'lucide-react';

interface AllPostsEmptyProps {
    content: string;
}

const AllPostsEmpty: FC<AllPostsEmptyProps> = ({ content }) => (
    <div className="my-20">
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <SearchX className="h-6 w-6" />
                </EmptyMedia>
                <EmptyTitle>No matching posts found</EmptyTitle>
                <EmptyDescription>
                    {content ? (
                        <>
                            We couldn&apos;t find any articles matching{' '}
                            <span className="font-medium text-foreground">
                                &ldquo;{content}&rdquo;
                            </span>
                            . Try adjusting your search or filters.
                        </>
                    ) : (
                        "We couldn't find any articles matching your current filters. Try clearing them to see all posts."
                    )}
                </EmptyDescription>
            </EmptyHeader>
        </Empty>
    </div>
);

export default AllPostsEmpty;
