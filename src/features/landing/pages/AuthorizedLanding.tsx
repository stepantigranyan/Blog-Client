import { useEffect, useState } from 'react';
import { Card, CardContent } from '@components/ui/card';

import { PostAttributes } from '@features/post/types';

import { getFollowersPosts } from '@features/landing/services';
import PostCardSkeletonForLanding from '@features/post/loadings/PostCardLoading';
import LandingPagination from '@features/landing/pagination/LandingPagination';
import PostCard from '@features/post/components/PostCard';

const AuthorizedLanding = () => {
    const [loading, setLoading] = useState<boolean>(true);
    const [posts, setPosts] = useState<PostAttributes[] | null>();
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [allPages, setAllPages] = useState<number>(0);

    useEffect(() => {
        const getPosts = async () => {
            try {
                setLoading(true);
                const response = (await getFollowersPosts(currentPage))!;
                setPosts(response.data!.rows);
                setAllPages(Math.ceil(response.data!.count / 4));
            } catch (error) {
                setPosts(null);
            } finally {
                setLoading(false);
            }
        };

        getPosts();
    }, [currentPage]);

    return (
        <main className="space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Following
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Latest stories from writers you follow on JustWrite
                    </p>
                </div>
            </div>

            {!posts || loading ? (
                <div className="grid gap-4 md:grid-cols-2">
                    <PostCardSkeletonForLanding />
                    <PostCardSkeletonForLanding />
                    <PostCardSkeletonForLanding />
                    <PostCardSkeletonForLanding />
                </div>
            ) : posts.length === 0 ? (
                <Card className="border-dashed py-14 text-center">
                    <CardContent className="space-y-3">
                        <p className="text-lg font-medium">
                            Your following feed is empty
                        </p>
                        <p className="text-sm text-muted-foreground max-w-md mx-auto">
                            You aren&apos;t following anyone yet, or the writers
                            you follow haven&apos;t published any posts.
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <>
                    <div className="grid gap-4 md:grid-cols-2 md:grid-rows-2">
                        {posts.map((post) => (
                            <PostCard
                                key={post.id}
                                id={post.id}
                                title={post.title}
                                description={post.description}
                                slug={post.slug}
                                createdAt={post.createdAt}
                                author={post.author}
                                commentsCount={post.commentsCount}
                                likesCount={post.likesCount}
                                isLiked={post.isLiked}
                            />
                        ))}
                    </div>
                    {allPages > 1 && (
                        <LandingPagination
                            currentPage={currentPage}
                            allPages={allPages}
                            setPage={setCurrentPage}
                        />
                    )}
                </>
            )}
        </main>
    );
};

export default AuthorizedLanding;
