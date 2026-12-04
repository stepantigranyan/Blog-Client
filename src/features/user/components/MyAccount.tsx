'use client';

import { useAuth } from '@/context/auth.context';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CalendarDays, User, Mail } from 'lucide-react';
import {formatToLongDate} from "@features/post/utils";

const MyAccount = () => {
    const { user } = useAuth();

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

            <Tabs defaultValue="profile" className="space-y-6">
                <TabsList className="grid w-full grid-cols-3 sm:w-[400px]">
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                    <TabsTrigger value="edit">Edit</TabsTrigger>
                    <TabsTrigger value="security">Security</TabsTrigger>
                </TabsList>

                <TabsContent value="profile">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">
                                Personal Details
                            </CardTitle>
                            <CardDescription>
                                Your public and contact information.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                    Email
                                </span>
                                <span className="font-medium">
                                    {user?.email}
                                </span>
                            </div>

                            <Separator />

                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-muted-foreground">
                                    <User className="h-4 w-4" />
                                    Username
                                </span>
                                <span className="font-medium">
                                    {user?.username}
                                </span>
                            </div>

                            <Separator />

                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-muted-foreground">
                                    <CalendarDays className="h-4 w-4" />
                                    Member Since
                                </span>
                                <span className="font-medium">
                                    {formatToLongDate(user!.createdAt)}
                                </span>
                            </div>
                        </CardContent>

                        <CardFooter className="flex justify-end gap-2 border-t pt-6">
                            <Button variant="default">Log Out</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="edit" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Public Profile</CardTitle>
                            <CardDescription>
                                This information will be displayed publicly on
                                your profile.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <Separator />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">Username</Label>
                                    <Input
                                        id="firstName"
                                        defaultValue={user?.username}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        defaultValue={user?.email}
                                    />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2 border-t pt-6">
                            <Button variant="outline">Cancel</Button>
                            <Button>Save Changes</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="security" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Password</CardTitle>
                            <CardDescription>
                                Update your password to keep your account
                                secure.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="currentPassword">
                                    Current Password
                                </Label>
                                <Input id="currentPassword" type="password" />
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="newPassword">
                                        New Password
                                    </Label>
                                    <Input id="newPassword" type="password" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword">
                                        Confirm New Password
                                    </Label>
                                    <Input
                                        id="confirmPassword"
                                        type="password"
                                    />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end border-t pt-6">
                            <Button>Update Password</Button>
                        </CardFooter>
                    </Card>

                    <Card className="border-destructive/50">
                        <CardHeader>
                            <CardTitle className="text-destructive">
                                Delete Account
                            </CardTitle>
                            <CardDescription>
                                Permanently delete your account and all
                                associated data. This action cannot be undone.
                            </CardDescription>
                        </CardHeader>
                        <CardFooter className="flex justify-end border-t pt-6">
                            <Button variant="destructive">
                                Delete Account
                            </Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default MyAccount;
