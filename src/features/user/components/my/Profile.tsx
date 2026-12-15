import { useRouter } from 'next/navigation';

import { Separator } from '@components/ui/separator';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@components/ui/card';

import { CalendarDays, User, IdCard, Mail } from 'lucide-react';

import { formatToLongDate } from '@features/post/utils';
import { useAuth } from '@/context/auth.context';

const Profile = () => {
    const { user } = useAuth();
    const router = useRouter();

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Personal Details</CardTitle>
                <CardDescription>
                    Your public and contact information.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                        <Mail className="h-4 w-4" />
                        Email
                    </span>
                    <span className="font-medium">{user?.email}</span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                        <User className="h-4 w-4" />
                        Username
                    </span>
                    <span className="font-medium">{user?.username}</span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                        <IdCard className="h-4 w-4" />
                        Full Name
                    </span>
                    <span className="font-medium">
                        {user?.firstName} {user?.lastName}
                    </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                        <CalendarDays className="h-4 w-4" />
                        Member Since
                    </span>
                    <span className="font-medium">
                        {formatToLongDate(user?.createdAt || '')}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
};

export default Profile;
