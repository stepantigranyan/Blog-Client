import { FC } from 'react';
import EditPost from '@features/post/pages/EditPost';
import { getOnePost } from '@features/post/services';

import { notFound } from 'next/navigation';

interface OnePostParams {
    params: Promise<{ slug: string }>;
}

const EditPostPage: FC<OnePostParams> = async ({ params }) => {
    const { slug } = await params;
    const data = await getOnePost(slug);

    if (!data) {
        notFound();
    }

    return <EditPost editingData={data} slug={data.slug} />;
};

export default EditPostPage;
