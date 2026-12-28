"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Send, MoreVertical, Trash2, User, Users } from "lucide-react";
import { Socket } from "socket.io-client";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { InputGroupInput } from "@/components/ui/input-group";
import { chatApiService } from "@features/chats/services";
import {
    deleteChatAction,
    sendMessageFallbackAction,
} from "@features/chats/actions";
import { ChatItem, ChatMessage } from "@features/chats/types";
import { cn } from "@/lib/utils";

interface ChatWindowProps {
    chat: ChatItem | null;
    currentUserId: string;
    socket: Socket | null;
    isConnected: boolean;
    isOtherUserOnline?: boolean;
    onBackMobile: () => void;
    onChatDeleted: (chatId: string) => void;
}

const ChatWindow = ({
                        chat,
                        currentUserId,
                        socket,
                        isConnected,
                        isOtherUserOnline = false,
                        onBackMobile,
                        onChatDeleted,
                    }: ChatWindowProps) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [loading, setLoading] = useState(false);
    const [draft, setDraft] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const bottomRef = useRef<HTMLDivElement | null>(null);
    const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (!chat) return;

        let isMounted = true;
        setLoading(true);
        setMessages([]);
        setIsTyping(false);

        chatApiService
            .getChatMessages(chat.id, 40, 0)
            .then((res) => {
                if (!isMounted) return;
                const rows = Array.isArray(res) ? res : res.rows || [];
                const ordered = [...rows].reverse();
                setMessages(ordered);

                const lastMsg = ordered[ordered.length - 1];
                if (lastMsg && socket) {
                    socket.emit("message:read", {
                        chatId: chat.id,
                        lastReadMessageId: lastMsg.id,
                    });
                }
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });

        socket?.emit("chat:join", chat.id);

        return () => {
            isMounted = false;
            socket?.emit("chat:leave", chat.id);
        };
    }, [chat?.id, socket]);

    // 2. Լսում ենք նոր հաղորդագրություններն ու typing event-ները
    useEffect(() => {
        if (!socket || !chat) return;

        const handleNewMessage = (newMsg: ChatMessage) => {
            if (newMsg.chatId !== chat.id) return;

            setMessages((prev) => {
                if (prev.some((m) => m.id === newMsg.id)) return prev;
                return [...prev, newMsg];
            });

            if (newMsg.senderId !== currentUserId) {
                socket.emit("message:read", {
                    chatId: chat.id,
                    lastReadMessageId: newMsg.id,
                });
            }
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

        socket.on("message:new", handleNewMessage);
        socket.on("typing:update", handleTyping);

        return () => {
            socket.off("message:new", handleNewMessage);
            socket.off("typing:update", handleTyping);
        };
    }, [socket, chat?.id, currentUserId]);

    // 3. Auto-scroll ներքև
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    if (!chat) {
        return (
            <div className="hidden flex-1 items-center justify-center text-sm text-muted-foreground md:flex">
                Ընտրեք զրույցը՝ հաղորդագրությունները տեսնելու համար
            </div>
        );
    }

    const chatTitle = chat.title || "Զրույց";

    const handleInputChange = (value: string) => {
        setDraft(value);
        if (!socket || !isConnected) return;

        socket.emit("typing:start", chat.id);

        if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = setTimeout(() => {
            socket.emit("typing:stop", chat.id);
        }, 1500);
    };

    const appendUniqueMessage = (msg: ChatMessage) => {
        setMessages((prev) => (prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]));
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        const content = draft.trim();
        if (!content) return;

        setDraft("");
        socket?.emit("typing:stop", chat.id);

        if (socket && isConnected) {
            socket.emit(
                "message:send",
                { chatId: chat.id, content },
                async (res: { ok: boolean }) => {
                    if (!res?.ok) {
                        const fallback = await sendMessageFallbackAction(chat.id, content);
                        if (fallback.success && fallback.data) {
                            appendUniqueMessage(fallback.data);
                        }
                    }
                }
            );
        } else {
            const fallback = await sendMessageFallbackAction(chat.id, content);
            if (fallback.success && fallback.data) {
                appendUniqueMessage(fallback.data);
            }
        }
    };

    const handleDelete = async () => {
        const res = await deleteChatAction(chat.id);
        if (res.success) {
            onChatDeleted(chat.id);
        }
    };

    return (
        <section className="flex h-full flex-1 flex-col bg-background">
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
                        {chat.type === "GROUP" ? (
                            <Users className="h-4 w-4" />
                        ) : (
                            <User className="h-4 w-4" />
                        )}
                        {chat.type === "DIRECT" && isOtherUserOnline && (
                            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-background" />
                        )}
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold leading-none">{chatTitle}</h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                            {isTyping ? (
                                <span className="font-medium text-primary">Typing...</span>
                            ) : chat.type === "GROUP" ? (
                                "Խմբային չատ"
                            ) : isOtherUserOnline ? (
                                <span className="text-emerald-600 dark:text-emerald-400">Online</span>
                            ) : (
                                "Offline"
                            )}
                        </p>
                    </div>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger render={                        <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                    </Button>}>

                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem
                            onClick={handleDelete}
                            className="text-destructive focus:text-destructive"
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete chat
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto bg-muted/10 p-4">
                {loading ? (
                    <p className="py-10 text-center text-sm text-muted-foreground">
                        Loading...
                    </p>
                ) : messages.length === 0 ? (
                    <p className="py-10 text-center text-sm text-muted-foreground">
                        Start
                    </p>
                ) : (
                    messages.map((msg) => {
                        const isMine = msg.senderId === currentUserId;
                        return (
                            <div
                                key={msg.id}
                                className={cn(
                                    "flex max-w-[75%] flex-col",
                                    isMine ? "ml-auto items-end" : "mr-auto items-start"
                                )}
                            >
                                <div
                                    className={cn(
                                        "break-words rounded-2xl px-3.5 py-2 text-sm",
                                        isMine
                                            ? "rounded-br-sm bg-primary text-primary-foreground"
                                            : "rounded-bl-sm bg-muted text-foreground"
                                    )}
                                >
                                    {msg.content}
                                </div>
                                <span className="mt-1 px-1 text-[10px] text-muted-foreground">
                  {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                  })}
                </span>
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