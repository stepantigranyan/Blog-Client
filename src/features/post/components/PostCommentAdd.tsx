'use client';

import {FC, useState, SubmitEvent} from "react";
import {DialogFooter} from "@components/ui/dialog";
import {Textarea} from "@components/ui/textarea";
import {Button} from "@components/ui/button";
import {Send} from "lucide-react";
import {useAuth} from "@/context/auth.context";
import {writeComment} from "@features/post/services";

interface PostCommentAddProps {
    postId: string;
    refreshFn: (value: boolean) => void;
    addComment: (updater: (prev: number) => number) => void;
}

const PostCommentAdd: FC<PostCommentAddProps> = ({ postId, refreshFn, addComment }) => {
    const { user } = useAuth();
    const [comment, setComment] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    if (!user) {
        return;
    }

    const createComment = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            setLoading(true);
            await writeComment(comment, postId);
            refreshFn(true);
            addComment((prev) => prev + 1);
        } catch (error) {

        } finally {
            setLoading(false);
            setComment("");
        }
    }

    return (
        <DialogFooter className="border-t pt-4 sm:justify-stretch">
            <form onSubmit={createComment} className="flex w-full flex-col gap-2">
                <Textarea
                    disabled={loading}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Write a comment..."
                    rows={2}
                    className="resize-none"
                />
                <div className="flex justify-end">
                    <Button disabled={loading} type='submit' size="sm" className="gap-1.5">
                        <Send className="h-3.5 w-3.5" />
                    </Button>
                </div>
            </form>
        </DialogFooter>
    );
};

export default PostCommentAdd;