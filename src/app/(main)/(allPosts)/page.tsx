import {getAccessToken} from "@http/store";

const AllPostsPage = () => {
    return (
        <div>
            {getAccessToken()}
        </div>
    )
};

export default AllPostsPage;