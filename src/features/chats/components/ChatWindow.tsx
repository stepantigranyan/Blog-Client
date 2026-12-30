'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
    ArrowLeft,
    Send,
    MoreVertical,
    Trash2,
    User,
    Users,
} from 'lucide-react';
import { Socket } from 'socket.io-client';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { InputGroupInput } from '@/components/ui/input-group';
import { chatApiService } from '@features/chats/services';
import {
    deleteChatAction,
    deleteMessageAction,
    editMessageAction,
    sendMessageFallbackAction,
    startDirectChatAction,
} from '@features/chats/actions';
import {
    ChatItem,
    ChatMessage as ChatMessageAttributes,
} from '@features/chats/types';
import { cn } from '@/lib/utils';
import { useSearchParams } from 'next/navigation';
import ChatMessage from '@features/chats/components/ChatMessage';

interface ChatWindowProps {
    chat: ChatItem | null;
    currentUserId: string;
    socket: Socket | null;
    isConnected: boolean;
    isOtherUserOnline?: boolean;
    onBackMobile: () => void;
    onChatDeleted: (chatId: string) => void;
    onChatAdd: (item: ChatItem) => void;
}

const ChatWindow = ({
    chat,
    currentUserId,
    socket,
    isConnected,
    isOtherUserOnline = false,
    onBackMobile,
    onChatDeleted,
    onChatAdd,
}: ChatWindowProps) => {
    const searchParams = useSearchParams();
    const searchedUser = searchParams.get('to');

    const [messages, setMessages] = useState<ChatMessageAttributes[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [draft, setDraft] = useState<string>('');
    const [isTyping, setIsTyping] = useState<boolean>(false);

    const bottomRef = useRef<HTMLDivElement | null>(null);
    const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const isInitialLoadRef = useRef(true);

    const [loadingMore, setLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);


    const scrollContainerRef = useRef<HTMLDivElement | null>(null);
    const isLoadingMoreRef = useRef(false);

    useEffect(() => {
        if (!chat) {
            if (searchedUser) {
                setMessages([]);
                return;
            } else {
                return;
            }
        }

        let isMounted = true;
        isInitialLoadRef.current = true;
        setLoading(true);
        setHasMore(true);
        setIsTyping(false);

        chatApiService
            .getChatMessages(chat.id, 40, 0)
            .then((res) => {
                if (!isMounted) return;
                const rows = Array.isArray(res) ? res : res.rows || [];
                if (rows.length < 40) setHasMore(false);
                const ordered = [...rows].reverse();
                setMessages(ordered);

                const lastMsg = ordered[ordered.length - 1];
                if (lastMsg && socket) {
                    socket.emit('message:read', {
                        chatId: chat.id,
                        lastReadMessageId: lastMsg.id,
                    });
                }
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });

        socket?.emit('chat:join', chat.id);

        return () => {
            isMounted = false;
            socket?.emit('chat:leave', chat.id);
        };
    }, [chat?.id, socket]);

    useEffect(() => {
        if (!socket || !chat) return;

        const handleMessageDelete = ({
            messageId,
            chatId,
        }: {
            messageId: string;
            chatId: string;
            newLastMessage: ChatMessageAttributes | null;
        }) => {
            if (chat.id === chatId) {
                setMessages((prev) =>
                    prev.filter((msg) => msg.id !== messageId)
                );
            }
        };

        const handleNewMessage = (newMsg: ChatMessageAttributes) => {
            if (newMsg.chatId !== chat.id) return;

            setMessages((prev) => {
                if (prev.some((m) => m.id === newMsg.id)) return prev;
                return [...prev, newMsg];
            });

            if (newMsg.senderId !== currentUserId) {
                socket.emit('message:read', {
                    chatId: chat.id,
                    lastReadMessageId: newMsg.id,
                });
            }
        };

        const handleEditMessage = (data: {
            messageId: string;
            content: string;
        }) => {
            setMessages((prev) =>
                prev.map((item) =>
                    item.id === data.messageId
                        ? { ...item, content: data.content }
                        : item
                )
            );
        };

        const handleTyping = (data: {
            chatId: string;
            userId: string;
            isTyping: boolean;
        }) => {
            if (data.chatId === chat.id && data.userId !== currentUserId) {
                setIsTyping(data.isTyping);
            }
        };

        socket.on('message:new', handleNewMessage);
        socket.on('typing:update', handleTyping);
        socket.on('message:delete', handleMessageDelete);
        socket.on('message:update', handleEditMessage);

        return () => {
            socket.off('message:new', handleNewMessage);
            socket.off('typing:update', handleTyping);
            socket.off('message:delete', handleMessageDelete);
            socket.off('message:update', handleEditMessage);
        };
    }, [socket, currentUserId, chat?.id]);

    const lastMessageId = messages[messages.length - 1]?.id;
    const prevLastMessageIdRef = useRef<string | undefined>(undefined);

    useEffect(() => {
        if (!lastMessageId) return;

        if (isLoadingMoreRef.current) {
            isLoadingMoreRef.current = false;
            prevLastMessageIdRef.current = lastMessageId;
            return;
        }

        if (
            isInitialLoadRef.current ||
            prevLastMessageIdRef.current !== lastMessageId
        ) {
            bottomRef.current?.scrollIntoView({
                behavior: isInitialLoadRef.current ? 'instant' : 'smooth',
            });
            isInitialLoadRef.current = false;
        }

        prevLastMessageIdRef.current = lastMessageId;
    }, [lastMessageId]);

    if (!chat && !searchedUser) {
        return (
            <div className="hidden flex-1 items-center justify-center text-sm text-muted-foreground md:flex">
                Choose
            </div>
        );
    }

    const loadMoreMessages = async () => {
        if (!chat || loadingMore || !hasMore || loading) return;

        const container = scrollContainerRef.current;
        const prevScrollHeight = container?.scrollHeight || 0;

        setLoadingMore(true);
        isLoadingMoreRef.current = true;

        try {
            const res = await chatApiService.getChatMessages(
                chat.id,
                40,
                messages.length
            );
            const rows = Array.isArray(res) ? res : res.rows || [];

            if (rows.length < 40) {
                setHasMore(false);
            }

            if (rows.length > 0) {
                const orderedOlder = [...rows].reverse();
                setMessages((prev) => {
                    const existingIds = new Set(prev.map((m) => m.id));
                    const uniqueOlder = orderedOlder.filter(
                        (m) => !existingIds.has(m.id)
                    );
                    return [...uniqueOlder, ...prev];
                });

                requestAnimationFrame(() => {
                    if (container) {
                        const newScrollHeight = container.scrollHeight;
                        container.scrollTop =
                            newScrollHeight - prevScrollHeight;
                    }
                });
            } else {
                isLoadingMoreRef.current = false;
            }
        } catch {
            isLoadingMoreRef.current = false;
        } finally {
            setLoadingMore(false);
        }
    };

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        if (e.currentTarget.scrollTop <= 50) {
            loadMoreMessages();
        }
    };

    const chatTitle = searchedUser || chat!.title;

    const handleInputChange = (value: string) => {
        setDraft(value);
        if (!socket || !isConnected) return;

        if (chat) {
            socket.emit('typing:start', chat.id);

            if (typingTimeoutRef.current)
                clearTimeout(typingTimeoutRef.current);
            typingTimeoutRef.current = setTimeout(() => {
                socket.emit('typing:stop', chat.id);
            }, 1500);
        }
    };

    const appendUniqueMessage = (msg: ChatMessageAttributes) => {
        setMessages((prev) =>
            prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]
        );
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        const content = draft.trim();
        if (!content) return;

        setDraft('');
        if (chat) {
            socket?.emit('typing:stop', chat.id);
            if (socket && isConnected) {
                socket.emit(
                    'message:send',
                    { chatId: chat.id, content },
                    async (res: { ok: boolean }) => {
                        if (!res?.ok) {
                            const fallback = await sendMessageFallbackAction(
                                chat.id,
                                content
                            );
                            if (fallback.success && fallback.data) {
                                appendUniqueMessage(fallback.data);
                            }
                        }
                    }
                );
            } else {
                const fallback = await sendMessageFallbackAction(
                    chat.id,
                    content
                );
                if (fallback.success && fallback.data) {
                    appendUniqueMessage(fallback.data);
                }
            }
        } else {
            if (socket && isConnected) {
                socket.emit(
                    'message:send',
                    { recipientUsername: searchedUser, content },
                    async (res: {
                        ok: boolean;
                        rawMessage?: ChatMessageAttributes;
                        message?: ChatMessageAttributes;
                        chatId?: string;
                    }) => {
                        const sentMsg = res?.rawMessage || res?.message;
                        if (res?.ok && sentMsg && res.chatId) {
                            appendUniqueMessage(sentMsg);
                            onChatAdd({
                                id: res.chatId,
                                type: 'DIRECT',
                                title: searchedUser!,
                                lastMessage: sentMsg,
                            } as ChatItem);
                        } else {
                            const newChat = await startDirectChatAction(
                                searchedUser!
                            );
                            if (newChat.success) {
                                const fallback =
                                    await sendMessageFallbackAction(
                                        newChat.data.id,
                                        content
                                    );
                                if (fallback.success && fallback.data) {
                                    appendUniqueMessage(fallback.data);
                                    onChatAdd({
                                        ...newChat.data,
                                        title: searchedUser!,
                                        lastMessage: fallback.data,
                                    });
                                }
                            }
                        }
                    }
                );
            } else {
                const newChat = await startDirectChatAction(searchedUser!);
                if (newChat.success) {
                    const fallback = await sendMessageFallbackAction(
                        newChat.data.id,
                        content
                    );
                    if (fallback.success && fallback.data) {
                        appendUniqueMessage(fallback.data);
                        onChatAdd({
                            ...newChat.data,
                            title: searchedUser!,
                            lastMessage: fallback.data,
                        });
                    }
                }
            }
        }
    };

    const handleDeleteChat = async () => {
        if (chat) {
            const res = await deleteChatAction(chat.id);
            if (res.success) {
                onChatDeleted(chat.id);
            }
        }
    };

    const handleDeleteMessage = async (messageId: string) => {
        if (socket && isConnected) {
            socket.emit(
                'message:delete',
                { messageId },
                async (res: { ok: boolean }) => {
                    if (res?.ok) {
                        setMessages((prev) =>
                            prev.filter((item) => item.id !== messageId)
                        );
                    } else {
                        const fallback = await deleteMessageAction(messageId);
                        if (fallback?.success) {
                            setMessages((prev) =>
                                prev.filter((item) => item.id !== messageId)
                            );
                        }
                    }
                }
            );
        } else {
            const res = await deleteMessageAction(messageId);
            if (res?.success) {
                setMessages((prev) =>
                    prev.filter((item) => item.id !== messageId)
                );
            }
        }
    };

    const handleEditMessage = async (messageId: string, content: string) => {
        if (socket && isConnected) {
            socket.emit(
                'message:update',
                { messageId, content },
                async (res: { ok: boolean }) => {
                    if (res?.ok) {
                        setMessages((prev) =>
                            prev.map((item) =>
                                item.id === messageId
                                    ? { ...item, content }
                                    : { ...item }
                            )
                        );
                    } else {
                        const fallback = await editMessageAction(
                            messageId,
                            content
                        );
                        if (fallback?.success) {
                            setMessages((prev) =>
                                prev.map((item) =>
                                    item.id === messageId
                                        ? { ...item, content }
                                        : { ...item }
                                )
                            );
                        }
                    }
                }
            );
        } else {
            const res = await editMessageAction(messageId, content);
            if (res?.success) {
                setMessages((prev) =>
                    prev.map((item) =>
                        item.id === messageId
                            ? { ...item, content }
                            : { ...item }
                    )
                );
            }
        }
    };

    return (
        <section className="flex h-full min-h-0 flex-1 flex-col bg-background">
            <header className="flex items-center justify-between border-b px-4 py-3">
                <div className="flex items-center gap-3">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={onBackMobile}
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Button>

                    <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        {chat?.type === 'GROUP' ? (
                            <Users className="h-4 w-4" />
                        ) : (
                            <User className="h-4 w-4" />
                        )}
                        {chat?.type === 'DIRECT' && isOtherUserOnline && (
                            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-background" />
                        )}
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold leading-none">
                            {chatTitle}
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                            {isTyping ? (
                                <span className="font-medium text-primary">
                                    Typing...
                                </span>
                            ) : chat?.type === 'GROUP' ? (
                                'Group Chat'
                            ) : isOtherUserOnline ? (
                                <span className="text-emerald-600">Online</span>
                            ) : (
                                'Offline'
                            )}
                        </p>
                    </div>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger
                        render={
                            <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        }
                    ></DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem
                            onClick={handleDeleteChat}
                            className="text-destructive"
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete chat
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </header>

            <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className="flex-1 overflow-y-auto bg-muted/10 p-4 scrollbar-none"
            >
                {loadingMore && (
                    <p className="py-2 text-center text-xs text-muted-foreground">
                        Loading older messages...
                    </p>
                )}

                {loading ? (
                    <p className="py-10 text-center text-sm text-muted-foreground">
                        Loading...
                    </p>
                ) : messages.length === 0 ? (
                    <p className="py-10 text-center text-sm text-muted-foreground">
                        Start
                    </p>
                ) : (
                    messages.map((msg, index) => {
                        const isMine = msg.senderId === currentUserId;
                        return (
                            <div
                                key={msg.id}
                                className={cn(
                                    'flex max-w-[75%] flex-col',
                                    isMine
                                        ? 'ml-auto items-end'
                                        : 'mr-auto items-start'
                                )}
                            >
                                <ChatMessage
                                    message={msg}
                                    nextMessage={messages[index + 1]}
                                    isMine={isMine}
                                    onDelete={handleDeleteMessage}
                                    onEdit={handleEditMessage}
                                />
                            </div>
                        );
                    })
                )}
                <div ref={bottomRef} />
            </div>

            <footer className="border-t bg-background p-3">
                <form onSubmit={handleSend} className="flex items-center gap-2">
                    <InputGroupInput
                        value={draft}
                        onChange={(e) => handleInputChange(e.target.value)}
                        placeholder="Type message..."
                        className="flex-1"
                    />
                    <Button
                        type="submit"
                        size="icon"
                        disabled={!draft.trim()}
                        className="shrink-0"
                    >
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </footer>
        </section>
    );
};

export default ChatWindow;
