'use client';

import React, { useEffect, useRef, useState } from 'react';
import ChatSidebar from '@features/chats/components/ChatSidebar';
import ChatWindow from '@features/chats/components/ChatWindow';
import { useChatSocket } from '@/hooks/useChatSocket';
import { ChatItem, ChatMessage } from '@features/chats/types';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth.context';
import { usePathname } from 'next/navigation';

interface ChatLayoutProps {
    initialChats: {
        chats: ChatItem[];
        total: number;
        page: number;
        totalPages: number;
    };
}

interface ChatUpdatedPayload {
    chatId: string;
    lastMessage?: ChatMessage | null;
    unreadCount?: number;
    chat?: Partial<ChatItem> & { id?: string };
}

const sortChatsByRecent = (list: ChatItem[]) =>
    [...list].sort((a, b) => {
        const timeA = new Date(
            a.lastMessage?.createdAt || a.updatedAt || 0
        ).getTime();
        const timeB = new Date(
            b.lastMessage?.createdAt || b.updatedAt || 0
        ).getTime();
        return timeB - timeA;
    });

const ChatLayout = ({ initialChats }: ChatLayoutProps) => {
    const pathname = usePathname();
    const { user } = useAuth();

    const [chats, setChats] = useState<ChatItem[]>(() =>
        sortChatsByRecent(initialChats.chats || [])
    );
    const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
    const [onlineUsers, setOnlineUsers] = useState<Record<string, boolean>>({});
    const { socket, isConnected } = useChatSocket();

    const selectedChatIdRef = useRef<string | null>(selectedChatId);

    useEffect(() => {
        selectedChatIdRef.current = selectedChatId;
    }, [selectedChatId]);

    useEffect(() => {
        if (!socket || !isConnected) return;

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
    }, [socket, isConnected, chats]);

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

        const handleChatUpdated = (payload: ChatUpdatedPayload) => {
            const targetId = payload.chat?.id || payload.chatId;
            if (!targetId) return;

            setChats((prev) => {
                const existingIndex = prev.findIndex((c) => c.id === targetId);
                const isCurrentlyOpen = selectedChatIdRef.current === targetId;

                const nextLastMessage =
                    payload.lastMessage !== undefined
                        ? payload.lastMessage
                        : payload.chat?.lastMessage !== undefined
                          ? payload.chat.lastMessage
                          : existingIndex !== -1
                            ? prev[existingIndex].lastMessage
                            : null;

                const isFromMe = Boolean(
                    user?.id && nextLastMessage?.senderId === user.id
                );

                const resolvedUnread =
                    isCurrentlyOpen || isFromMe
                        ? 0
                        : (payload.unreadCount ??
                          payload.chat?.unreadCount ??
                          (existingIndex !== -1
                              ? prev[existingIndex].unreadCount
                              : 0));

                const nextUpdatedAt =
                    nextLastMessage?.createdAt ||
                    payload.chat?.updatedAt ||
                    new Date().toISOString();

                if (existingIndex !== -1) {
                    const existing = prev[existingIndex];
                    const merged: ChatItem = {
                        ...existing,
                        ...(payload.chat || {}),
                        id: existing.id,
                        lastMessage: nextLastMessage,
                        unreadCount: resolvedUnread,
                        updatedAt: nextUpdatedAt,
                    };

                    const nextList = prev.map((chat, idx) =>
                        idx === existingIndex ? merged : chat
                    );
                    return sortChatsByRecent(nextList);
                }

                if (!payload.chat) {
                    return prev;
                }

                const newChatItem: ChatItem = {
                    ...(payload.chat as ChatItem),
                    id: targetId,
                    lastMessage: nextLastMessage,
                    unreadCount: resolvedUnread,
                    updatedAt: nextUpdatedAt,
                };

                return sortChatsByRecent([newChatItem, ...prev]);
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

    const handleAddChat = (item: ChatItem) => {
        setChats((prev) => {
            const exists = prev.some((c) => c.id === item.id);
            const next = exists
                ? prev.map((c) => (c.id === item.id ? { ...c, ...item } : c))
                : [item, ...prev];
            return sortChatsByRecent(next);
        });
        setSelectedChatId(item.id);
        window.history.replaceState(null, '', pathname);
    };

    const handleOpenNewChat = (item: ChatItem) => {
        setChats((prev) => {
            if (prev.some((c) => c.id === item.id)) return prev;
            return sortChatsByRecent([item, ...prev]);
        });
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
                    socket={socket}
                    isConnected={isConnected}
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
