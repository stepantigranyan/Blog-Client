import { getChats } from '@features/chats/services';
import DMpage from '@features/chats/pages/DMpage';

const MessagesPage = async () => {
    const response = await getChats(0);

    if (!response?.success) {
        return <>Error</>;
    }

    return (
        <DMpage
            initialTotalCount={response.data!.count}
            initialDMs={response.data!.rows}
        />
    );
};

export default MessagesPage;
