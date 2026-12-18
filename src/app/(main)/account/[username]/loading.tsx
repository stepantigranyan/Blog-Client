import ProfileLoading from '@features/user/public/loadings/ProfileLoading';
import PostsLoading from '@features/user/public/loadings/PostsLoading';

const PublicProfileLoadingPage = () => {
    return (
        <div className="grid grid-cols-1 gap-10">
            <ProfileLoading />
            <PostsLoading />
        </div>
    );
};

export default PublicProfileLoadingPage;
