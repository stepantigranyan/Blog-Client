'use client';

import {FC, useState} from "react";
import {useAuth} from "@/context/auth.context";

import {Card, CardContent } from "@components/ui/card";

import {AtSign, Calendar, Mail, User} from "lucide-react";

import {formatToLongDate} from "@features/post/utils";

import {UserAttributes} from "@features/auth/types";
import {Button} from "@components/ui/button";

interface PublicProfileProps {
    profile: UserAttributes
}

const Profile: FC<PublicProfileProps> = ({ profile }) => {
    const { user } = useAuth();
    const [loading, setLoading] = useState<boolean>(false);

    const handleFollow = () => {

    }

    return (
            <Card className="w-full max-w-md overflow-hidden border-border/60 shadow-lg">
                <div className="relative h-28 bg-gradient-to-r from-primary/20 via-primary/10 to-secondary">
                    <div className="absolute inset-0 bg-[radial-gradient(#00000018_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#ffffff18_1px,transparent_1px)]" />
                </div>

                <CardContent className="relative px-6 pb-6 pt-0">
                    {/*<div className="-mt-10 mb-4 flex items-end justify-between">*/}
                    {/*    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-background bg-gradient-to-br from-primary to-primary/80 text-2xl font-bold tracking-wider text-primary-foreground shadow-md">*/}
                    {/*    </div>*/}
                    {/*</div>*/}

                    <div className="mb-6 space-y-1 flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight">
                                {profile.firstName} {profile.lastName}
                            </h2>
                            <p className="flex items-center gap-1 text-sm font-medium text-muted-foreground">
                                <AtSign className="h-3.5 w-3.5" />
                                <span>{profile.username}</span>
                            </p>
                        </div>
                        <div>
                            {user && (<Button>Follow</Button>)}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center gap-3.5 rounded-xl border border-border/50 bg-muted/40 p-3 transition-colors hover:bg-muted/70">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-primary shadow-xs">
                                <User className="h-4 w-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Full Name
                                </p>
                                <p className="truncate text-sm font-semibold">
                                    {profile.firstName} {profile.lastName}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3.5 rounded-xl border border-border/50 bg-muted/40 p-3 transition-colors hover:bg-muted/70">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-primary shadow-xs">
                                <AtSign className="h-4 w-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Username
                                </p>
                                <p className="truncate text-sm font-semibold">@{profile.username}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3.5 rounded-xl border border-border/50 bg-muted/40 p-3 transition-colors hover:bg-muted/70">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-primary shadow-xs">
                                <Mail className="h-4 w-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Email Address
                                </p>
                                <p className="truncate text-sm font-semibold group-hover:text-primary group-hover:underline">
                                    {profile.email}
                                </p>
                            </div>
                        </div>


                        <div className="flex items-center gap-3.5 rounded-xl border border-border/50 bg-muted/40 p-3 transition-colors hover:bg-muted/70">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-primary shadow-xs">
                                <Calendar className="h-4 w-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Member Since
                                </p>
                                <p className="truncate text-sm font-semibold">{formatToLongDate(profile.createdAt)}</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
    );
}

export default Profile;