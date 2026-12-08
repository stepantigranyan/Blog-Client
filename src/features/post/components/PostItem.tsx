'use client';

import { FC } from 'react';
import { useRouter } from 'next/navigation';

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

import { formatToLongDate } from '@features/post/utils';
import { ROUTES } from '@config/routes';

interface PostItemProps {
    title: string;
    updatedAt: string;
    createdAt: string;
    slug: string;
    id: string;
    onDelete: (id: string) => void;
}

const PostItem: FC<PostItemProps> = ({
    title,
    updatedAt,
    createdAt,
    slug,
    id,
    onDelete,
}) => {
    const router = useRouter();

    return (
        <Item variant="outline">
            <ItemContent>
                <ItemTitle>{title}</ItemTitle>
                <ItemDescription>
                    {createdAt === updatedAt ? 'Created at ' : 'Updated at '}
                    {formatToLongDate(updatedAt)}
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <Button
                    className='cursor-pointer'
                    onClick={() => router.push(ROUTES.EDIT_POST_PAGE(slug))}
                    size="icon"
                    variant="outline"
                    aria-label="Invite"
                >
                    <Pen />
                </Button>
                <PostDeleteDialog id={id} onDelete={onDelete} />
            </ItemActions>
        </Item>
    );
};

export default PostItem;
