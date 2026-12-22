'use client';

import { useEffect, useState } from "react";

import { getLikedPosts } from "@features/post/services";
import {PostAttributes} from "@features/post/types";
import PostsList from "@features/post/components/PostsList";
import PostsListLoading from "@features/post/loadings/PostsListLoading";
import { Separator } from "@/components/ui/separator";
import Pagination from "@features/landing/pagination/LandingPagination";

const Likes = () => {
    const [likedPosts, setLikedPosts] = useState<PostAttributes[] | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [allPages, setAllPages] = useState<number>(1);

    useEffect(() => {
        const getLiked = async () => {
            try {
                setLoading(true);
                const posts = await getLikedPosts(currentPage);
                setLikedPosts(posts!.data!.rows.map(item => item.post));
                setAllPages(Math.ceil(posts!.data!.count / 4));
            } catch (error) {
                setLikedPosts(null);
            } finally {
                setLoading(false);
            }
        }

        getLiked();
    }, [currentPage]);

    return (
        <div className='py-10 space-y-8'>
            <h2 className='text-3xl font-bold'>Liked Posts</h2>
            <Separator />
            {
                !likedPosts || loading ?
                    <PostsListLoading />
                    :
                    <PostsList data={likedPosts!} />
            }

            { allPages > 1 &&
                <Pagination
                    currentPage={currentPage}
                    allPages={allPages}
                    setPage={setCurrentPage}
                />
            }
        </div>
    )
};

export default Likes;