'use client';

import { FC, startTransition, useActionState, useEffect, useState } from 'react';
import Link from 'next/link';

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupButton,
} from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import { Eye, EyeOff } from 'lucide-react';

import { ROUTES } from '@/routes';
import { signIn, signUp } from '@/features/auth/api';
import { SignUpErrorTypes } from '@/features/auth/shemas';

const SIGN_IN = 'signIn';
const SIGN_UP = 'signUp';

interface AuthFormType {
    type: typeof SIGN_UP | typeof SIGN_IN;
}

const AuthForm: FC<AuthFormType> = ({ type }) => {
    const [state, formAction, isPending] = useActionState(async (prevState, payload: FormData | 'RESET') => {
        if (payload === 'RESET') {
            return {}
        }

        if (type === SIGN_IN) {
            return signIn(prevState, payload);
        }

        return signUp(prevState, payload);
    }, {});

    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [showConfirmedPassword, setShowConfirmedPassword] =
        useState<boolean>(false);

    const [errors, setErrors] = useState<SignUpErrorTypes>({});

    const reset = () => {
        startTransition(() => {
            formAction('RESET');
        });
    }

    useEffect(() => {
        setErrors(state?.errors ?? {});
    }, [state, type]);

    useEffect(() => {
        return () => {
            reset()
        }
    }, []);

    const handleInput = (...args: string[]) => {
            setErrors((prev) => {
                const next = { ...prev, incorrect: undefined };

                for (const key of args) {
                    next[key] = undefined;
                }

                return next;
            });
    };



    return (
        <div className="w-full">
            <Card className="flex flex-col ">
                <CardHeader>
                    <CardTitle>
                        <h2 className="text-lg font-bold">
                            {type === SIGN_IN ? 'Sign In' : 'Sign Up'}
                        </h2>
                    </CardTitle>
                    <CardDescription>
                        {type === SIGN_IN
                            ? 'Sign in with your username and password to access your account.'
                            : 'Create an account to get started.'}
                    </CardDescription>
                </CardHeader>

                <form action={formAction}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <Input
                                onChange={() => handleInput('username')}
                                id="username"
                                name="username"
                                type="text"
                                defaultValue={state.values?.username ?? ''}
                                aria-invalid={!!errors?.username}
                            />
                            {errors?.username && (
                                <p className="text-sm font-medium text-destructive">
                                    {errors.username}
                                </p>
                            )}
                        </div>

                        {type !== SIGN_IN && (
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    onChange={() => handleInput('email')}
                                    id="email"
                                    name="email"
                                    type="email"
                                    defaultValue={state.values?.email ?? ''}
                                    aria-invalid={!!errors?.email}
                                />
                                {errors.email && (
                                    <p className="text-sm font-medium text-destructive">
                                        {errors.email}
                                    </p>
                                )}
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <InputGroup>
                                <InputGroupInput
                                    type={showPassword ? 'text' : 'password'}
                                    onChange={() => handleInput('password', 'confirmPassword')}
                                    id="password"
                                    name="password"
                                    defaultValue={state.values?.password ?? ''}
                                    aria-invalid={!!errors?.password}
                                />
                                <InputGroupAddon align="inline-end">
                                    <InputGroupButton
                                        onClick={() =>
                                            setShowPassword((prev) => !prev)
                                        }
                                    >
                                        {showPassword ? <Eye /> : <EyeOff />}
                                    </InputGroupButton>
                                </InputGroupAddon>
                            </InputGroup>
                            {errors?.password && (
                                <p className="text-sm font-medium text-destructive">
                                    {errors.password}
                                </p>
                            )}
                        </div>
                        {type !== SIGN_IN && (
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">
                                    Confirm Password
                                </Label>
                                <InputGroup>
                                    <InputGroupInput
                                        onChange={() =>
                                            handleInput('confirmPassword')
                                        }
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type={
                                            showConfirmedPassword
                                                ? 'text'
                                                : 'password'
                                        }
                                        defaultValue={state.values?.confirmPassword ?? ''}
                                        aria-invalid={!!errors?.confirmPassword}
                                    />
                                    <InputGroupAddon align="inline-end">
                                        <InputGroupButton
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
                                    <p className="text-sm font-medium text-destructive">
                                        {errors.confirmPassword}
                                    </p>
                                )}
                            </div>
                        )}

                        {errors.incorrect && (
                            <p className="text-sm font-medium text-destructive">
                                {errors.incorrect}
                            </p>
                        )}
                    </CardContent>

                    <CardFooter className="flex justify-between md:gap-2 mt-4">
                        <Button variant="link" disabled={isPending}>
                            <Link
                                href={
                                    type === SIGN_IN
                                        ? ROUTES.SIGN_UP
                                        : ROUTES.SIGN_IN
                                }
                            >
                                {type === SIGN_IN ? 'Sign up' : 'Sign in'}
                            </Link>
                        </Button>
                        <Button
                            type="submit"
                            variant="default"
                            disabled={isPending}
                        >
                            {type === SIGN_IN ? 'Sign In' : 'Sign Up'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
};

export default AuthForm;
