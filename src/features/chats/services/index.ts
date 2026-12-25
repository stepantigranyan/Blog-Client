import { api } from '@/http';
import { ChatListResponse } from '@features/chats/types';

export const getChats = async (offset: number) => {
    try {
        const response = await api.get<ChatListResponse>('/chat', {
            params: {
                offset,
            },
        });

        return response.data;
    } catch (error) {
        console.error(error);
        return null;
    }
};
