'use client';

import { FC } from 'react';

import { PostCardAttributes } from '@features/post/types';

import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@components/ui/card';

import { Avatar, AvatarFallback } from '@components/ui/avatar';

import { ArrowRight, Calendar, MessageSquare } from 'lucide-react';

import { ROUTES } from '@config/routes';
import { Button } from '@components/ui/button';
import Link from 'next/link';
import PostLikes from '@features/post/components/PostLikes';
import { formatToLongDate, getInitials } from '@/lib/utils';

const PostCard: FC<PostCardAttributes> = ({
    id,
    title,
    description,
    author,
    slug,
    createdAt,
    likesCount,
    commentsCount,
    isLiked,
}) => {
    return (
        <Card className="h-60 flex flex-col justify-between transition-shadow hover:shadow-md">
            <CardHeader>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                    <div className="flex gap-x-3 items-center">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <Avatar className="w-8 h-8 shrink-0">
                                <AvatarFallback className="text-xs">
                                    {getInitials(
                                        author.firstName,
                                        author.lastName
                                    )}
                                </AvatarFallback>
                            </Avatar>
                        </div>
                        <span className="text-muted-foreground font-normal text-xs">
                            <Link
                                href={ROUTES.PUBLIC_ACCOUNT(author.username)}
                                className=" font-medium text-foreground hover:underline"
                            >
                                @{author.username}
                            </Link>
                        </span>
                    </div>

                    <span className="flex items-center gap-1 text-xs">
                        <Calendar className="h-3 w-3" />
                        {formatToLongDate(createdAt)}
                    </span>
                </div>

                <CardTitle className="line-clamp-2 text-xl">
                    <Link
                        href={ROUTES.ONE_POST_PAGE(slug)}
                        className="hover:underline"
                    >
                        {title}
                    </Link>
                </CardTitle>
                <CardDescription className="line-clamp-2">
                    {description}
                </CardDescription>
            </CardHeader>

            <CardFooter>
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-x-5">
                        <PostLikes
                            likes={likesCount}
                            postId={id}
                            isLiked={isLiked}
                        />
                        <button>
                            <Link
                                href={{
                                    pathname: ROUTES.ONE_POST_PAGE(slug),
                                    hash: 'comments',
                                }}
                                className="group flex items-center gap-x-1"
                            >
                                <MessageSquare className="size-5 group-hover:fill-foreground" />
                                <span className="font-bold">
                                    {commentsCount}
                                </span>
                            </Link>
                        </button>
                    </div>
                    <Button
                        variant="secondary"
                        size="sm"
                        className="ml-auto gap-1"
                    >
                        <Link
                            className="size-full flex items-center gap-x-1"
                            href={ROUTES.ONE_POST_PAGE(slug)}
                        >
                            <span>Read post</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
};

export default PostCard;
