'use client';

import { Separator } from '@components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@components/ui/tabs';

import MyPosts from '@features/post/components/MyPosts';
import Profile from '@features/user/my/components/Profile';
import EditProfile from '@features/user/my/components/EditProfile';
import Security from '@features/user/my/components/Security';
import UsersList from '@features/user/my/components/UsersList';

const Settings = () => {
    return (
        <div className="mx-auto max-w-3xl py-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        My Profile
                    </h1>
                    <p className="text-muted-foreground">
                        Manage your profile information, security, and
                        notification preferences.
                    </p>
                </div>
            </div>

            <Separator />

            <Tabs defaultValue="posts" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4 sm:w-[400px]">
                    <TabsTrigger value="posts" className="cursor-pointer">
                        Posts
                    </TabsTrigger>
                    <TabsTrigger value="profile" className="cursor-pointer">
                        Profile
                    </TabsTrigger>
                    <TabsTrigger value="followers" className="cursor-pointer">
                        Followers
                    </TabsTrigger>
                    <TabsTrigger value="following" className="cursor-pointer">
                        Following
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="posts">
                    <MyPosts />
                </TabsContent>

                <TabsContent value="profile" className="space-y-5">
                    <Profile />
                    <EditProfile />
                    <Security />
                </TabsContent>

                <TabsContent value="followers" className="space-y-6">
                    <UsersList type="followings" />
                </TabsContent>

                <TabsContent value="following" className="space-y-6">
                    <UsersList type="followers" />
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default Settings;
