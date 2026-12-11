'use client';

import { useActionState, useEffect, useState } from 'react';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@components/ui/card';
import { Button } from '@components/ui/button';

import {
    changePassword,
    ChangePasswordAttributes,
} from '@features/user/services';
import { ChangePasswordErrorAttributes } from '@features/user/types';

const initialData = {
    values: {},
    api: {},
} as ChangePasswordAttributes;

const Security = () => {
    const [state, formAction, isPending] = useActionState<
        ChangePasswordAttributes,
        FormData
    >(changePassword, initialData);
    const [errors, setErrors] = useState<ChangePasswordErrorAttributes | null>(
        null
    );

    useEffect(() => {
        if (!state.api.success) {
            setErrors(state.api.errors ?? null)
        }
    }, [state]);

    const handleRemoveErrors = (...ids: string[]) => {
        const newErrors = { ...errors };

        for (const id of ids) {
            newErrors[id as keyof typeof newErrors] = undefined;
        }

        setErrors(newErrors);
    };

    console.log(state)

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Password</CardTitle>
                    <CardDescription>
                        Update your password to keep your account secure.
                    </CardDescription>
                </CardHeader>
                <form action={formAction}>
                    <div className="space-y-4">
                        <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="currentPassword">
                                        Current Password
                                    </Label>
                                    <div className="relative">
                                        <Input
                                            onChange={() =>
                                                handleRemoveErrors('currentPassword')
                                            }
                                            aria-invalid={!!errors?.currentPassword}
                                            id="currentPassword"
                                            type="password"
                                            name="currentPassword"
                                        />
                                        {errors?.currentPassword && (
                                            <p className="text-destructive text-xs absolute top-0 right-3 bg-white px-1 -translate-y-1/2">
                                                {errors.currentPassword}
                                            </p>
                                        )}
                                    </div>
                                </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="newPassword">
                                            New Password
                                        </Label>
                                        <div className="relative">
                                            <Input
                                                onChange={() =>
                                                    handleRemoveErrors('newPassword')
                                                }
                                                aria-invalid={!!errors?.newPassword}
                                                id="newPassword"
                                                type="password"
                                                name="newPassword"
                                            />
                                            {errors?.newPassword && (
                                                <p className="text-destructive text-xs absolute top-0 right-3 bg-white px-1 -translate-y-1/2">
                                                    {errors.newPassword}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className='space-y-2'>
                                        <Label htmlFor="confirmPassword">
                                            Confirm New Password
                                        </Label>
                                        <div className="relative">
                                            <Input
                                                onChange={() =>
                                                    handleRemoveErrors(
                                                        'confirmPassword'
                                                    )
                                                }
                                                aria-invalid={!!errors?.confirmPassword}
                                                id="confirmPassword"
                                                type="password"
                                                name="confirmPassword"
                                            />
                                            {errors?.confirmPassword && (
                                                <p className="text-destructive text-xs absolute top-0 right-3 bg-white px-1 -translate-y-1/2">
                                                    {errors.currentPassword}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                            </div>

                            <p className="space-y-2 mb-2 text-center text-destructive flex items-center justify-center">
                                {state.api.message}
                            </p>
                        </CardContent>
                        <CardFooter className="flex justify-end border-t pt-6">
                            <Button type='submit' disabled={isPending}>
                                Update Password
                            </Button>
                        </CardFooter>
                    </div>
                </form>
            </Card>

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
        </>
    );
};

export default Security;
