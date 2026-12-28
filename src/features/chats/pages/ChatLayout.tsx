"use client";

import React, { useEffect, useState } from "react";
import ChatSidebar from "@features/chats/components/ChatSidebar";
import ChatWindow from "@features/chats/components/ChatWindow";
import { useChatSocket } from "@/hooks/useChatSocket";
import { ChatItem, ChatMessage } from "@features/chats/types";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth.context";

interface ChatLayoutProps {
    initialChats: ChatItem[];
}

const ChatLayout = ({ initialChats }: ChatLayoutProps) => {
    const { user } = useAuth();
    const [chats, setChats] = useState<ChatItem[]>(initialChats);
    const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
    const [onlineUsers, setOnlineUsers] = useState<Record<string, boolean>>({});
    const { socket, isConnected } = useChatSocket();

    useEffect(() => {
        if (!socket) return;

        // 1. Հարցնում ենք զրուցակիցների online ստատուսը միանալիս
        const userIds = initialChats
            .map((c) => c.otherUser?.id)
            .filter(Boolean) as string[];

        if (userIds.length > 0) {
            socket.emit(
                "get_online_users",
                userIds,
                (statuses: Record<string, boolean>) => {
                    setOnlineUsers(statuses);
                }
            );
        }

        // 2. Լսում ենք online ստատուսի փոփոխությունները
        const handleUserStatus = ({
                                      userId,
                                      isOnline,
                                  }: {
            userId: string;
            isOnline: boolean;
        }) => {
            setOnlineUsers((prev) => ({ ...prev, [userId]: isOnline }));
        };

        // 3. Լսում ենք չատի թարմացումները (նոր հաղորդագրություն)
        const handleChatUpdated = (payload: {
            chatId: string;
            lastMessage: ChatMessage;
        }) => {
            setChats((prev) => {
                const updated = prev.map((chat) => {
                    if (chat.id !== payload.chatId) return chat;

                    const isCurrentlyOpen = selectedChatId === chat.id;
                    const isFromMe = payload.lastMessage.senderId === user?.id;

                    return {
                        ...chat,
                        lastMessage: payload.lastMessage,
                        unreadCount:
                            isCurrentlyOpen || isFromMe ? 0 : (chat.unreadCount || 0) + 1,
                    };
                });

                return [...updated].sort(
                    (a, b) =>
                        new Date(b.lastMessage?.createdAt || b.updatedAt).getTime() -
                        new Date(a.lastMessage?.createdAt || a.updatedAt).getTime()
                );
            });
        };

        socket.on("user_status", handleUserStatus);
        socket.on("chat:updated", handleChatUpdated);

        return () => {
            socket.off("user_status", handleUserStatus);
            socket.off("chat:updated", handleChatUpdated);
        };
    }, [socket, selectedChatId, user?.id, initialChats]);

    const handleSelectChat = (chatId: string) => {
        setSelectedChatId(chatId);
        setChats((prev) =>
            prev.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c))
        );
    };

    const handleChatDeleted = (chatId: string) => {
        setChats((prev) => prev.filter((c) => c.id !== chatId));
        if (selectedChatId === chatId) {
            setSelectedChatId(null);
        }
    };

    const selectedChat = chats.find((c) => c.id === selectedChatId) || null;
    const isOtherUserOnline =
        selectedChat?.type === "DIRECT" && selectedChat.otherUser?.id
            ? Boolean(onlineUsers[selectedChat.otherUser.id])
            : false;

    return (
        <div className="flex h-150 w-full overflow-hidden rounded-xl border bg-background">
            <div
                className={cn(
                    "h-full w-full md:w-auto",
                    selectedChatId ? "hidden md:flex" : "flex"
                )}
            >
                <ChatSidebar
                    chats={chats}
                    selectedChatId={selectedChatId}
                    onlineUsers={onlineUsers}
                    onSelectChat={handleSelectChat}
                />
            </div>

            <div
                className={cn(
                    "h-full flex-1",
                    selectedChatId ? "flex" : "hidden md:flex"
                )}
            >
                <ChatWindow
                    chat={selectedChat}
                    currentUserId={user?.id || ""}
                    socket={socket}
                    isConnected={isConnected}
                    isOtherUserOnline={isOtherUserOnline}
                    onBackMobile={() => setSelectedChatId(null)}
                    onChatDeleted={handleChatDeleted}
                />
            </div>
        </div>
    );
};

export default ChatLayout;
