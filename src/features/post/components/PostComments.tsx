'use client';

import { FC, Fragment, useCallback, useEffect, useRef, useState } from 'react';

import {
    deleteComment,
    editComment,
    getComments,
    writeComment,
} from '@features/post/services';
import { useAuth } from '@/context/auth.context';
import { CommentWithAuthorAttributes } from '@features/post/types';
import { Loader2, MessageSquare, MessageSquareOff, Send } from 'lucide-react';
import { Textarea } from '@components/ui/textarea';
import { Button } from '@components/ui/button';
import PostCommentItem from '@features/post/components/PostCommentItem';

interface PostInfoProps {
    postId: string;
}

export const PostComments: FC<PostInfoProps> = ({ postId }) => {
    const { user } = useAuth();

    const [isInitialLoading, setIsInitialLoading] = useState<boolean>(true);
    const [loading, setLoading] = useState<boolean>(false);

    const [textAreaValue, setTextAreaValue] = useState('');

    const [comments, setComments] = useState<CommentWithAuthorAttributes[]>([]);
    const [totalCount, setTotalCount] = useState<number>(Infinity);

    const [isFetchingMore, setIsFetchingMore] = useState(false);

    const isFetchingRef = useRef(false);
    const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const offsetRef = useRef<number>(0);

    const hasMore = comments.length < totalCount;

    const focusComposer = () => {
        textAreaRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
        });
        textAreaRef.current?.focus();
    };

    const resetComposer = () => {
        setTextAreaValue('');
    };

    const loadMoreComments = useCallback(async () => {
        if (isFetchingRef.current || !hasMore) return;

        try {
            isFetchingRef.current = true;
            setIsFetchingMore(true);

            const res = await getComments(postId, offsetRef.current);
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
            setIsInitialLoading(false);
        }
    }, [hasMore, postId]);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) {
                    void loadMoreComments();
                }
            },
            {
                root: null,
                rootMargin: '10px',
                threshold: 0,
            }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [loadMoreComments, hasMore]);

    const handleDeleteComment = async (commentId: string) => {
        try {
            setLoading(true);
            await deleteComment(commentId);
            setComments((prev) => {
                const nextItems = prev.filter((item) => item.id !== commentId);
                offsetRef.current = nextItems.length;
                return nextItems;
            });
            setTotalCount((prev) => Math.max(0, prev - 1));
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        const trimmed = textAreaValue.trim();
        if (!trimmed) return;

        try {
            setLoading(true);
            await writeComment(trimmed, postId);
            offsetRef.current = 0;
            const res = await getComments(postId, offsetRef.current);
            const rows = res?.data?.rows ?? [];
            const nextCount = res?.data?.count;

            if (typeof nextCount === 'number') {
                setTotalCount(nextCount);
            }

            if (rows.length > 0) {
                setComments(rows);
            } else {
                setTotalCount((prev) => Math.min(prev, offsetRef.current));
            }

            resetComposer();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                <h3 className="text-lg font-semibold">
                    Comments
                </h3>
            </div>

            <div className="space-y-3">
                {user && (
                    <>
                        <Textarea
                            value={textAreaValue}
                            onChange={(e) => setTextAreaValue(e.target.value)}
                            disabled={loading}
                            ref={textAreaRef}
                            placeholder='Write a comment...'
                            className="min-h-[110px] resize-none"
                        />

                        <div className="flex justify-end gap-x-1">
                            <Button
                                size="sm"
                                disabled={loading || !textAreaValue.trim()}
                                onClick={handleSubmit}
                            >
                                <Send className="mr-2 h-4 w-4" />
                                Post Comment
                            </Button>
                        </div>
                    </>
                )}
            </div>

            <div className="min-h-10 p-4 space-y-2">
                {isInitialLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                ) : comments.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed px-4 py-10 text-center">
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                            <MessageSquareOff className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <h4 className="text-sm font-semibold text-foreground">
                            No comments yet
                        </h4>
                        <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                            Be the first to share your thoughts on this post.
                        </p>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="mt-4"
                            onClick={() => textAreaRef.current?.focus()}
                        >
                            Write a comment
                        </Button>
                    </div>
                ) : (
                    comments.map((comment) => (
                            <PostCommentItem
                                key={comment.id}
                                comment={comment}
                                changeComments={setComments}
                            />
                    ))
                )}
            </div>

            <div ref={containerRef} className="h-1 w-full" aria-hidden="true" />

            {isFetchingMore && (
                <div className="flex justify-center py-4">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
            )}

            {!hasMore && comments.length > 0 && (
                <p className="py-4 text-center text-xs text-muted-foreground">
                    No more comments
                </p>
            )}
        </div>
    );
};

export default PostComments;
