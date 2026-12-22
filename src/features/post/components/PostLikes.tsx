import {FC, useState} from "react";

import { Heart } from "lucide-react";
import {PostLikesAttributes} from "@features/post/types";
import {useAuth} from "@/context/auth.context";

import {likePost, removeLikePost} from "@features/post/services";

interface LikeProps {
    likes: PostLikesAttributes[];
    postId: string;
}

const PostLikes: FC<LikeProps> = ({ likes, postId }) => {
    const { user } = useAuth();
    const [likesCount, setLikesCount] = useState<number>(likes.length)
    const [loading, setLoading] = useState<boolean>(false);
    const [liked, setLiked] = useState<boolean>(likes.some((x) => x.userId === user?.id))

    const handleLike = async () => {
        try {
            setLoading(true)
            await likePost(postId);
            setLiked(true);
            setLikesCount((prev) => prev + 1)
        } catch (error) {
            setLoading(false);
        }
    }

    const handleRemoveLike = async () => {
        try {
            setLoading(true)
            await removeLikePost(postId);
            setLiked(false);
            setLikesCount((prev) => prev - 1)
        } catch (error) {
            setLoading(false);
        }
    }

    return (
        <div className='flex items-center gap-x-1'>
            <Heart onClick={() => user ?  liked ? handleRemoveLike() : handleLike() : null} className={`size-4 cursor-pointer ${liked && 'text-destructive fill-destructive'}`}/>
            <span className='font-bold'>{likesCount}</span>
        </div>
    )
};

export default PostLikes;