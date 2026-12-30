'use client';

import React, { useEffect, useState } from 'react';
import { Search, User, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { InputGroupInput } from '@/components/ui/input-group';
import { ChatItem } from '@features/chats/types';
import { cn } from '@/lib/utils';
import CreateChat from '@features/chats/components/CreateChat';
import { useSearchParams } from 'next/navigation';
import {Socket} from "socket.io-client";

interface ChatSidebarProps {
    chats: ChatItem[];
    selectedChatId: string | null;
    socket: Socket | null;
    isConnected: boolean;
    onlineUsers?: Record<string, boolean>;
    onSelectChat: (chatId: string) => void;
    onOpenNewChat?: (item: ChatItem) => void;
}

const ChatSidebar = ({
    chats,
    selectedChatId,
    socket,
    isConnected,
    onlineUsers = {},
    onSelectChat,
}: ChatSidebarProps) => {
    const searchParams = useSearchParams();


    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [search, setSearch] = useState('');
    const filteredChats = chats.filter((chat) =>
        (chat.title || '').toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        const chatWith = searchParams.get('to');

        if (!chatWith) return;
        const existingChat = chats.find(
            (chat) => chat.otherUser?.username === chatWith
        );

        if (existingChat) {
            onSelectChat(existingChat.id);
        }
    }, [searchParams.toString()]);

    return (
        <aside className="flex h-full w-full flex-col border-r bg-background md:w-80 lg:w-96">
            <div className="flex items-center justify-between gap-2 border-b p-4">
                <h1 className="text-lg font-bold tracking-tight">Messages</h1>

                <div className="flex items-center gap-2">
                    <CreateChat socket={socket} isConnected={isConnected} open={openDialog} onOpen={setOpenDialog} />
                </div>
            </div>

            <div className="border-b p-3">
                <div className="relative flex items-center">
                    <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" />
                    <InputGroupInput
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search"
                        className="pl-9"
                    />
                </div>
            </div>

            <ScrollArea className="min-h-0 flex-1">
                <div className="flex flex-col gap-1 p-2">
                    {filteredChats.length === 0 ? (
                        <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
                            <p className="text-sm text-muted-foreground">
                                No chats yet
                            </p>
                        </div>
                    ) : (
                        filteredChats.map((chat) => {
                            const isSelected = chat.id === selectedChatId;
                            const chatTitle = chat.title;
                            const isOnline =
                                chat.type === 'DIRECT' && chat.otherUser?.id
                                    ? Boolean(onlineUsers[chat.otherUser.id])
                                    : false;

                            return (
                                <button
                                    key={chat.id}
                                    onClick={() => onSelectChat(chat.id)}
                                    className={cn(
                                        'flex items-center gap-3 rounded-lg p-3 text-left transition-colors hover:bg-muted/60',
                                        isSelected && 'bg-muted'
                                    )}
                                >
                                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                        {chat.type === 'GROUP' ? (
                                            <Users className="h-5 w-5" />
                                        ) : (
                                            <User className="h-5 w-5" />
                                        )}
                                        {isOnline && (
                                            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-background" />
                                        )}
                                    </div>

                                    <div className="flex-1 overflow-hidden">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="truncate text-sm font-semibold">
                                                {chatTitle}
                                            </span>
                                            {chat.lastMessage && (
                                                <span className="shrink-0 text-[11px] text-muted-foreground">
                                                    {new Date(
                                                        chat.lastMessage
                                                            .createdAt
                                                    ).toLocaleTimeString([], {
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                    })}
                                                </span>
                                            )}
                                        </div>

                                        <div className="mt-0.5 flex items-center justify-between gap-2">
                                            <p className="truncate text-xs text-muted-foreground">
                                                {chat.lastMessage?.content ||
                                                    'No messages yet'}
                                            </p>
                                            {chat.unreadCount > 0 && (
                                                <Badge className="h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px]">
                                                    {chat.unreadCount}
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                </button>
                            );
                        })
                    )}
                </div>
            </ScrollArea>
        </aside>
    );
};

export default ChatSidebar;
