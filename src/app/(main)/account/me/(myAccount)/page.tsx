'use client';

import MyAccount from '@features/user/components/my/MyAccount';
import { Suspense } from 'react';

const PersonalAccountPage = () => {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <MyAccount />
        </Suspense>
    );
};

export default PersonalAccountPage;
