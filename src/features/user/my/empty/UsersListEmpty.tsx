import { FC } from 'react';
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@/components/ui/empty';

import { SearchX } from 'lucide-react';

interface UsersListEmptyProps {
    username: string;
    type: 'followers' | 'followings';
}

const UsersListEmpty: FC<UsersListEmptyProps> = ({ username, type }) => (
    <div>
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <SearchX className="h-6 w-6" />
                </EmptyMedia>
                <EmptyTitle>No matching users found</EmptyTitle>
                <EmptyDescription>
                    {username ? (
                        <>
                            We couldn&apos;t find any users matching{' '}
                            <span className="font-medium text-foreground">
                                &ldquo;{username}&rdquo;
                            </span>
                            . Try adjusting your search or filters.
                        </>
                    ) : type === 'followings' ? (
                        "You don't have any followers right now. Share your posts and profile to connect with others."
                    ) : (
                        "You aren't following anyone right now. Find people to follow to see their latest posts here"
                    )}
                </EmptyDescription>
            </EmptyHeader>
        </Empty>
    </div>
);

export default UsersListEmpty;
