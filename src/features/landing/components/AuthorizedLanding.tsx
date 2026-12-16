import Link from 'next/link';
import { User, Calendar, ArrowRight } from 'lucide-react';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

import { PostAttributes } from '@features/post/types';
import { getFollowersPosts } from '@features/landing/services';
import { formatToLongDate } from '@features/post/utils';
import { ROUTES } from '@config/routes';

const FollowingPage = () => {
    const [loading, setLoading] = useState<boolean>(true);
    const [posts, setPosts] = useState<PostAttributes[] | null>();

    useEffect(() => {
        const getPosts = async () => {
            try {
                setLoading(true);
                const response = (await getFollowersPosts())!;
                setPosts(response.data?.rows);
            } catch (error) {
                setPosts(null);
            } finally {
                setLoading(false);
            }
        };

        getPosts();
    }, []);

    if (!posts) {
        return <div>Loaddsasading...</div>;
    }

    return (
        <main className="container mx-auto max-w-5xl py-8 px-4 space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Following
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Latest stories from writers you follow on JustWrite
                    </p>
                </div>
                <Badge variant="secondary">{posts.length} posts</Badge>
            </div>

            {posts.length === 0 ? (
                <Card className="border-dashed py-14 text-center">
                    <CardContent className="space-y-3">
                        <p className="text-lg font-medium">
                            Your following feed is empty
                        </p>
                        <p className="text-sm text-muted-foreground max-w-md mx-auto">
                            You aren&apos;t following anyone yet, or the writers
                            you follow haven&apos;t published any posts.
                        </p>
                        {/*<Button variant="outline" className="mt-2">*/}
                        {/*    <Link href="/">Explore Writers</Link>*/}
                        {/*</Button>*/}
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4 md:grid-cols-2">
                    {posts.map((post) => (
                        <Card
                            key={post.id}
                            className="flex flex-col justify-between transition-shadow hover:shadow-md"
                        >
                            <CardHeader>
                                <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                                    <Link
                                        href={ROUTES.PUBLIC_ACCOUNT(post.author.username)}
                                        className="flex items-center gap-2 font-medium text-foreground hover:underline"
                                    >
                                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <User className="h-3.5 w-3.5" />
                                        </div>
                                        <span></span>
                                        <span className="text-muted-foreground font-normal text-xs">
                                            @{post.author.username}
                                        </span>
                                    </Link>

                                    <span className="flex items-center gap-1 text-xs">
                                        <Calendar className="h-3 w-3" />
                                        {formatToLongDate(post.createdAt)}
                                    </span>
                                </div>

                                <CardTitle className="line-clamp-2 text-xl">
                                    <Link
                                        href={ROUTES.ONE_POST_PAGE(post.slug)}
                                        className="hover:underline"
                                    >
                                        {post.title}
                                    </Link>
                                </CardTitle>
                                <CardDescription className="line-clamp-2">
                                    {post.description}
                                </CardDescription>
                            </CardHeader>

                            <CardFooter>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    className="ml-auto gap-1"
                                >
                                    <Link
                                        href={ROUTES.ONE_POST_PAGE(post.slug)}
                                    >
                                        Read post{' '}
                                    </Link>
                                        <ArrowRight className="h-4 w-4" />
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </main>
    );
};

export default FollowingPage;
