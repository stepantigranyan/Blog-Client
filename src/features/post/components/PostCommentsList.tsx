'use client';

import { FC, UIEvent, useCallback, useEffect, useRef, useState } from "react";
import {DialogHeader, DialogTitle} from "@components/ui/dialog";
import { ScrollArea } from "@components/ui/scroll-area";
import {Loader2, MessageSquare} from "lucide-react";
import PostComment from "@features/post/components/PostComment";
import { CommentAttributes, CommentWithAuthorAttributes } from "@features/post/types";
import { getComments } from "@features/post/services";

interface PostCommentListProps {
    comments: CommentAttributes[];
    postId: string;
    refresh: boolean;
    refreshFn: (val: boolean) => void;
    removeComment: (updater: (prev: number) => number ) => void;
}

const LIMIT = 5;

const PostCommentsList: FC<PostCommentListProps> = ({ comments, postId, refresh, refreshFn, removeComment }) => {
    const [items, setItems] = useState<CommentWithAuthorAttributes[]>([]);
    const [totalCount, setTotalCount] = useState<number>(comments.length);
    const [loading, setLoading] = useState(true);
    const [hasMore, setHasMore] = useState(true);

    const isFetchingRef = useRef(false);
    const offsetRef = useRef(0);

    const loadNextPage = useCallback(async () => {
        if (isFetchingRef.current || !hasMore) return;

        try {
            isFetchingRef.current = true;
            setLoading(true);

            const res = await getComments(postId, offsetRef.current);
            const rows = res?.data?.rows ?? [];
            const count = res?.data?.count;

            if (typeof count === "number") {
                setTotalCount(count);
            }

            if (rows.length > 0) {
                setItems((prev) => {
                    const existingIds = new Set(prev.map((item) => item.id));
                    const uniqueRows = rows.filter((row) => !existingIds.has(row.id));
                    const updated = [...prev, ...uniqueRows];

                    if (typeof count === "number") {
                        setHasMore(updated.length < count);
                    } else {
                        setHasMore(rows.length === LIMIT);
                    }

                    return updated;
                });
                offsetRef.current += rows.length;
            } else {
                setHasMore(false);
            }
        } catch (error) {
            console.error("Failed to fetch comments:", error);
        } finally {
            isFetchingRef.current = false;
            setLoading(false);
        }
    }, [hasMore, postId]);

    useEffect(() => {
        let isCancelled = false;
        offsetRef.current = 0;
        setItems([]);
        setHasMore(true);

        const fetchInitial = async () => {
            try {
                isFetchingRef.current = true;
                setLoading(true);

                const res = await getComments(postId, 0);
                if (isCancelled) return;

                const rows = res?.data?.rows ?? [];
                const count = res?.data?.count ?? rows.length;

                setTotalCount(count);
                setItems(rows);
                offsetRef.current = rows.length;
                setHasMore(rows.length < count);
            } catch (error) {
                console.error("Failed to fetch initial comments:", error);
            } finally {
                if (!isCancelled) {
                    isFetchingRef.current = false;
                    setLoading(false);
                }
            }
        };

        fetchInitial();

        return () => {
            isCancelled = true;
        };
    }, [postId]);

    useEffect(() => {
        if (!refresh) return;
        offsetRef.current = 0;
        setItems([]);
        setHasMore(true);

        const fetchInitial = async () => {
            try {
                isFetchingRef.current = true;
                setLoading(true);

                const res = await getComments(postId, offsetRef.current);
                console.log(res)

                const rows = res?.data?.rows ?? [];
                const count = res?.data?.count ?? rows.length;

                setTotalCount(count);
                setItems(rows);
                offsetRef.current = rows.length;
                setHasMore(rows.length < count);
            } catch (error) {
                console.error("Failed to fetch initial comments:", error);
            } finally {
                isFetchingRef.current = false;
                setLoading(false);
            }
        };

        fetchInitial();
        refreshFn(false);
    }, [postId, refresh, refreshFn]);

    const handleScroll = (e: UIEvent<HTMLDivElement>) => {
        const target = e.target as HTMLDivElement;
        if (!target || isFetchingRef.current || !hasMore) return;

        const { scrollTop, scrollHeight, clientHeight } = target;

        if (scrollHeight - scrollTop - clientHeight <= 50) {
            loadNextPage();
        }
    };

    return (
        <>
            <DialogHeader>
                <DialogTitle>Comments ({totalCount})</DialogTitle>
            </DialogHeader>

            <ScrollArea
                onScrollCapture={handleScroll}
                className="h-[350px] px-6 [&>[data-radix-scroll-area-viewport]]:max-h-[350px]"
            >
                {!loading && items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 text-center text-sm text-muted-foreground">
                        <MessageSquare className="mb-2 h-8 w-8 opacity-40" />
                        <p>No comments yet.</p>
                        <p className="text-xs">Be the first to share your thoughts.</p>
                    </div>
                ) : (
                    <div className="space-y-4 py-2">
                        {items.map((comment) => (
                            <PostComment key={comment.id} comment={comment} refreshFn={refreshFn} removeComment={removeComment}/>
                        ))}

                        <div className="flex min-h-[24px] items-center justify-center py-2">
                            {loading && (
                                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                            )}
                            {!hasMore && items.length > 0 && (
                                <span className="text-xs text-muted-foreground">
                                    No more comments
                                </span>
                            )}
                        </div>
                    </div>
                )}
            </ScrollArea>
        </>
    );
};

export default PostCommentsList;