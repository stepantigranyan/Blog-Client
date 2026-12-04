import {FC, Suspense} from 'react';

import PostIfoPage from "@features/post/pages/PostIfoPage";

interface OnePostParams {
    params: Promise<{ slug: string }>;
}

const OnePostPage: FC<OnePostParams> = async ({ params }) => {
    const { slug } = await params;

    return (
        <PostIfoPage slug={slug}/>
    );
};

export default OnePostPage;
