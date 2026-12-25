'use client';

import { FC, useRef, useState } from 'react';
import {
    ChatListAttributes,
    MessageChatAttributes,
} from '@features/chats/types';

import { Search, Users } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn, getInitials } from '@/lib/utils';
import { generateDMtitle } from '@features/chats/utils';

interface DMlistProps {
    initialTotalCount: number;
    initialDMs: ChatListAttributes[];
    selectDM: (attr: MessageChatAttributes) => void;
    selectedDM?: string;
}

const DMlist: FC<DMlistProps> = ({
    initialTotalCount,
    initialDMs,
    selectDM,
    selectedDM,
}) => {
    const [dms, setDms] = useState<ChatListAttributes[]>(initialDMs);
    const [totalCount, setTotalCount] = useState<number>(initialTotalCount);

    const offsetRef = useRef<number>(initialDMs.length);

    return (
        <aside className="w-full flex-col border bg-background rounded-lg">
            <div className="flex items-center justify-between border-b px-4 py-3 h-15">
                <h2 className="text-lg font-semibold tracking-tight">
                    Messages
                </h2>
            </div>

            <div className="p-3">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search..."
                        className="pl-8 bg-muted/50"
                    />
                </div>
            </div>

            <ScrollArea className="flex-1">
                <div className="flex flex-col gap-1 px-2 pb-3">
                    {dms.length === 0 ? (
                        <div className="py-10 text-center text-sm text-muted-foreground">
                            No conversations found.
                        </div>
                    ) : (
                        dms.map((item) => {
                            return (
                                <button
                                    key={item.chat.id}
                                    onClick={() => selectDM(item.chat)}
                                    className={cn(
                                        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-accent/60',
                                        selectedDM === item.chat.id &&
                                            'bg-accent text-accent-foreground'
                                    )}
                                >
                                    <div className="relative shrink-0">
                                        <Avatar className="h-11 w-11">
                                            <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                                {item.chat.isGroup ? (
                                                    <Users className="h-5 w-5" />
                                                ) : (
                                                    getInitials(
                                                        item.chat.members[0]
                                                            .firstName,
                                                        item.chat.members[0]
                                                            .lastName
                                                    )
                                                )}
                                            </AvatarFallback>
                                        </Avatar>
                                    </div>

                                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                                        <div className="flex items-center justify-between gap-2">
                                            <span>
                                                {generateDMtitle(item.chat)}
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            );
                        })
                    )}
                </div>
            </ScrollArea>
        </aside>
    );
};

export default DMlist;
