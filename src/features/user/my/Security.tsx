'use client';

import { useActionState, useEffect, useState } from 'react';

import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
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
    ChangeSecureInformationAttributes,
} from '@features/user/services';
import { ChangePasswordErrorAttributes } from '@features/user/types';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from '@components/ui/input-group';
import { Eye, EyeOff } from 'lucide-react';

const initialData = {
    values: {},
    api: {},
} as ChangeSecureInformationAttributes;

const Security = () => {
    const [state, formAction, isPending] = useActionState<
        ChangeSecureInformationAttributes,
        FormData
    >(changePassword, initialData);
    const [errors, setErrors] = useState<ChangePasswordErrorAttributes | null>(
        null
    );

    const [showCurrentPassword, setShowCurrentPassword] =
        useState<boolean>(false);
    const [showNewPassword, setShowNewPassword] = useState<boolean>(false);
    const [showConfirmedPassword, setShowConfirmedPassword] =
        useState<boolean>(false);

    useEffect(() => {
        if (!state.api.success) {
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
                        <CardContent className="relative space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="currentPassword">
                                    Current Password
                                </Label>
                                <div className="relative">
                                    <InputGroup>
                                        <InputGroupInput
                                            disabled={isPending}
                                            id="currentPassword"
                                            name="currentPassword"
                                            type={
                                                showCurrentPassword
                                                    ? 'text'
                                                    : 'password'
                                            }
                                            aria-invalid={
                                                !!errors?.currentPassword
                                            }
                                            onChange={() =>
                                                handleRemoveErrors(
                                                    'currentPassword'
                                                )
                                            }
                                        />
                                        <InputGroupAddon align="inline-end">
                                            <InputGroupButton
                                                disabled={isPending}
                                                size="icon-xs"
                                                onClick={() =>
                                                    setShowCurrentPassword(
                                                        (prev) => !prev
                                                    )
                                                }
                                            >
                                                {showCurrentPassword ? (
                                                    <Eye />
                                                ) : (
                                                    <EyeOff />
                                                )}
                                            </InputGroupButton>
                                        </InputGroupAddon>
                                    </InputGroup>

                                    {errors?.currentPassword && (
                                        <p className="text-destructive text-xs absolute top-9 left-0">
                                            {errors.currentPassword}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="grid gap-4 space-y-6 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="newPassword">
                                        New Password
                                    </Label>
                                    <div className="relative">
                                        <InputGroup>
                                            <InputGroupInput
                                                disabled={isPending}
                                                id="newPassword"
                                                name="newPassword"
                                                type={
                                                    showNewPassword
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                aria-invalid={
                                                    !!errors?.newPassword
                                                }
                                                onChange={() =>
                                                    handleRemoveErrors(
                                                        'newPassword'
                                                    )
                                                }
                                            />
                                            <InputGroupAddon align="inline-end">
                                                <InputGroupButton
                                                    disabled={isPending}
                                                    size="icon-xs"
                                                    onClick={() =>
                                                        setShowNewPassword(
                                                            (prev) => !prev
                                                        )
                                                    }
                                                >
                                                    {showNewPassword ? (
                                                        <Eye />
                                                    ) : (
                                                        <EyeOff />
                                                    )}
                                                </InputGroupButton>
                                            </InputGroupAddon>
                                        </InputGroup>

                                        {errors?.newPassword && (
                                            <p className="text-destructive text-xs absolute top-9 left-0">
                                                {errors.newPassword}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword">
                                        Confirm Password
                                    </Label>
                                    <div className="relative">
                                        <InputGroup>
                                            <InputGroupInput
                                                disabled={isPending}
                                                id="confirmPassword"
                                                name="confirmPassword"
                                                type={
                                                    showConfirmedPassword
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                aria-invalid={
                                                    !!errors?.confirmPassword
                                                }
                                                onChange={() =>
                                                    handleRemoveErrors(
                                                        'confirmPassword'
                                                    )
                                                }
                                            />
                                            <InputGroupAddon align="inline-end">
                                                <InputGroupButton
                                                    disabled={isPending}
                                                    size="icon-xs"
                                                    onClick={() =>
                                                        setShowConfirmedPassword(
                                                            (prev) => !prev
                                                        )
                                                    }
                                                >
                                                    {showConfirmedPassword ? (
                                                        <Eye />
                                                    ) : (
                                                        <EyeOff />
                                                    )}
                                                </InputGroupButton>
                                            </InputGroupAddon>
                                        </InputGroup>

                                        {errors?.confirmPassword && (
                                            <p className="text-destructive text-xs absolute top-9 left-0">
                                                {errors.confirmPassword}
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
