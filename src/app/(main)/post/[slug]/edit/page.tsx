import PostForm from "@features/post/components/PostForm";
import {FC} from "react";
import EditPost from "@features/post/pages/EditPost";

interface OnePostParams {
    params: Promise<{ slug: string }>;
}

const EditPostPage: FC<OnePostParams> = async ({ params }) => {
    const { slug } = await params;

    return (
        <EditPost slug={slug}/>
    )
};

export default EditPostPage;