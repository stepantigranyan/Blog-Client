'use client';

import { FC, useEffect, useState } from 'react';
import { useAuth } from '@/context/auth.context';

import { Button } from '@components/ui/button';
import { subscribe, unsubscribe } from '@features/user/services';

import { Skeleton } from '@components/ui/skeleton';

import UsersPopup from '@features/user/public/components/UsersPopup';

import { checkIsFollowing } from '@features/user/services';

interface FollowProps {
    personId: string;
    followers: number;
    followings: number;
}

const Follow: FC<FollowProps> = ({ personId, followers, followings }) => {
    const { user } = useAuth();
    const [loading, setLoading] = useState<boolean>(true);
    const [followed, setFollowed] = useState<boolean | null>(null);

    const [openFollowers, setOpenFollowers] = useState<boolean>(false);
    const [openFollowings, setOpenFollowings] = useState<boolean>(false);

    const [followersCount, setFollowersCount] = useState<number>(followers);

    useEffect(() => {}, []);

    useEffect(() => {
        const checkFollow = async () => {
            try {
                setLoading(true);
                const result = await checkIsFollowing(personId);
                setFollowed(result);
            } finally {
                setLoading(false);
            }
        };

        checkFollow();
    }, [personId, user]);

    const handleSubscribe = async (followerId: string, followingId: string) => {
        setLoading(true);
        const result = await subscribe(followerId, followingId);
        setFollowersCount((prev) => (result ? prev + 1 : prev));
        setFollowed((prev) => (result ? !prev : prev));
        setLoading(false);
    };

    const handleUnSubscribe = async (
        followerId: string,
        followingId: string
    ) => {
        setLoading(true);
        const result = await unsubscribe(followerId, followingId);
        setFollowersCount((prev) => (result ? prev - 1 : prev));
        setFollowed((prev) => (result ? !prev : prev));
        setLoading(false);
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center gap-x-5">
                <UsersPopup
                    open={openFollowers}
                    setOpen={setOpenFollowers}
                    type="followers"
                    count={followersCount}
                    userId={personId}
                />
                <UsersPopup
                    open={openFollowings}
                    setOpen={setOpenFollowings}
                    type="followings"
                    count={followings}
                    userId={personId}
                />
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
