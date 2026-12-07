'use client';

import { useEffect, useState } from 'react';

import {deletePost, getMyPosts} from "@features/post/services";
import { Card, CardContent, CardHeader, CardTitle } from "@components/ui/card";
import { MyPostsResponse } from "@features/post/types";

import PostItem from "@features/post/components/PostItem";

interface MyPostsProps {
    userId: string
}

const MyPosts = () => {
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

    if (!posts) {
        return <>Error</>;
    }

    if (posts.data?.length === 0) {
        return (<>No Posts</>)
    }

    const handleRemove = async (id: string) => {
        try  {
            setLoading(true);
            setPosts((prev) => ({...prev!, data: prev?.data?.filter((post) => post.id !== id) }));
            await deletePost(id);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">
                    My Posts
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                <ul className="flex flex-col gap-y-2">
                    {
                        posts.data?.map((post) => (
                            <PostItem key={post.slug} id={post.id} updatedAt={post.updatedAt} createdAt={post.createdAt} title={post.title} slug={post.slug} onDelete={handleRemove}/>
                        ))
                    }
                </ul>
            </CardContent>
        </Card>
    )
};

export default MyPosts;