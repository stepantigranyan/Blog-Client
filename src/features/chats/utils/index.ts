import { MessageChatAttributes } from '@features/chats/types';

export const generateDMtitle = (chat: MessageChatAttributes) => {
    if (chat.title) {
        return chat.title;
    }

    if (chat.isGroup) {
        return `${chat.members.reduce((acc, current) => (acc += current.username), '').slice(0, 20)}...`;
    }

    return chat.members[0].username;
};
