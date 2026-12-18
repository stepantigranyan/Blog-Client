'use client';

import { Separator } from '@components/ui/separator';

import EditProfile from '@features/user/my/components/EditProfile';
import Security from '@features/user/my/components/Security';
import Delete from "@features/user/my/components/Delete";

const Settings = () => {
    return (
        <div className="py-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Settings
                    </h1>
                    <p className="text-muted-foreground">
                        Manage your profile information, security, and
                        notification preferences.
                    </p>
                </div>
            </div>

            <Separator />

            <div className='grid grid-cols-1 gap-5 w-full'>
                <EditProfile />
                <Security />
                <Delete />
            </div>
        </div>
    );
};

export default Settings;
