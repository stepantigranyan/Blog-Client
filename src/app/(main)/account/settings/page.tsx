'use client';

import Settings from '@features/user/my/components/Settings';
import { Suspense } from 'react';
import { Spinner } from '@components/ui/spinner';

const AccountSettingsPage = () => {
    return (
        <Suspense fallback={<Spinner className="size-10" />}>
            <Settings />
        </Suspense>
    );
};

export default AccountSettingsPage;
