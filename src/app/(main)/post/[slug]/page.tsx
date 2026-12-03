import { FC } from "react";

import {api} from "@/http";

import PostInfo from "@features/post/components/PostInfo";

interface OnePostParams {
    params: Promise< { slug: string }>;
}

const OnePostPage: FC<OnePostParams> = async ({ params }) => {
    const { slug } = await params;
    const post = await api.get(`/post/${slug}`);

    return (
        <PostInfo post={post.data.data}/>
    )
};

export default OnePostPage;