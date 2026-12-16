'use client';

import { PackageOpen } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@components/ui/empty';

import { useRouter } from 'next/navigation';
import { ROUTES } from '@config/routes';
import Link from "next/link";

const MyPostsEmpty = () => {
    const router = useRouter();

    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <PackageOpen />
                </EmptyMedia>
                <EmptyTitle>No Posts Yet</EmptyTitle>
                <EmptyDescription>
                    You haven&apos;t created any posts yet. Get started by
                    creating your first post.
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row justify-center gap-2">
                <Button>
                    <Link href={ROUTES.NEW_POST_PAGE}>
                        Create Post
                    </Link>
                </Button>
            </EmptyContent>
        </Empty>
    );
};

export default MyPostsEmpty;
