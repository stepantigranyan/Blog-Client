'use client';

import React, { useTransition, useState } from 'react';
import { MessageSquare, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { startDirectChatAction } from '@features/chats/actions';

interface StartDirectChatButtonProps {
    targetUserId: string;
    onChatCreated?: (chatId: string) => void;
}

const StartDirectChatButton = ({
    targetUserId,
    onChatCreated,
}: StartDirectChatButtonProps) => {
    const [isPending, startTransition] = useTransition();
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const handleClick = () => {
        setErrorMsg(null);
        startTransition(async () => {
            const result = await startDirectChatAction(targetUserId);

            if (!result.success) {
                setErrorMsg(result.error);
                return;
            }

            if (result.data?.id) {
                onChatCreated?.(result.data.id);
            }
        });
    };

    return (
        <div className="flex flex-col items-start gap-1">
            <Button
                type="button"
                size="icon-sm"
                disabled={isPending}
                onClick={handleClick}
                className="cursor-pointer"
            >
                {isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                    <MessageSquare className="h-4 w-4" />
                )}
            </Button>
            {errorMsg && <p className="text-xs text-destructive">{errorMsg}</p>}
        </div>
    );
};

export default StartDirectChatButton;
