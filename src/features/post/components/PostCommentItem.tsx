'use client';

import {
    Dispatch,
    FC,
    SetStateAction,
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';

import { useAuth } from '@/context/auth.context';

import { Avatar, AvatarFallback } from '@components/ui/avatar';
import { Button } from '@components/ui/button';
import { Loader2, Pen, Reply, Trash2, X } from 'lucide-react';
import { CommentWithAuthorAttributes } from '@features/post/types';

import { formatToLongDate, getInitials } from '@/lib/utils';
import Link from 'next/link';
import { ROUTES } from '@config/routes';
import {
    editComment,
    getReplies,
    writeComment,
    deleteComment,
} from '@features/post/services';
import { Textarea } from '@components/ui/textarea';

type Mode =
    { type: 'edit'; commentId: string } | { type: 'reply'; parentId: string };

interface PostCommentItemProps {
    comment: CommentWithAuthorAttributes;
    changeComments: Dispatch<SetStateAction<CommentWithAuthorAttributes[]>>;
}

const PostCommentItem: FC<PostCommentItemProps> = ({
    comment,
    changeComments,
}) => {
    const { user } = useAuth();

    const [comments, setComments] = useState<CommentWithAuthorAttributes[]>([]);
    const [totalCount, setTotalCount] = useState<number>(comment.repliesCount);
    const [isFetchingMore, setIsFetchingMore] = useState(false);
    const [isShowingReplies, setIsShowingReplies] = useState<boolean>(false);

    const [loading, setLoading] = useState<boolean>(false);

    const [mode, setMode] = useState<Mode | null>(null);
    const [textAreaValue, setTextAreaValue] = useState<string>('');

    const isFetchingRef = useRef(false);
    const sentinelRef = useRef<HTMLDivElement | null>(null);
    const replyAreaRef = useRef<HTMLTextAreaElement | null>(null);
    const editAreaRef = useRef<HTMLTextAreaElement | null>(null);
    const offsetRef = useRef<number>(0);

    const hasMore = comments.length < totalCount;

    const showReplies = () => {
        setIsShowingReplies(true);
    };

    const hideReplies = () => {
        setIsShowingReplies(false);
    };

    const loadMoreComments = useCallback(async () => {
        if (isFetchingRef.current || !hasMore) return;

        try {
            isFetchingRef.current = true;
            setIsFetchingMore(true);

            const res = await getReplies(comment.id, offsetRef.current);
            const rows = res?.data?.rows ?? [];
            const nextCount = res?.data?.count;

            if (typeof nextCount === 'number') {
                setTotalCount(nextCount);
            }

            if (rows.length > 0) {
                setComments((prev) => {
                    const existingIds = new Set(prev.map((item) => item.id));
                    const uniqueRows = rows.filter(
                        (row) => !existingIds.has(row.id)
                    );
                    const nextComments = [...prev, ...uniqueRows];
                    offsetRef.current = nextComments.length;
                    return nextComments;
                });
            } else {
                setTotalCount((prev) => Math.min(prev, offsetRef.current));
            }
        } catch (error) {
            console.error('Failed to load more comments:', error);
        } finally {
            isFetchingRef.current = false;
            setIsFetchingMore(false);
        }
    }, [hasMore, comment.id]);

    useEffect(() => {
        if (!isShowingReplies || !hasMore) return;

        const el = sentinelRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) {
                    void loadMoreComments();
                }
            },
            {
                root: null,
                rootMargin: '50px',
                threshold: 0,
            }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [loadMoreComments, hasMore, isShowingReplies, comments.length]);

    const focusComposer = (rf: HTMLTextAreaElement | null) => {
        rf?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
        });
        rf?.focus();
    };

    const resetComposer = () => {
        setTextAreaValue('');
    };

    const handleChooseEdit = (commentId: string, content: string) => {
        setMode({ type: 'edit', commentId });
        setTextAreaValue(content);
        focusComposer(editAreaRef.current);
    };

    const handleCancel = () => {
        setMode(null);
        resetComposer();
    };

    const handleChooseReply = (parentId: string) => {
        setMode({ type: 'reply', parentId });
        focusComposer(replyAreaRef.current);
    };

    const handleSubmit = async () => {
        const trimmed = textAreaValue.trim();

        if (!trimmed || !mode) return;

        try {
            setLoading(true);
            if (mode.type === 'reply') {
                await writeComment(trimmed, comment.postId, comment.id);
                const res = await getReplies(comment.id, offsetRef.current);

                const rows = res?.data?.rows ?? [];
                const nextCount = res?.data?.count;

                if (rows.length > 0) {
                    setComments(rows);
                    offsetRef.current = rows.length; // <--- Добавь эту строку
                } else {
                    setTotalCount((prev) => Math.min(prev, offsetRef.current));
                }

                if (typeof nextCount === 'number') {
                    setTotalCount(nextCount);
                }

                if (rows.length > 0) {
                    setComments(rows);
                } else {
                    setTotalCount((prev) => Math.min(prev, offsetRef.current));
                }

                setIsShowingReplies(true);
            } else if (mode.type === 'edit') {
                await editComment(trimmed, comment.id);
                changeComments((prev) =>
                    prev.map((com) =>
                        comment.id === com.id
                            ? { ...com, content: trimmed }
                            : { ...com }
                    )
                );
            }
        } catch (error) {
        } finally {
            handleCancel();
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        try {
            await deleteComment(comment.id);
            changeComments((prev) =>
                prev.filter((com) => com.id !== comment.id)
            );
        } catch (error) {
        } finally {
        }
    };

    return (
        <>
            <div className="grid grid-cols-[1fr_auto] items-center gap-x-5">
                <div className="flex gap-3 p-3">
                    <Avatar className="h-8 w-8 shrink-0">
                        <AvatarFallback className="text-xs">
                            {getInitials(
                                comment.author.firstName,
                                comment.author.lastName
                            )}
                        </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 space-y-1.5">
                        <div className="flex items-center gap-2 text-sm">
                            <span className="font-semibold">{`${comment.author.firstName} ${comment.author.lastName}`}</span>
                            <Link
                                href={ROUTES.PUBLIC_ACCOUNT(
                                    comment.author.username
                                )}
                                className="text-xs text-muted-foreground hover:underline"
                            >
                                @{comment.author.username}
                            </Link>
                            <span className="text-xs text-muted-foreground">
                                •
                            </span>
                            {comment.createdAt !== comment.updatedAt && (
                                <>
                                    <span className="text-xs text-muted-foreground">
                                        Edited
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        •
                                    </span>
                                </>
                            )}
                            <span className="text-xs text-muted-foreground">
                                {formatToLongDate(comment.updatedAt)}
                            </span>
                        </div>

                        {mode?.type === 'edit' ? (
                            <div>
                                <Textarea
                                    className="w-full h-fit resize-none"
                                    ref={editAreaRef}
                                    value={textAreaValue}
                                    disabled={loading}
                                    onChange={(e) =>
                                        setTextAreaValue(e.target.value)
                                    }
                                />
                                <div className="flex justify-end gap-x-1 items-center mt-1">
                                    <Button
                                        disabled={loading}
                                        size="xs"
                                        className="cursor-pointer"
                                        variant="outline"
                                        onClick={handleCancel}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        onClick={handleSubmit}
                                        className="cursor-pointer"
                                        disabled={
                                            !textAreaValue.trim() || loading
                                        }
                                        size="xs"
                                    >
                                        Save changes
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm leading-relaxed text-foreground/90">
                                {comment.content}
                            </p>
                        )}

                        {totalCount > 0 && !isShowingReplies && (
                            <button
                                onClick={showReplies}
                                className="text-muted-foreground cursor-pointer text-xs hover:text-foreground"
                            >
                                View replies ({totalCount})
                            </button>
                        )}
                    </div>
                </div>
                {
                    <div className="pt-1 flex items-center gap-x-1">
                        {user && (
                            <Button
                                disabled={loading}
                                variant="ghost"
                                size="icon-sm"
                                className="cursor-pointer flex-items-center justify-center"
                                onClick={() =>
                                    mode?.type === 'reply'
                                        ? handleCancel()
                                        : handleChooseReply(comment.id)
                                }
                            >
                                {mode?.type === 'reply' ? (
                                    <X className="h-3.5 w-3.5" />
                                ) : (
                                    <Reply className="h-3.5 w-3.5" />
                                )}
                            </Button>
                        )}
                        {comment.author.id === user?.id && (
                            <>
                                <Button
                                    disabled={loading}
                                    onClick={() =>
                                        mode?.type === 'edit'
                                            ? handleCancel()
                                            : handleChooseEdit(
                                                  comment.id,
                                                  comment.content
                                              )
                                    }
                                    variant="outline"
                                    size="icon-sm"
                                    className="cursor-pointer flex-items-center justify-center"
                                >
                                    {mode?.type === 'edit' ? (
                                        <X className="h-3.5 w-3.5" />
                                    ) : (
                                        <Pen className="h-3.5 w-3.5" />
                                    )}
                                </Button>
                                <Button
                                    onClick={handleDelete}
                                    variant="destructive"
                                    size="icon-sm"
                                    className="cursor-pointer flex-items-center justify-center"
                                >
                                    <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                            </>
                        )}
                    </div>
                }
            </div>

            {mode?.type === 'reply' && (
                <div className="flex items-center justify-end">
                    <div className="w-14/15 ">
                        <h2 className="text-sm leading-relaxed text-foreground/90">
                            Reply to{' '}
                            {`${comment.author.firstName} ${comment.author.lastName}`}
                        </h2>
                        <Textarea
                            className="w-full h-fit resize-none"
                            ref={replyAreaRef}
                            value={textAreaValue}
                            onChange={(e) => setTextAreaValue(e.target.value)}
                            disabled={loading}
                        />
                        <div className="flex justify-end items-center gap-x-1 mt-1">
                            <Button
                                disabled={loading}
                                size="xs"
                                className="cursor-pointer"
                                variant="outline"
                                onClick={handleCancel}
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleSubmit}
                                className="cursor-pointer"
                                disabled={!textAreaValue.trim() || loading}
                                size="xs"
                            >
                                Reply
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {isFetchingMore && (
                <div className="flex justify-center py-4">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
            )}

            {totalCount > 0 && isShowingReplies && (
                <div className="flex justify-end">
                    <div className="space-y-2 w-14/15">
                        {comments.map((reply) => (
                            <div key={reply.id}>
                                <PostCommentItem
                                    comment={reply}
                                    changeComments={setComments}
                                />
                            </div>
                        ))}

                        {/* Маячок в самом низу списка ответов */}
                        {hasMore && (
                            <div ref={sentinelRef} className="h-1 w-full" />
                        )}
                    </div>
                </div>
            )}

            {totalCount > 0 && isShowingReplies && (
                <div className="flex items-center justify-center">
                    <button
                        onClick={hideReplies}
                        className="text-muted-foreground cursor-pointer text-xs hover:text-foreground"
                    >
                        Hide replies
                    </button>
                </div>
            )}
        </>
    );
};

export default PostCommentItem;
