import { ApiResponse } from '@/types';

export interface MessageUserAttributes {
    id: string;
    username: string;
    firstName: string;
    lastName: string;
}

export interface MessageChatAttributes {
    id: string;
    title: string | null;
    isGroup: boolean;
    members: MessageUserAttributes[];
}

export interface ChatListAttributes {
    chat: MessageChatAttributes;
}

export type ChatListResponse = ApiResponse<
    { count: number; rows: ChatListAttributes[] },
    never
>;
