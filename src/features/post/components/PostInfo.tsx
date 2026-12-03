'use client';

import { useRouter, usePathname } from 'next/navigation';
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

import { ArrowLeft, Calendar, Clock, Pencil } from 'lucide-react';


import {formatToLongDate, readingTimeMinutes} from "@features/post/utils";
import {ROUTES} from "@config/routes";

interface PostInfoProps {
    post: PostAttributes;
}

const PostInfo: FC<PostInfoProps> = ({ post }) => {
    const router = useRouter();
    const pathname = usePathname();


    const handleBack = () => {
        const prevPage = sessionStorage.getItem('prevPage');

        if (!prevPage) {
            router.replace(`${ROUTES.LANDING_PAGE}`);
            return;
        }

        router.push(`${ROUTES.LANDING_PAGE}?${prevPage}`);
        sessionStorage.removeItem('prevPage');
    };

    return (
        <main className="mx-auto max-w-3xl">
            <div className="mb-6 flex items-center justify-between">
                <Button
                    className="cursor-pointer"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleBack()}
                >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="hidden sm:block">Back to Posts</span>
                </Button>

                <div className="flex items-center gap-1">
                    <Button
                        className="cursor-pointer"
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`${pathname}/edit`)}
                    >
                        <Pencil className="h-4 w-4" />
                        <span className="hidden sm:block">Edit Post</span>
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader className="space-y-4">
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
                    <span>Published By {post.author.username}</span>
                </CardFooter>
            </Card>
        </main>
    );
};

export default PostInfo;
