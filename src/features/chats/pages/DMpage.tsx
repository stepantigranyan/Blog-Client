'use client';

import { FC, useState } from 'react';
import {
    ChatListAttributes,
    MessageChatAttributes,
} from '@features/chats/types';
import DMlist from '@features/chats/components/DMlist';
import DM from '@features/chats/components/DM';

interface DMpageProps {
    initialTotalCount: number;
    initialDMs: ChatListAttributes[];
}

const DMpage: FC<DMpageProps> = ({ initialDMs, initialTotalCount }) => {
    const [selectedChat, setSelectedChat] =
        useState<MessageChatAttributes | null>(null);

    return (
        <section className="grid grid-cols-[1fr_2fr] gap-10 h-150">
            <DMlist
                initialDMs={initialDMs}
                initialTotalCount={initialTotalCount}
                selectDM={setSelectedChat}
                selectedDM={selectedChat?.id}
            />
            <DM chat={selectedChat} />
        </section>
    );
};

export default DMpage;
