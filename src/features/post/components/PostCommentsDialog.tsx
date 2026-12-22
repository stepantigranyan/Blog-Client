import { FC, useState } from "react";

import { MessageSquare } from "lucide-react";
import {
    Dialog, DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog";

import { CommentAttributes } from "@features/post/types";
import PostCommentsList from "@features/post/components/PostCommentsList";
import PostCommentAdd from "@features/post/components/PostCommentAdd";

interface PostCommentsProps {
    comments: CommentAttributes[];
    postId: string;
}

const PostCommentsDialog: FC<PostCommentsProps> = ({ comments, postId }) => {
    const [refreshList, setRefreshList] = useState<boolean>(false);
    const [commentsCount, setCommentsCount] = useState<number>(comments.length)

    return (
        <Dialog>
            <DialogTrigger render={
                <button className="group cursor-pointer flex items-center gap-x-1">
                    <MessageSquare className="group-hover:fill-muted-foreground h-4 w-4" />
                    <span className='font-bold'>{commentsCount}</span>
                </button>
            } />

            <DialogContent className="flex max-h-[85vh] flex-col sm:max-w-[500px]">
                <PostCommentsList comments={comments} postId={postId} refresh={refreshList} refreshFn={setRefreshList} removeComment={setCommentsCount}/>
                <PostCommentAdd postId={postId} refreshFn={setRefreshList} addComment={setCommentsCount}/>
            </DialogContent>
        </Dialog>
    )
};

export default PostCommentsDialog;