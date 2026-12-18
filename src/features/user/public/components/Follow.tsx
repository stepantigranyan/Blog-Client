'use client';

import { FC, useEffect, useState } from 'react';
import { useAuth } from '@/context/auth.context';

import { Button } from '@components/ui/button';
import {
    subscribe,
    unsubscribe,
} from '@features/user/services';

import { Skeleton } from '@components/ui/skeleton';
import { usePathname } from 'next/navigation';
import { UserAttributes } from '@features/auth/types';
import UsersPopup from '@features/user/public/components/UsersPopup';

interface FollowProps {
    personId: string;
    followers: Omit<UserAttributes, 'password'>[];
    followings: Omit<UserAttributes, 'password'>[];
}

const Follow: FC<FollowProps> = ({ personId, followers, followings }) => {
    const { user } = useAuth();
    const pathname = usePathname();
    const [loading, setLoading] = useState<boolean>(true);
    const [followed, setFollowed] = useState<boolean | null>(null);

    useEffect(() => {
        const checkFollow = async () => {
            try {
                setLoading(true);
                setFollowed(
                    user
                        ? followers.some(
                              (follow) => follow.id === user.id
                          )
                        : null
                );
            } finally {
                setLoading(false);
            }
        };

        checkFollow();
    }, [pathname, user]);

    const handleSubscribe = async (followerId: string, followingId: string) => {
        setLoading(true);
        const result = await subscribe(followerId, followingId);
        setFollowed((prev) => (result ? !prev : prev));
        setLoading(false);
    };

    const handleUnSubscribe = async (
        followerId: string,
        followingId: string
    ) => {
        setLoading(true);
        const result = await unsubscribe(followerId, followingId);
        setFollowed((prev) => (result ? !prev : prev));
        setLoading(false);
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center gap-x-5">
                <UsersPopup type="followers" users={followers} />
                <UsersPopup type="following" users={followings} />
            </div>
            {user && user.id !== personId ? (
                followed !== null ? (
                    <Button
                        disabled={loading}
                        className="cursor-pointer w-full"
                        onClick={() => {
                            if (followed) {
                                handleUnSubscribe(user.id, personId);
                            } else {
                                handleSubscribe(user.id, personId);
                            }
                        }}
                    >
                        {followed ? 'Unfollow' : 'Follow'}
                    </Button>
                ) : (
                    <Skeleton className="w-full h-8" />
                )
            ) : (
                <></>
            )}
        </div>
    );
};

export default Follow;
