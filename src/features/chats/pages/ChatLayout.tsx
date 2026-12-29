'use client';

import React, { useEffect, useRef, useState } from 'react';
import ChatSidebar from '@features/chats/components/ChatSidebar';
import ChatWindow from '@features/chats/components/ChatWindow';
import { useChatSocket } from '@/hooks/useChatSocket';
import { ChatItem, ChatMessage } from '@features/chats/types';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth.context';
import { usePathname, useRouter } from 'next/navigation';

interface ChatLayoutProps {
    initialChats: ChatItem[];
}

const ChatLayout = ({ initialChats }: ChatLayoutProps) => {
    const router = useRouter();
    const pathname = usePathname();

    const { user } = useAuth();
    const [chats, setChats] = useState<ChatItem[]>(initialChats);
    const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
    const [onlineUsers, setOnlineUsers] = useState<Record<string, boolean>>({});
    const { socket, isConnected } = useChatSocket();

    const selectedChatIdRef = useRef<string | null>(selectedChatId);

    useEffect(() => {
        selectedChatIdRef.current = selectedChatId;
    }, [selectedChatId]);

    useEffect(() => {
        if (isConnected) {
            router.refresh();
        }
    }, [isConnected, router]);

    useEffect(() => {
        if (!socket) return;

        const userIds = Array.from(
            new Set(
                chats
                    .map((c) => c.otherUser?.id)
                    .filter((id): id is string => Boolean(id))
            )
        );

        if (userIds.length > 0) {
            socket.emit(
                'get_online_users',
                userIds,
                (statuses: Record<string, boolean>) => {
                    setOnlineUsers((prev) => ({ ...prev, ...statuses }));
                }
            );
        }
    }, [socket, chats.length]);

    useEffect(() => {
        if (!socket) return;

        const handleUserStatus = ({
            userId,
            isOnline,
        }: {
            userId: string;
            isOnline: boolean;
        }) => {
            setOnlineUsers((prev) => ({ ...prev, [userId]: isOnline }));
        };

        const handleChatUpdated = (payload: {
            chatId: string;
            lastMessage: ChatMessage;
        }) => {
            setChats((prev) => {
                const updated = prev.map((chat) => {
                    if (chat.id !== payload.chatId) return chat;

                    const isCurrentlyOpen =
                        selectedChatIdRef.current === chat.id;
                    const isFromMe = payload.lastMessage.senderId === user?.id;

                    return {
                        ...chat,
                        lastMessage: payload.lastMessage,
                        unreadCount:
                            isCurrentlyOpen || isFromMe
                                ? 0
                                : (chat.unreadCount || 0) + 1,
                    };
                });

                return [...updated].sort(
                    (a, b) =>
                        new Date(
                            b.lastMessage?.createdAt || b.updatedAt
                        ).getTime() -
                        new Date(
                            a.lastMessage?.createdAt || a.updatedAt
                        ).getTime()
                );
            });
        };

        socket.on('user_status', handleUserStatus);
        socket.on('chat:updated', handleChatUpdated);

        return () => {
            socket.off('user_status', handleUserStatus);
            socket.off('chat:updated', handleChatUpdated);
        };
    }, [socket, user?.id]);

    const handleSelectChat = (chatId: string) => {
        setSelectedChatId(chatId);
        setChats((prev) =>
            prev.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c))
        );
        window.history.replaceState(null, '', pathname);
    };

    const handleChatDeleted = (chatId: string) => {
        setChats((prev) => prev.filter((c) => c.id !== chatId));
        if (selectedChatId === chatId) {
            setSelectedChatId(null);
        }
    };

    const handleChatUpdated = (payload: {
        chatId: string;
        lastMessage: ChatMessage;
        chat?: ChatItem;
    }) => {
        setChats((prev) => {
            const exists = prev.some((chat) => chat.id === payload.chatId);
            let nextChats: ChatItem[];

            if (exists) {
                nextChats = prev.map((chat) => {
                    if (chat.id !== payload.chatId) return chat;
                    const isCurrentlyOpen =
                        selectedChatIdRef.current === chat.id;
                    const isFromMe = payload.lastMessage.senderId === user?.id;
                    return {
                        ...chat,
                        lastMessage: payload.lastMessage,
                        unreadCount:
                            isCurrentlyOpen || isFromMe
                                ? 0
                                : (chat.unreadCount || 0) + 1,
                    };
                });
            } else if (payload.chat) {
                const isFromMe = payload.lastMessage.senderId === user?.id;
                nextChats = [
                    {
                        ...payload.chat,
                        lastMessage: payload.lastMessage,
                        unreadCount: isFromMe ? 0 : 1,
                    },
                    ...prev,
                ];
            } else {
                return prev;
            }

            return [...nextChats].sort(
                (a, b) =>
                    new Date(
                        b.lastMessage?.createdAt || b.updatedAt
                    ).getTime() -
                    new Date(a.lastMessage?.createdAt || a.updatedAt).getTime()
            );
        });
    };

    const handleAddChat = (item: ChatItem) => {
        setChats((prev) =>
            prev.some((c) => c.id === item.id) ? prev : [item, ...prev]
        );
        setSelectedChatId(item.id);
        window.history.replaceState(null, '', pathname);
    };

    const handleOpenNewChat = (item: ChatItem) => {
        setChats((prev) => [item, ...prev]);
    };

    const selectedChat = chats.find((c) => c.id === selectedChatId) || null;
    const isOtherUserOnline =
        selectedChat?.type === 'DIRECT' && selectedChat.otherUser?.id
            ? Boolean(onlineUsers[selectedChat.otherUser.id])
            : false;

    return (
        <div className="flex h-150 w-full overflow-hidden rounded-xl border bg-background">
            <div
                className={cn(
                    'h-full w-full md:w-auto',
                    selectedChatId ? 'hidden md:flex' : 'flex'
                )}
            >
                <ChatSidebar
                    chats={chats}
                    selectedChatId={selectedChatId}
                    onlineUsers={onlineUsers}
                    onSelectChat={handleSelectChat}
                    onOpenNewChat={handleOpenNewChat}
                />
            </div>

            <div
                className={cn(
                    'h-full flex-1',
                    selectedChatId ? 'flex' : 'hidden md:flex'
                )}
            >
                <ChatWindow
                    chat={selectedChat}
                    currentUserId={user?.id || ''}
                    socket={socket}
                    isConnected={isConnected}
                    isOtherUserOnline={isOtherUserOnline}
                    onBackMobile={() => setSelectedChatId(null)}
                    onChatDeleted={handleChatDeleted}
                    onChatAdd={handleAddChat}
                />
            </div>
        </div>
    );
};

export default ChatLayout;
