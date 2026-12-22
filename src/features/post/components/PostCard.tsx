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

import {ArrowRight, Calendar, User} from 'lucide-react';

import {formatToLongDate} from '@features/post/utils';

import { ROUTES } from '@config/routes';
import { Button } from '@components/ui/button';
import Link from 'next/link';
import PostLikes from "@features/post/components/PostLikes";
import PostCommentsDialog from "@features/post/components/PostCommentsDialog";

const PostCard: FC<PostCardAttributes> = ({
    id,
    title,
    description,
    author,
    slug,
    createdAt,
    likes,
    comments
}) => {
    return (
        <Card className="h-60 flex flex-col justify-between transition-shadow hover:shadow-md">
            <CardHeader>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                    <Link
                        href={ROUTES.PUBLIC_ACCOUNT(author.username)}
                        className="flex items-center gap-2 font-medium text-foreground hover:underline"
                    >
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <User className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-muted-foreground font-normal text-xs">
                            @{author.username}
                        </span>
                    </Link>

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
                <div className='flex items-center justify-between w-full'>
                    <div className='flex items-center gap-x-5'>
                        <PostLikes likes={likes} postId={id}/>
                        <PostCommentsDialog comments={comments} postId={id}/>
                    </div>
                    <Button variant="secondary" size="sm" className="ml-auto gap-1">
                        <Link className='size-full flex items-center gap-x-1' href={ROUTES.ONE_POST_PAGE(slug)}>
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
