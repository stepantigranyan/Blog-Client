'use client';
import { FC } from 'react';

import Link from 'next/link';
import { Calendar, FileText, ArrowUpRight } from 'lucide-react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@components/ui/card';
import { Badge } from '@components/ui/badge';

import { PostAttributes } from '@features/post/types';
import { formatToLongDate } from '@features/post/utils';
import { ROUTES } from '@config/routes';

interface UserPostsProps {
    posts: PostAttributes[];
}

const Posts: FC<UserPostsProps> = ({ posts }) => {
    return (
        <section className="w-full space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold tracking-tight">Posts</h3>
                    <Badge
                        variant="secondary"
                        className="rounded-full px-2.5 text-xs"
                    >
                        {posts.length}
                    </Badge>
                </div>
            </div>

            {posts.length === 0 ? (
                <Card className="border-dashed border-border/60 bg-muted/20">
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-background text-muted-foreground shadow-xs">
                            <FileText className="h-5 w-5" />
                        </div>
                        <p className="text-sm font-semibold">No posts yet</p>
                        <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                            This user hasn&apos;t published any posts yet. Check
                            back later!
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                    {posts.map((post) => (
                        <Link
                            key={post.id}
                            href={ROUTES.ONE_POST_PAGE(post.slug)}
                            className="group block focus:outline-none"
                        >
                            <Card className="flex h-full flex-col justify-between border-border/60 transition-all duration-200 hover:border-primary/40 hover:bg-muted/30 hover:shadow-md group-focus-visible:ring-2 group-focus-visible:ring-ring">
                                <CardHeader className="space-y-1.5 pb-3">
                                    <div className="flex items-start justify-between gap-2">
                                        <CardTitle className="line-clamp-1 text-base font-bold tracking-tight transition-colors group-hover:text-primary">
                                            {post.title}
                                        </CardTitle>
                                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:opacity-100" />
                                    </div>
                                    <CardDescription className="line-clamp-2 text-sm leading-relaxed">
                                        {post.description}
                                    </CardDescription>
                                </CardHeader>

                                <CardContent className="pt-0">
                                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                        <Calendar className="h-3.5 w-3.5" />
                                        <span>
                                            {formatToLongDate(post.createdAt)}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </section>
    );
};

export default Posts;
