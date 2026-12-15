'use client';

import {useRouter, useSearchParams} from 'next/navigation';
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

import { ArrowLeft, Calendar, Clock } from 'lucide-react';

import { formatToLongDate, readingTimeMinutes } from '@features/post/utils';
import { ROUTES } from '@config/routes';
import {useAuth} from "@/context/auth.context";

interface PostInfoProps {
    post: PostAttributes;
}

const PostInfo: FC<PostInfoProps> = ({ post }) => {
    const { user} = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleBack = () => {
        const prevPage = sessionStorage.getItem('prevPage');

        if (!prevPage) {
            router.replace(`${ROUTES.ALL_POSTS_PAGE}`);
            return;
        }

        router.push(`${ROUTES.ALL_POSTS_PAGE}?${prevPage}`);
        sessionStorage.removeItem('prevPage');
    };

    const handleShowUser = () => {
        sessionStorage.setItem('prevPage', searchParams.toString());
        if (user?.id === post.author.id) {
            router.push(ROUTES.MY_ACCOUNT);
            return;
        }

        router.push(ROUTES.PUBLIC_ACCOUNT(post.author.username))
    }

    return (
        <main className="mx-auto max-w-3xl">
            <div className="mb-6"></div>

            <Card>
                <CardHeader className="space-y-4">
                    <div className=" flex items-center justify-between">
                        <div>
                            <Button
                                className="cursor-pointer"
                                variant="ghost"
                                size="sm"
                                onClick={handleBack}
                            >
                                <ArrowLeft className="h-4 w-4" />
                                <span className="hidden sm:block">
                                    Back to Posts
                                </span>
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

                    <CardDescription className="text-sm leading-relaxed">
                        {post.description}
                    </CardDescription>
                </CardHeader>

                <Separator />

                <CardContent className="pt-6">
                    <div className="space-y-4 whitespace-pre-line text-sm leading-7 text-foreground/90">
                        {post.content}
                    </div>
                </CardContent>

                <CardFooter className="flex justify-end py-4 text-xs text-muted-foreground">
                    <span>Published By{' '}
                        <span className='cursor-pointer transition-all duration-100 hover:border-b hover:border-b-muted-foreground' onClick={handleShowUser}>
                            {post.author.username}
                        </span>
                    </span>
                </CardFooter>
            </Card>
        </main>
    );
};

export default PostInfo;
