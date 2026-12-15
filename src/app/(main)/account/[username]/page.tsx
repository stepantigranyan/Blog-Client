import {FC} from "react";
import PublicUserAccount from "@features/user/components/public/pages/PublicAccountPage";
import {notFound} from "next/navigation";

interface UserParams {
    params: Promise<{ username: string }>;
}

const PublicProfilePage: FC<UserParams> = async ({ params }) => {
    const { username } = await params;

    if (!username) {
        notFound();
    }

    return <PublicUserAccount username={username}/>;
}

export default PublicProfilePage;