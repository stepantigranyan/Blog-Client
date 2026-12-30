import { FC, useState } from 'react';
import { ChatMessage as ChatMessageAttributes } from '@features/chats/types';
import { cn } from '@/lib/utils';
import { Button } from '@components/ui/button';
import { Check, Pen, Trash2, X } from 'lucide-react';

interface ChatMessageProps {
    isMine: boolean;
    message: ChatMessageAttributes;
    nextMessage: ChatMessageAttributes;
    onDelete: (id: string) => Promise<void>;
    onEdit: (id: string, content: string) => Promise<void>;
}

const ChatMessage: FC<ChatMessageProps> = ({
    isMine,
    message,
    onDelete,
    nextMessage,
    onEdit,
}) => {
    const [editing, setEditing] = useState<boolean>(false);
    const [draft, setDraft] = useState<string>('');

    const getMinuteTimestamp = (dateStr: string) =>
        Math.floor(new Date(dateStr).getTime() / 60000);

    const isLastInGroup =
        !nextMessage ||
        message.senderId !== nextMessage.senderId ||
        getMinuteTimestamp(message.createdAt) !==
            getMinuteTimestamp(nextMessage.createdAt);

    const handleSubmit = async () => {
        if (draft.trim() === '') return;
        await onEdit(message.id, draft);
        setEditing(false);
    };

    const edited =
        new Date(message.createdAt).getTime() <
        new Date(message.updatedAt).getTime();

    return (
        <>
            <div
                className={cn(
                    'group relative wrap-break-word rounded-2xl px-3.5 py-3 text-sm',
                    isMine
                        ? 'rounded-br-sm bg-primary text-primary-foreground'
                        : 'rounded-bl-sm bg-muted text-foreground'
                )}
            >
                {editing ? (
                    <textarea
                        autoFocus={editing}
                        id="editedMessage"
                        className="break-all w-full resize-none field-sizing-content border-none outline-none"
                        defaultValue={message.content}
                        onChange={(e) => setDraft(e.target.value)}
                    />
                ) : (
                    message.content
                )}
                <div
                    className={cn(
                        `absolute top-0 ${!editing ? 'hidden' : 'flex'} items-start gap-1 bg-transparent w-15 pr-10 h-10`,
                        isMine &&
                            `right-full ${!editing && 'group-hover:flex'}`
                    )}
                >
                    {editing ? (
                        <>
                            <Button
                                disabled={message.content === draft}
                                variant="outline"
                                size="icon-xs"
                                className="cursor-pointer text-muted-foreground"
                                onClick={handleSubmit}
                            >
                                <Check />
                            </Button>
                            <Button
                                variant="destructive"
                                size="icon-xs"
                                className="cursor-pointer"
                                onClick={() => {
                                    setDraft(message.content);
                                    setEditing(false);
                                }}
                            >
                                <X />
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button
                                variant="outline"
                                size="icon-xs"
                                className="cursor-pointer text-muted-foreground"
                                onClick={() => setEditing(true)}
                            >
                                <Pen />
                            </Button>
                            <Button
                                variant="destructive"
                                size="icon-xs"
                                className="cursor-pointer"
                                onClick={() => onDelete(message.id)}
                            >
                                <Trash2 />
                            </Button>
                        </>
                    )}
                </div>
            </div>

            <span className="mt-1 px-1 text-[10px] text-muted-foreground">
                {edited
                    ? `Edited ${new Date(message.updatedAt).toLocaleTimeString(
                          [],
                          {
                              hour: '2-digit',
                              minute: '2-digit',
                          }
                      )}`
                    : isLastInGroup &&
                      new Date(message.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                      })}
            </span>
        </>
    );
};

export default ChatMessage;
