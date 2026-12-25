import {FC, useEffect, useState} from 'react';
import { MessageChatAttributes } from '@features/chats/types';
import { generateDMtitle } from '@features/chats/utils';
import { Users } from 'lucide-react';
import { Avatar, AvatarFallback } from '@components/ui/avatar';
import { getInitials } from '@/lib/utils';

interface DMProps {
    chat: MessageChatAttributes | null;
}

const DM: FC<DMProps> = ({ chat }) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [messages, setMessages] = useState();

    useEffect(() => {
        const getMessages = async () => {

        }
    }, []);

    if (!chat) {
        return (
            <div className="border h-full rounded-lg flex items-center justify-center">
                Choose chat
            </div>
        );
    }

    return (
        <div className="border h-full rounded-lg">
            <div className="flex items-center gap-x-5 border-b px-4 py-3 h-15">
                {chat.isGroup ? (
                    <Users />
                ) : (
                    <Avatar className='size-10'>
                        <AvatarFallback className='font-bold'>
                            {getInitials(
                                chat.members[0].firstName,
                                chat.members[0].lastName
                            )}
                        </AvatarFallback>
                    </Avatar>
                )}
                <span className="font-bold">{generateDMtitle(chat)}</span>
            </div>
        </div>
    );
};

export default DM;
