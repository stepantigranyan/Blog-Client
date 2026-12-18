import PostCardLoading from '@features/post/loadings/PostCardLoading';

const PostsListLoading = () => {
    return (
        <div className="size-full grid grid-cols-1 gap-4 justify-self-center md:grid-cols-2">
            <PostCardLoading />
            <PostCardLoading />
            <PostCardLoading />
            <PostCardLoading />
            <PostCardLoading />
            <PostCardLoading />
            <PostCardLoading />
            <PostCardLoading />
        </div>
    );
};

export default PostsListLoading;
