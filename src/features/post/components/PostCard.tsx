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

import {timeAgo} from '@features/post/utils';

import { ROUTES } from '@config/routes';
import { Button } from '@components/ui/button';
import Link from 'next/link';

const PostCard: FC<PostCardAttributes> = ({
    title,
    description,
    author,
    slug,
    createdAt,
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
                        {timeAgo(createdAt)}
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
                <Button variant="secondary" size="sm" className="ml-auto gap-1">
                    <Link href={ROUTES.ONE_POST_PAGE(slug)}>
                        Read post{' '}
                    </Link>
                    <ArrowRight className="h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    );
};

export default PostCard;
