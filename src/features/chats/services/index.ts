import { api } from '@/http';
import { ChatItem, ChatMessage } from '@features/chats/types';

const withServerCookies = (cookieHeader?: string) =>
    cookieHeader ? { headers: { Cookie: cookieHeader } } : {};

export const chatApiService = {
    async getUserChats(page = 1, limit = 20, cookieHeader?: string) {
        const res = await api.get<{
            chats: ChatItem[];
            total: number;
            page: number;
            totalPages: number;
        }>('/chats', {
            params: { page, limit },
            ...withServerCookies(cookieHeader),
        });

        return res.data;
    },

    async getChatDetails(chatId: string, cookieHeader?: string) {
        const { data } = await api.get<ChatItem>(
            `/chats/${chatId}`,
            withServerCookies(cookieHeader)
        );

        return data;
    },

    async getChatMessages(
        chatId: string,
        limit = 30,
        offset = 0,
        cookieHeader?: string
    ) {
        const { data } = await api.get<{
            data: { rows: ChatMessage[]; count: number };
        }>(`/messages/${chatId}`, {
            params: { limit, offset },
            ...withServerCookies(cookieHeader),
        });
        return data.data;
    },

    async getOrCreateDirectChat(targetUsername: string, cookieHeader?: string) {
        const { data } = await api.post<ChatItem>(
            '/chats/direct',
            { targetUsername },
            withServerCookies(cookieHeader)
        );

        return data;
    },

    async createGroupChat(
        name: string,
        memberIds: string[],
        cookieHeader?: string
    ) {
        const { data } = await api.post<ChatItem>(
            '/chats/group',
            { name, memberIds },
            withServerCookies(cookieHeader)
        );

        return data;
    },

    async sendMessageRest(
        chatId: string,
        content: string,
        cookieHeader?: string
    ) {
        const { data } = await api.post<{ data: ChatMessage }>(
            `/messages/${chatId}`,
            { content },
            withServerCookies(cookieHeader)
        );

        return data.data;
    },

    async deleteChat(chatId: string, cookieHeader?: string) {
        const { data } = await api.delete<{ success: boolean }>(
            `/chats/${chatId}`,
            withServerCookies(cookieHeader)
        );

        return data;
    },

    async deleteMessage(messageId: string, cookieHeader?: string) {
        const { data } = await api.delete(`/messages/item/${messageId}`, {
            headers: cookieHeader ? { Cookie: cookieHeader } : undefined,
        });
        return data;
    },

    async editMessage(
        messageId: string,
        content: string,
        cookieHeader?: string
    ): Promise<ChatMessage> {
        const response = await api.patch<{ data: ChatMessage }>(
            `/messages/item/${messageId}`,
            { content },
            {
                headers: cookieHeader ? { Cookie: cookieHeader } : undefined,
            }
        );

        return response.data.data ?? (response.data as unknown as ChatMessage);
    },
};
