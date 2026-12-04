import {FC} from "react";

import PostInfo from "@features/post/components/PostInfo";
import {getOnePost} from "@features/post/services";

interface PostInfoPageProps {
    slug: string;
}

const PostIfoPage: FC<PostInfoPageProps> = async ({ slug}) => {
    const data = await getOnePost(slug);

    if (!data) {
        return <>Error</>
    }

    return (
        <PostInfo post={data}/>
    )
};

export default PostIfoPage;