import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@components/ui/card";
import {Button} from "@components/ui/button";

const Security = ( ) => {
    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Password</CardTitle>
                    <CardDescription>
                        Update your password to keep your account
                        secure.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="currentPassword">
                            Current Password
                        </Label>
                        <Input id="currentPassword" type="password" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="newPassword">
                                New Password
                            </Label>
                            <Input id="newPassword" type="password" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">
                                Confirm New Password
                            </Label>
                            <Input
                                id="confirmPassword"
                                type="password"
                            />
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end border-t pt-6">
                    <Button>Update Password</Button>
                </CardFooter>
            </Card>

            <Card className="border-destructive/50">
                <CardHeader>
                    <CardTitle className="text-destructive">
                        Delete Account
                    </CardTitle>
                    <CardDescription>
                        Permanently delete your account and all
                        associated data. This action cannot be undone.
                    </CardDescription>
                </CardHeader>
                <CardFooter className="flex justify-end border-t pt-6">
                    <Button variant="destructive">
                        Delete Account
                    </Button>
                </CardFooter>
            </Card></>
    )
};

export default Security;