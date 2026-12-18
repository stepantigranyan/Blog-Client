import {Card, CardDescription, CardFooter, CardHeader, CardTitle} from "@components/ui/card";
import {Button} from "@components/ui/button";

const Delete = () => {
    return (
        <Card className="border-destructive/50">
        <CardHeader>
            <CardTitle className="text-destructive">
            Delete Account
    </CardTitle>
    <CardDescription>
    Permanently delete your account and all associated data.
        This action cannot be undone.
    </CardDescription>
    </CardHeader>
    <CardFooter className="flex justify-end border-t pt-6">
    <Button variant="destructive">Delete Account</Button>
    </CardFooter>
    </Card>
    )
};

export default Delete;