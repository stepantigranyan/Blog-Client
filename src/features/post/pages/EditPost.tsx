import {FC, Suspense} from "react";

import PostForm from "@features/post/components/PostForm";

import {getOnePost} from "@features/post/services";

interface PostInfoPageProps {
    slug: string;
}

const EditPost: FC<PostInfoPageProps> = async ({ slug }) => {
    const data = await getOnePost(slug);

    if (!data) {
        return <>Error</>
    }

    const rows = {
        title: data.title,
        description: data.description,
        content: data.content
    }

    return (
        <Suspense fallback={null}>
            <PostForm  initialData={rows} id={data.id}/>
        </Suspense>
    )
};

export default EditPost;