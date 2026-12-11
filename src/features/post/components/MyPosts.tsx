'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { deletePost, getMyPosts } from '@features/post/services';
import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/card';
import { MyPostsResponse } from '@features/post/types';

import PostItem from '@features/post/components/PostItem';
import MyPostsLoading from '@features/post/loadings/MyPostsLoading';
import MyPostsEmpty from '@features/post/empty/MyPostsEmpty';
import { Separator } from '@components/ui/separator';
import { Button } from '@components/ui/button';

import { Plus } from 'lucide-react';
import { ROUTES } from '@config/routes';

const MyPosts = () => {
    const router = useRouter();

    const [posts, setPosts] = useState<MyPostsResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        const get = async () => {
            try {
                setLoading(true);
                const posts = await getMyPosts();
                setPosts(posts);
            } catch (error) {
                setPosts(null);
            } finally {
                setLoading(false);
            }
        };
        get();
    }, []);

    const handleRemove = async (slug: string) => {
        try {
            setLoading(true);
            setPosts((prev) => ({
                ...prev!,
                data: prev?.data?.filter((post) => post.slug !== slug),
            }));
            await deletePost(slug);
        } catch (error) {
            return null;
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">My Posts</CardTitle>
                    <Button
                        className="cursor-pointer"
                        size="icon"
                        variant="outline"
                        onClick={() => router.push(ROUTES.NEW_POST_PAGE)}
                    >
                        <Plus />
                    </Button>
                </div>
            </CardHeader>

            <Separator />

            <CardContent className="space-y-4 text-sm">
                {loading || !posts ? (
                    <MyPostsLoading />
                ) : posts.data?.length === 0 ? (
                    <MyPostsEmpty />
                ) : (
                    <ul className="flex flex-col gap-y-2">
                        {posts.data?.map((post) => (
                            <PostItem
                                key={post.slug}
                                updatedAt={post.updatedAt}
                                createdAt={post.createdAt}
                                title={post.title}
                                slug={post.slug}
                                onDelete={handleRemove}
                            />
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    );
};

export default MyPosts;
