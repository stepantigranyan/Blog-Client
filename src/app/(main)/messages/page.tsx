import { getInitialChatsQuery } from '@features/chats/queries';
import ChatLayout from '@features/chats/pages/ChatLayout';

const MessagesPage = async () => {
    const chatsInfo = await getInitialChatsQuery(1, 30);

    return (
        <main className="container mx-auto max-w-6xl py-4 px-2 sm:px-4">
            <ChatLayout
                initialChats={chatsInfo}
                key={JSON.stringify(chatsInfo)}
            />
        </main>
    );
};

export default MessagesPage;
