'use client';

import { FC, useEffect, useState } from 'react';
import { useAuth } from '@/context/auth.context';

import { Button } from '@components/ui/button';
import {getUserFollowings, subscribe, unsubscribe} from '@features/user/services';
import { Follows } from '@features/user/types';
import { Skeleton } from '@components/ui/skeleton';
import {usePathname} from "next/navigation";

interface FollowProps {
    personId: string;
    followers: number;
    followings: number;
}

const Follow: FC<FollowProps> = ({personId, followers, followings}) => {
    const { user } = useAuth();
    const pathname = usePathname()
    const [loading, setLoading] = useState<boolean>(true);
    const [following, setFollowing] = useState<Follows[] | null>(null);
    const [followed, setFollowed] = useState<boolean | null>(null);

    useEffect(() => {
        const checkFollow = async () => {
            try {
                setLoading(true);

                const followings = (await getUserFollowings(user!.id))!;

                setFollowed(user ? followings.data!.some((follow) => follow.followingId === personId) : null);
                setFollowing(followings.data!);
            } catch (error) {
                setFollowing(null);
            } finally {
                setLoading(false);
            }
        };

        checkFollow();
    }, [pathname, user]);

    const handleSubscribe = async (followerId: string, followingId: string) => {
        setLoading(true);
        const result = await subscribe(followerId, followingId);
        setFollowed((prev) => result ? !prev : prev);
        setLoading(false);
    }

    const handleUnSubscribe = async (followerId: string, followingId: string) => {
        setLoading(true);
        const result = await unsubscribe(followerId, followingId);
        setFollowed((prev) => result ? !prev : prev);
        setLoading(false);
    }

    return (
        <div className='flex flex-col gap-4'>
            <div className='flex items-center gap-x-5'>
                <div className='flex flex-col'>
                    <span className='font-bold'>Followers</span>
                    <span className='font-bold'>{followers}</span>
                </div>
                <div className='flex flex-col'>
                    <span className='font-bold'>Followings</span>
                    <span className='font-bold'>{followings}</span>
                </div>
            </div>
            {user && following ? (
                <Button disabled={loading} className="cursor-pointer w-full" onClick={() => {
                    if (followed) {
                        handleUnSubscribe(user.id, personId)
                    } else {
                        handleSubscribe(user.id, personId)
                    }
                }}>
                    {
                        followed
                        ? 'Unfollow'
                        : 'Follow'
                    }
                </Button>
            ) : (
                <Skeleton className="w-full h-8" />
            )}
        </div>
    );
};

export default Follow;
