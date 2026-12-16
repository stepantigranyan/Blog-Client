import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@components/ui/card';
import { Button } from '@components/ui/button';
import { ArrowLeft, FileQuestion } from 'lucide-react';

import { useRouter } from 'next/navigation';
import { ROUTES } from '@config/routes';
import Link from "next/link";

const NotFoundPost = () => {
    const router = useRouter();

    return (
        <Card className="w-full max-w-md text-center md:mx-auto">
            <CardHeader className="space-y-3 pb-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                    <FileQuestion className="h-7 w-7 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-primary">
                        404 Error
                    </p>
                    <CardTitle className="text-2xl font-bold tracking-tight">
                        Post Not Found
                    </CardTitle>
                </div>
                <CardDescription className="text-base">
                    The article you are looking for might have been removed, had
                    its URL changed, or is temporarily unavailable.
                </CardDescription>
            </CardHeader>

            <CardContent className="pb-4">
                <div className="rounded-lg border bg-muted/40 p-3 text-xs text-muted-foreground">
                    Double-check the URL for typos or browse our recent posts to
                    find what you need.
                </div>
            </CardContent>

            <CardFooter className="justify-center">
                <Button
                    className="w-full sm:w-auto"
                    onClick={() => router.push(ROUTES.ALL_POSTS_PAGE)}
                >
                    <Link href={ROUTES.ALL_POSTS_PAGE}>
                        Back to All Posts
                        <ArrowLeft className="mr-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
};

export default NotFoundPost;
