'use client';

import { FC } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import { PostCardAttributes } from '@features/post/types';

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@components/ui/card';

import { CalendarIcon } from 'lucide-react';

import { timeAgo } from '@features/post/utils';

import { ROUTES } from '@config/routes';
import {Button} from "@components/ui/button";
import {useAuth} from "@/context/auth.context";

const PostCard: FC<PostCardAttributes> = ({
    title,
    description,
    author,
    slug,
    createdAt,
}) => {
    const { user } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleShowInfo = () => {
        sessionStorage.setItem('prevPage', searchParams.toString());
        router.push(ROUTES.ONE_POST_PAGE(slug));
    };

    const handleShowUser = () => {
        sessionStorage.setItem('prevPage', searchParams.toString());
        if (user?.id === author.id) {
            router.push(ROUTES.MY_ACCOUNT);
            return;
        }

        router.push(ROUTES.PUBLIC_ACCOUNT(author.username))
    }

    return (
        <Card className="min-h-70 flex flex-col justify-between w-full transition-shadow hover:shadow-md">
            <div className="h-full flex flex-col justify-between">
                <CardHeader className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarIcon className="size-3.5" />
                        <span>Published {timeAgo(createdAt)}</span>
                    </div>
                    <CardTitle
                        onClick={handleShowInfo}
                        className="line-clamp-3 cursor-pointer text-xl leading-snug"
                    >
                        {title}
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <CardDescription className="line-clamp-3 text-sm text-muted-foreground">
                        {description}
                    </CardDescription>
                </CardContent>
            </div>

            <CardFooter className="border-t pt-4">
                <div className="flex items-center gap-2.5">
                    <span className="text-sm font-medium">
                        Author: <span className='cursor-pointer transition-all duration-100 hover:border-b hover:border-b-foreground' onClick={handleShowUser}>{author.username}</span>
                    </span>
                </div>
            </CardFooter>
        </Card>
    );
};

export default PostCard;
