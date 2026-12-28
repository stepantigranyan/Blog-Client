import { cookies } from "next/headers";
import { chatApiService } from "@features/chats/services";

async function getCookieHeader() {
    const cookieStore = await cookies();
    return cookieStore.toString();
}

export async function getInitialChatsQuery(page = 1, limit = 20) {
    try {
        const cookieHeader = await getCookieHeader();
        return await chatApiService.getUserChats(page, limit, cookieHeader);
    } catch (error) {
        console.error("Failed to fetch user chats:", error);
        return { chats: [], total: 0, page: 1, totalPages: 1 };
    }
}

export async function getChatDetailsQuery(chatId: string) {
    try {
        const cookieHeader = await getCookieHeader();
        return await chatApiService.getChatDetails(chatId, cookieHeader);
    } catch (error) {
        console.error("Failed to fetch chat details:", error);
        return null;
    }
}

export async function getChatMessagesQuery(
    chatId: string,
    limit = 30,
    offset = 0,
) {
    try {
        const cookieHeader = await getCookieHeader();
        return await chatApiService.getChatMessages(
            chatId,
            limit,
            offset,
            cookieHeader,
        );
    } catch (error) {
        console.error("Failed to fetch chat messages:", error);
        return { rows: [], count: 0 };
    }
}