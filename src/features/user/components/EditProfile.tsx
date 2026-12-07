import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@components/ui/card";
import {Separator} from "@components/ui/separator";
import {Label} from "@components/ui/label";
import {Input} from "@components/ui/input";
import {Button} from "@components/ui/button";
import {useAuth} from "@/context/auth.context";

const EditProfile = () => {
    const { user } = useAuth();

    return (
        <Card>
            <CardHeader>
                <CardTitle>Public Profile</CardTitle>
                <CardDescription>
                    This information will be displayed publicly on
                    your profile.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <Separator />

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="firstName">Username</Label>
                        <Input
                            id="firstName"
                            defaultValue={user?.username}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                            id="email"
                            type="email"
                            defaultValue={user?.email}
                        />
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2 border-t pt-6">
                <Button variant="outline">Cancel</Button>
                <Button>Save Changes</Button>
            </CardFooter>
        </Card>
    )
};

export default EditProfile;