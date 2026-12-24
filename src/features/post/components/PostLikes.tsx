import { FC, useEffect, useState } from 'react';

import { Heart } from 'lucide-react';
import { useAuth } from '@/context/auth.context';

import { checkLike, likePost, removeLikePost } from '@features/post/services';
import { likesCount as likesCountFn } from '@features/post/utils';
import { Skeleton } from '@components/ui/skeleton';

interface LikeProps {
    likes: number;
    postId: string;
}

const PostLikes: FC<LikeProps> = ({ likes, postId }) => {
    const { user } = useAuth();
    const [likesCount, setLikesCount] = useState<number>(likes);
    const [loading, setLoading] = useState<boolean>(true);
    const [liked, setLiked] = useState<boolean>(false);

    useEffect(() => {
        const check = async () => {
            try {
                setLoading(true);
                const isLiked = await checkLike(postId);
                setLiked(isLiked);
            } catch (error) {
            } finally {
                setLoading(false);
            }
        };

        check();
    }, []);

    const handleLike = async () => {
        try {
            setLiked(true);
            setLikesCount((prev) => prev + 1);
            likePost(postId);
        } catch (error) {
            setLoading(false);
        }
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
            {loading ? (
                <Skeleton className="size-5" />
            ) : (
                <Heart
                    onClick={() =>
                        user
                            ? liked
                                ? handleRemoveLike()
                                : handleLike()
                            : null
                    }
                    className={`size-5 cursor-pointer ${liked && 'text-destructive fill-destructive'}`}
                />
            )}
            <span className="font-bold">{likesCountFn(likesCount)}</span>
        </div>
    );
};

export default PostLikes;
