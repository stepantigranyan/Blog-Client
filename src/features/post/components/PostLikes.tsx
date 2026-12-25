import { FC, useState } from 'react';

import { Heart } from 'lucide-react';
import { useAuth } from '@/context/auth.context';

import { likePost, removeLikePost } from '@features/post/services';
import { likesCount as likesCountFn } from '@features/post/utils';

interface LikeProps {
    likes: number;
    isLiked: boolean;
    postId: string;
}

const PostLikes: FC<LikeProps> = ({ likes, isLiked, postId }) => {
    const { user } = useAuth();
    const [likesCount, setLikesCount] = useState<number>(likes);
    const [liked, setLiked] = useState<boolean>(isLiked);

    const handleLike = async () => {
        try {
            setLiked(true);
            setLikesCount((prev) => prev + 1);
            likePost(postId);
        } catch (error) {}
    };

    const handleRemoveLike = async () => {
        try {
            setLiked(false);
            setLikesCount((prev) => prev - 1);
            removeLikePost(postId);
        } catch (error) {}
    };

    return (
        <div className="flex items-center gap-x-1">
            <Heart
                onClick={() =>
                    user ? (liked ? handleRemoveLike() : handleLike()) : null
                }
                className={`size-5 cursor-pointer ${liked && 'text-destructive fill-destructive'}`}
            />

            <span className="font-bold">{likesCountFn(likesCount)}</span>
        </div>
    );
};

export default PostLikes;
