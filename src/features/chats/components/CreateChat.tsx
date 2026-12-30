'use client';

import React, {FC, useEffect, useRef, useState} from "react";
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Field, FieldGroup } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {Checkbox} from "@components/ui/checkbox";
import {CirclePlus, Loader2} from 'lucide-react';
import {UserAttributes} from "@features/auth/types";
import {useAuth} from "@/context/auth.context";
import {getUserSubscribers} from "@features/user/services";
import {createGroupChatAction} from "@features/chats/actions";
import {Socket} from "socket.io-client";

interface CreateChatProps {
    open: boolean;
    onOpen: (x: boolean) => void;
    socket: Socket | null;
    isConnected: boolean;
}

const CreateChat: FC<CreateChatProps> = ({ open, onOpen }) => {
    const { user } = useAuth();
    const [followers, setFollowers] = useState<Omit<UserAttributes, 'password'>[]>([]);

    const [loading, setLoading] = useState<boolean>(false);
    const [searched, setSearched] = useState<string>('');
    const [title, setTitle] = useState<string>('');

    const [members, setMembers] = useState<Omit<UserAttributes, 'password'>[]>([]);

    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleInput = (event: { target: { value: string } }) => {
        const { value } = event.target;
        setSearched(value);
    }

    const handleInputTitle = (event: { target: { value: string } }) => {
        const { value } = event.target;
        setTitle(value);
    }


    useEffect(() => {
        setLoading(true);
        const trimmed = searched.trim();

        const delay = trimmed ? 1000 : 0;

        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        if (!user) {
            return;
        }
        timerRef.current = setTimeout(async () => {
            const flwers = await getUserSubscribers(user.id, "followings", searched);

            if (!flwers) {
                setFollowers([]);
            }

            setFollowers(flwers!);
            setLoading(false);
        }, delay);
    }, [searched]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log('asas')
        try {
            const ids = [...members.map((x) => x.id)];
            await createGroupChatAction(title, ids);
        } catch (error) {
            console.log(error);
            return null;
        } finally {
            onOpen(false);
        }
    }


    return (
        <Dialog open={open} onOpenChange={onOpen}>
            <form action={handleSubmit}>
                <DialogTrigger
                    render={
                        <Button variant="ghost">
                            <CirclePlus />
                        </Button>
                    }
                />
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Create a group chat</DialogTitle>
                        <DialogDescription>
                            Name your group and select the people you&#39;d like
                            to add to start chatting.
                        </DialogDescription>
                    </DialogHeader>
                    <FieldGroup>
                        <Field>
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" name="title"  onChange={handleInputTitle}/>
                        </Field>
                    </FieldGroup>
                    <FieldGroup>
                        <Field>
                            <Label htmlFor="members">Members</Label>
                            <Input id="members" name="members" placeholder="Search..." onChange={handleInput}/>
                        </Field>
                        <div
                            className='w-full h-30 flex flex-col space-y-1 overflow-y-auto overflow-x-hidden scrollbar-none p-1  border rounded-lg'
                        >
                            {loading ? <Loader2 className='size-5 animate-spin' /> :
                                followers.map((follower) => (
                                    <div className='flex items-center justify-between p-2' key={follower.username}>
                                        <span>{follower.username}</span>
                                        <Checkbox defaultChecked={members.some((x) => x.id === follower.id)} onCheckedChange={(e) => {
                                            if (e) {
                                                setMembers((prev) => ([...prev, follower]))
                                            } else {
                                                setMembers((prev) => prev.filter((x) => x.id !== follower.id))
                                            }
                                        }}/>
                                    </div>
                                ))
                            }

                        </div>
                        {
                            members.length !== 0 && <div className='gap-x-3 gap-y-1 flex flex-wrap'>Chat with:
                                {members.map((member) => <span key={member.id}>{member.username}</span>)}
                            </div>
                        }
                    </FieldGroup>
                    <DialogFooter>
                        <DialogClose
                            render={<Button className='cursor-pointer' variant="outline" onClick={() => {
                                setMembers([]);
                                setTitle('');
                                setSearched('');
                                setFollowers([]);
                            }}>Cancel</Button>}
                        />
                        <Button className='cursor-pointer' type="submit">Create</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
};

export default CreateChat;
