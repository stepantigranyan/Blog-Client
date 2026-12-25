'use client';

import { useRouter } from 'next/navigation';
import { FC } from 'react';

import { PostAttributes } from '@/features/post/types';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import PostLikes from '@features/post/components/PostLikes';

import { ArrowLeft, Calendar, Clock } from 'lucide-react';

import { readingTimeMinutes } from '@features/post/utils';
import { ROUTES } from '@config/routes';
import { useAuth } from '@/context/auth.context';
import { formatToLongDate } from '@/lib/utils';

interface PostInfoProps {
    post: PostAttributes;
}

const PostInfo: FC<PostInfoProps> = ({ post }) => {
    const { user } = useAuth();
    const router = useRouter();

    const handleBack = () => {
        router.back();
    };

    const handleShowUser = () => {
        if (user?.id === post.author.id) {
            router.push(ROUTES.ACCOUNT_SETTINGS);
            return;
        }

        router.push(ROUTES.PUBLIC_ACCOUNT(post.author.username));
    };

    return (
        <main>
            <Card>
                <CardHeader className="space-y-4">
                    <div className="flex flex-col gap-3 justify-between md:items-center md:flex-row">
                        <div>
                            <Button
                                className="cursor-pointer"
                                variant="ghost"
                                size="sm"
                                onClick={handleBack}
                            >
                                <ArrowLeft className="h-4 w-4" />
                                <span className="hidden sm:block">Back</span>
                            </Button>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="secondary">Article</Badge>
                            <span className="flex items-center text-xs text-muted-foreground">
                                <Calendar className="mr-1 h-3.5 w-3.5" />
                                {formatToLongDate(post.createdAt)}
                            </span>
                            <span className="flex items-center text-xs text-muted-foreground">
                                <Clock className="mr-1 h-3.5 w-3.5" />
                                {readingTimeMinutes(post.content)} min read
                            </span>
                        </div>
                    </div>

                    <Separator />

                    <CardTitle className="text-xl font-bold tracking-tight">
                        {post.title}
                    </CardTitle>

                    <CardDescription className="text-sm leading-relaxed break-all">
                        {post.description}
                    </CardDescription>
                </CardHeader>

                <Separator />

                <CardContent className="pt-6">
                    <div className="space-y-4 whitespace-pre-line text-sm leading-7 break-all text-foreground/90">
                        {post.content}
                    </div>
                </CardContent>

                <CardFooter className="flex justify-between py-4 text-xs text-muted-foreground">
                    <PostLikes
                        likes={post.likesCount}
                        isLiked={post.isLiked}
                        postId={post.id}
                    />
                    <span>
                        Published By{' '}
                        <span
                            className="cursor-pointer transition-all duration-100 hover:border-b hover:border-b-muted-foreground"
                            onClick={handleShowUser}
                        >
                            {post.author.username}
                        </span>
                    </span>
                </CardFooter>
            </Card>
        </main>
    );
};

export default PostInfo;
