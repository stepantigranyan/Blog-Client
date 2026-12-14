import { useRouter } from 'next/navigation';

import { Separator } from '@components/ui/separator';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@components/ui/card';
import { Button } from '@components/ui/button';

import { CalendarDays, Mail, User } from 'lucide-react';

import { formatToLongDate } from '@features/post/utils';
import { useAuth } from '@/context/auth.context';
import { logout } from '@features/auth/services';
import { ROUTES } from '@config/routes';
import {setAccessToken} from "@/http";

const Profile = () => {
    const { user } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        setAccessToken(null);
        router.push(ROUTES.SIGN_IN);
    };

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
                        <CalendarDays className="h-4 w-4" />
                        Member Since
                    </span>
                    <span className="font-medium">
                        {formatToLongDate(user?.createdAt || '')}
                    </span>
                </div>
            </CardContent>

            <CardFooter className="flex justify-end gap-2 border-t pt-6">
                <Button
                    variant="default"
                    className="cursor-pointer"
                    onClick={handleLogout}
                >
                    Log Out
                </Button>
            </CardFooter>
        </Card>
    );
};

export default Profile;
