import PostItemLoading from './PostItemLoading';

const MyPostsLoading = () => {
    return (
        <div className="flex flex-col gap-y-2">
            <PostItemLoading />
            <PostItemLoading />
            <PostItemLoading />
            <PostItemLoading />
        </div>
    );
};

export default MyPostsLoading;
