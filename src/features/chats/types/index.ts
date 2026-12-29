export interface ChatUser {
    id: string;
    username: string;
    firstName?: string;
    lastName?: string;
    email?: string;
}

export interface ChatMessage {
    id: string;
    chatId: string;
    senderId: string | null;
    content: string;
    createdAt: string;
    updatedAt: string;
    sender?: ChatUser;
}

export interface ChatItem {
    id: string;
    type: 'DIRECT' | 'GROUP';
    title: string;
    otherUser: ChatUser | null;
    lastMessage: ChatMessage | null;
    lastReadMessageId: string | null;
    unreadCount: number;
    updatedAt: string;
    recipientUsername?: string;
}
