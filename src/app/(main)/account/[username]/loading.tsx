import ProfileLoading from "@features/user/components/public/loadings/ProfileLoading";
import PostsLoading from "@features/user/components/public/loadings/PostsLoading";

const PublicProfileLoadingPage = () => {
    return (
        <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
            <ProfileLoading />
            <PostsLoading />
        </div>
    )
};

export default PublicProfileLoadingPage;