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
    changePublicInformation,
    ChangePublicInformationAttributes,
} from '@features/user/services';
import { ChangingPublicInformationErrorAttributes } from '@features/user/types';
import { setAccessToken } from '@/http';
import { toast } from '@components/ui/toast';

const initialData = {
    values: {},
    api: {},
} as ChangePublicInformationAttributes;

const EditProfile = () => {
    const { user, editPublicInfo } = useAuth();

    const [state, formAction, isPending] = useActionState<
        ChangePublicInformationAttributes,
        FormData
    >(changePublicInformation, initialData);
    const [errors, setErrors] =
        useState<ChangingPublicInformationErrorAttributes | null>(null);

    useEffect(() => {
        if (state.api.success) {
            setAccessToken(state.api.data!.tokens.accessToken);
            const { username, firstName, lastName } = state.values;
            editPublicInfo(username, firstName, lastName);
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

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            <div className="space-y-2 w-full">
                                <Label htmlFor="firstName">First Name</Label>
                                <div className="relative">
                                    <Input
                                        disabled={isPending}
                                        id="firstName"
                                        name="firstName"
                                        defaultValue={user?.firstName}
                                        aria-invalid={!!errors?.firstName}
                                        onChange={(e) => {
                                            handleRemoveErrors('firstName');
                                        }}
                                    />
                                    {errors?.firstName && (
                                        <p className="text-destructive text-xs absolute top-0 right-3 bg-white px-1 -translate-y-1/2">
                                            {errors.firstName}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2 w-full">
                                <Label htmlFor="lastName">Last Name</Label>
                                <div className="relative">
                                    <Input
                                        disabled={isPending}
                                        id="lastName"
                                        name="lastName"
                                        defaultValue={user?.lastName}
                                        aria-invalid={!!errors?.lastName}
                                        onChange={(e) => {
                                            handleRemoveErrors('lastName');
                                        }}
                                    />
                                    {errors?.lastName && (
                                        <p className="text-destructive text-xs absolute top-0 right-3 bg-white px-1 -translate-y-1/2">
                                            {errors.lastName}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end border-t pt-6">
                        <Button type="submit" disabled={isPending}>
                            Save Changes
                        </Button>
                    </CardFooter>
                </div>
            </form>
        </Card>
    );
};

export default EditProfile;
