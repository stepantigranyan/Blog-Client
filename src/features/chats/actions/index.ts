"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { chatApiService } from "@features/chats/services";

async function getCookieHeader() {
    const cookieStore = await cookies();
    return cookieStore.toString();
}

export async function startDirectChatAction(targetUserId: string) {
    try {
        const cookieHeader = await getCookieHeader();
        const chat = await chatApiService.getOrCreateDirectChat(
            targetUserId,
            cookieHeader,
        );

        revalidatePath("/messages");
        return { success: true as const, data: chat };
    } catch (error: any) {
        return {
            success: false as const,
            error: error?.response?.data?.message
        };
    }
}

export async function createGroupChatAction(name: string, memberIds: string[]) {
    try {
        const cookieHeader = await getCookieHeader();
        const chat = await chatApiService.createGroupChat(
            name,
            memberIds,
            cookieHeader,
        );

        revalidatePath("/messages");
        return { success: true as const, data: chat };
    } catch (error: any) {
        return {
            success: false as const,
            error: error?.response?.data?.message
        };
    }
}

export async function sendMessageFallbackAction(
    chatId: string,
    content: string,
) {
    try {
        const cookieHeader = await getCookieHeader();
        const message = await chatApiService.sendMessageRest(
            chatId,
            content,
            cookieHeader,
        );

        revalidatePath(`/messages/${chatId}`);
        return { success: true as const, data: message };
    } catch (error: any) {
        return {
            success: false as const,
            error: error?.response?.data?.message
        };
    }
}

export async function deleteChatAction(chatId: string) {
    try {
        const cookieHeader = await getCookieHeader();
        await chatApiService.deleteChat(chatId, cookieHeader);

        revalidatePath("/messages");
        return { success: true as const };
    } catch (error: any) {
        return {
            success: false as const,
            error: error?.response?.data?.message,
        };
    }
}