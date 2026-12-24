import { FC } from 'react';
import { notFound } from 'next/navigation';

import Profile from '@features/user/public/components/Profile';
import Posts from '@features/user/public/components/Posts';

import { getPublicProfile } from '@features/user/services';

interface PublicUserAccountProps {
    username: string;
}

const PublicUserAccount: FC<PublicUserAccountProps> = async ({ username }) => {
    const publicProfile = await getPublicProfile(username);

    if (!publicProfile) {
        notFound();
    }

    const profileInfo = {
        id: publicProfile.id,
        email: publicProfile.email,
        username: publicProfile.username,
        firstName: publicProfile.firstName,
        lastName: publicProfile.lastName,
        createdAt: publicProfile.createdAt,
    };

    const posts = publicProfile.posts;

    console.log(publicProfile);

    return (
        <div className="grid grid-cols-1 gap-10">
            <Profile
                profile={profileInfo}
                followers={publicProfile.followersCount}
                followings={publicProfile.followingsCount}
            />
            <Posts posts={posts} personId={publicProfile.id} />
        </div>
    );
};

export default PublicUserAccount;
