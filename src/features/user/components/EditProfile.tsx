import { useActionState, useEffect, useState } from 'react';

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

import {
    changeUsername,
    ChangeUsernameAttributes,
} from '@features/user/services';
import { ChangeUsernameErrorAttributes } from '@features/user/types';
import {setAccessToken} from "@/http";

const initialData = {
    values: {},
    api: {},
} as ChangeUsernameAttributes;

const EditProfile = () => {
    const { user, editUsername } = useAuth();

    const [state, formAction, isPending] = useActionState<
        ChangeUsernameAttributes,
        FormData
    >(changeUsername, initialData);
    const [editedUsername, setEditedUsername] = useState<string | undefined>(
        user?.username
    );
    const [errors, setErrors] = useState<ChangeUsernameErrorAttributes | null>(
        null
    );

    useEffect(() => {
        if (state.api.success) {
            setAccessToken(state.api.data!.tokens.accessToken);
            editUsername(state.values.username);
        } else {
            setErrors(state.api.errors ?? null);
        }
    }, [state]);

    const handleRemoveErrors = (...ids: string[]) => {
        const newErrors = { ...errors };

        for (const id of ids) {
            newErrors[id as keyof typeof newErrors] = undefined;
        }

        setErrors(newErrors);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Public Profile</CardTitle>
                <CardDescription>
                    This information will be displayed publicly on your profile.
                </CardDescription>
            </CardHeader>
            <form action={formAction}>
                <div className="space-y-6">
                    <CardContent className="space-y-6">
                        <Separator />

                        <div className="grid gap-4 grid-cols-1 w-full">
                            <div className="space-y-2 w-full">
                                <Label htmlFor="username">Username</Label>
                                <div className="relative">
                                    <Input
                                        disabled={isPending}
                                        id="username"
                                        name="username"
                                        defaultValue={user?.username}
                                        aria-invalid={!!errors?.username}
                                        onChange={(e) => {
                                            handleRemoveErrors('username');
                                            setEditedUsername(e.target.value);
                                        }}
                                    />
                                    {errors?.username && (
                                        <p className="text-destructive text-xs absolute top-0 right-3 bg-white px-1 -translate-y-1/2">
                                            {errors.username}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2 mb-2 text-center text-destructive flex items-center justify-center">
                            <p>{!state.api.success && state.api.message}</p>
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end border-t pt-6">
                        <Button
                            type="submit"
                            disabled={
                                editedUsername === user?.username || isPending
                            }
                        >
                            Save Changes
                        </Button>
                    </CardFooter>
                </div>
            </form>
        </Card>
    );
};

export default EditProfile;
