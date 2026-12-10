import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@components/ui/card';
import { Separator } from '@components/ui/separator';
import { Label } from '@components/ui/label';
import { Input } from '@components/ui/input';
import { Button } from '@components/ui/button';
import { useAuth } from '@/context/auth.context';
import {useState} from "react";

const EditProfile = () => {
    const { user } = useAuth();

    const [editedUsername, setEditedUsername] = useState<string | undefined>(user?.username);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Public Profile</CardTitle>
                <CardDescription>
                    This information will be displayed publicly on your profile.
                </CardDescription>
            </CardHeader>
                <form action="">
                    <div className='space-y-6'>
                        <CardContent className="space-y-6">
                            <Separator />

                            <div className="grid gap-4 grid-cols-1 w-full">
                                <div className="space-y-2 w-full">
                                    <Label htmlFor="firstName">Username</Label>
                                    <Input
                                        id="firstName"
                                        defaultValue={user?.username}
                                        onChange={(e) => setEditedUsername(e.target.value)}
                                    />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2 border-t pt-6">
                            <Button variant="outline">Cancel</Button>
                            <Button type='submit' disabled={editedUsername === user?.username}>Save Changes</Button>
                        </CardFooter>
                    </div>
                </form>
        </Card>
    );
};

export default EditProfile;
