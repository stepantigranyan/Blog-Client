'use client';

import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import MyPosts from '@features/post/components/MyPosts';
import Profile from '@features/user/components/Profile';
import EditProfile from '@features/user/components/EditProfile';
import Security from '@features/user/components/Security';

const MyAccount = () => {
    return (
        <div className="mx-auto max-w-3xl py-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Account Settings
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
                    <TabsTrigger value="edit" className="cursor-pointer">
                        Edit
                    </TabsTrigger>
                    <TabsTrigger value="security" className="cursor-pointer">
                        Security
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="posts">
                    <MyPosts />
                </TabsContent>

                <TabsContent value="profile">
                    <Profile />
                </TabsContent>

                <TabsContent value="edit" className="space-y-6">
                    <EditProfile />
                </TabsContent>

                <TabsContent value="security" className="space-y-6">
                    <Security />
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default MyAccount;
