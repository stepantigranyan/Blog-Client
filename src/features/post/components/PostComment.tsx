'use client';

import {FC} from "react";
import Link from "next/link";

import {Avatar, AvatarFallback} from "@components/ui/avatar";

import {CommentWithAuthorAttributes} from "@features/post/types";
import {formatToLongDate} from "@features/post/utils";
import {ROUTES} from "@config/routes";
import {getInitials} from "@/lib/utils";
import {useAuth} from "@/context/auth.context";
import {Trash} from "lucide-react";
import {Button} from "@components/ui/button";
import {deleteComment} from "@features/post/services";


interface PostCommentProps {
    comment: CommentWithAuthorAttributes;
    refreshFn: (val: boolean) => void;
    removeComment: (updater: (prev: number) => number) => void;
}

const PostComment:FC<PostCommentProps> = ({ comment, refreshFn, removeComment }) => {
    const { user } = useAuth();

    const handleDelete = async () => {
        await deleteComment(comment.id);
        refreshFn(true);
        removeComment((prev) => prev - 1);
    }

    return (
        <div
            className="flex items-start gap-3 rounded-lg border bg-card p-3 text-sm"
        >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                <Avatar className="size-10">
                    <AvatarFallback className="text-xs font-medium">
                        {getInitials(comment.author)}
                    </AvatarFallback>
                </Avatar>
            </div>
            <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                        <span className="font-medium leading-none">
                            <Link className='hover:underline' href={ROUTES.PUBLIC_ACCOUNT(comment.author.username)}>
                                @{comment.author.username}
                            </Link>
                        </span>
                        <span className="text-xs text-muted-foreground">

                        </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                        {formatToLongDate(comment.createdAt)}
                      </span>
                </div>
                <p className="leading-relaxed text-foreground/90">
                    {comment.content}
                </p>
                {
                    user?.id === comment.author.id && (
                        <div className='flex justify-end'>
                            <Button onClick={handleDelete} className='cursor-pointer' variant='destructive' size='icon-xs'>
                                <Trash />
                            </Button>
                        </div>
                    )
                }
            </div>
        </div>
    )
};

export default PostComment;