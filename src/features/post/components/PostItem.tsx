'use client';

import { FC } from 'react';

import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemTitle,
} from '@/components/ui/item';
import { Button } from '@/components/ui/button';

import PostDeleteDialog from '@features/post/components/PostDeleteDialog';

import { Pen } from 'lucide-react';

import { timeAgo } from '@features/post/utils';
import { ROUTES } from '@config/routes';
import Link from 'next/link';

interface PostItemProps {
    title: string;
    updatedAt: string;
    createdAt: string;
    slug: string;
    onDelete?: (id: string) => void;
}

const PostItem: FC<PostItemProps> = ({
    title,
    updatedAt,
    createdAt,
    slug,
    onDelete,
}) => {
    return (
        <Item variant="outline">
            <ItemContent>
                <ItemTitle>
                    <Link
                        href={ROUTES.ONE_POST_PAGE(slug)}
                        className="hover:underline"
                    >
                        {title}
                    </Link>
                </ItemTitle>
                <ItemDescription>
                    {createdAt === updatedAt ? 'Created ' : 'Updated '}
                    {timeAgo(updatedAt)}
                </ItemDescription>
            </ItemContent>
            {onDelete && (
                <ItemActions>
                    <Button
                        className="cursor-pointer"
                        size="icon"
                        variant="outline"
                        aria-label="Invite"
                    >
                        <Link
                            href={ROUTES.EDIT_POST_PAGE(slug)}
                            className="size-full flex items-center justify-center"
                        >
                            <Pen />
                        </Link>
                    </Button>
                    <PostDeleteDialog slug={slug} onDelete={onDelete} />
                </ItemActions>
            )}
        </Item>
    );
};

export default PostItem;
