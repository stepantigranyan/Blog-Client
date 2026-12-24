import PostCommentItemLoading from '@features/post/loadings/PostCommentItemLoading';

const PostCommentsListLoading = () => (
    <div className="space-y-5">
        <PostCommentItemLoading />
        <PostCommentItemLoading />
        <PostCommentItemLoading />
    </div>
);

export default PostCommentsListLoading;
