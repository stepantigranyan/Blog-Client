'use client';

import { FC, useState } from 'react';

import PostItem from '@features/post/components/PostItem';
import PostsLoading from '@features/user/public/loadings/PostsLoading';

import { Card, CardContent } from '@components/ui/card';
import { Badge } from '@components/ui/badge';
import { ScrollArea } from '@components/ui/scroll-area';

import { FileText } from 'lucide-react';

import { PostAttributes } from '@features/post/types';

import { deletePost } from '@features/post/services';
import { useAuth } from '@/context/auth.context';

interface UserPostsProps {
    posts: PostAttributes[];
    personId: string;
}

const Posts: FC<UserPostsProps> = ({ posts, personId }) => {
    const { user } = useAuth();
    const [existingPosts, setExistingPosts] = useState<PostAttributes[]>(posts);
    const [loading, setLoading] = useState<boolean>(false);

    const handleRemove = async (slug: string) => {
        try {
            setLoading(true);
            await deletePost(slug);
            setExistingPosts((prev) =>
                prev.filter((post) => post.slug !== slug)
            );
        } catch (error) {
            return null;
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="w-full space-y-4 grid grid-rows-[auto_1fr]">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold tracking-tight">Posts</h3>
                    <Badge
                        variant="secondary"
                        className="rounded-full px-2.5 text-xs"
                    >
                        {existingPosts.length}
                    </Badge>
                </div>
            </div>

            {loading ? (
                <PostsLoading />
            ) : existingPosts.length === 0 ? (
                <Card className="border-dashed border-border/60 bg-muted/20 shadow-lg">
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
                <ScrollArea className="max-h-150 border p-5 rounded-lg shadow-lg">
                    <div className="grid gap-3">
                        {existingPosts.map((post) => (
                            <PostItem
                                key={post.id}
                                title={post.title}
                                createdAt={post.createdAt}
                                updatedAt={post.updatedAt}
                                slug={post.slug}
                                onDelete={
                                    personId === user?.id
                                        ? handleRemove
                                        : undefined
                                }
                            />
                        ))}
                    </div>
                </ScrollArea>
            )}
        </section>
    );
};

export default Posts;
