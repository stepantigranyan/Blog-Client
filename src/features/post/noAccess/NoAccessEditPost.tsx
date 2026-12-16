'use client';

import { useRouter } from 'next/navigation';

import { Lock, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { ROUTES } from '@config/routes';
import Link from "next/link";

const NoEditAccessPost = () => {
    const router = useRouter();

    return (
        <div className="flex min-h-[400px] w-full items-center justify-center p-4">
            <Card className="w-full max-w-md text-center shadow-sm">
                <CardHeader className="flex flex-col items-center space-y-2 pb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                        <Lock className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <CardTitle className="text-xl">
                        Editing Restricted
                    </CardTitle>
                    <CardDescription>
                        You don&apos;t have permission to edit this post.
                    </CardDescription>
                </CardHeader>

                <CardContent className="text-sm text-muted-foreground">
                    Only the original author or workspace administrators can
                    make changes to this content.
                </CardContent>

                <CardFooter className="flex flex-col gap-2 sm:flex-row sm:justify-center">
                    <Button
                        variant="outline"
                        className="w-full sm:w-auto"
                    >
                        <Link href={ROUTES.ALL_POSTS_PAGE}>
                            Go To All Posts
                            <ArrowLeft className="mr-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
};

export default NoEditAccessPost;
