'use client';

import {
    startTransition,
    useActionState,
    useEffect,
    useLayoutEffect,
    useState,
} from 'react';
import { useRouter } from 'next/navigation';

import { signUp, SignUpStateAttributes } from '@features/auth/services';
import { SignUpErrorAttributes } from '@features/auth/types';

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
    InputGroupInput,
    InputGroupAddon,
    InputGroupButton,
} from '@/components/ui/input-group';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { Eye, EyeOff } from 'lucide-react';
import { ROUTES } from '@config/routes';
import { setAccessToken } from '@/http';
import Link from "next/link";

const RESET = 'RESET';

const initialData = { values: {}, api: {} } as SignUpStateAttributes;

const SignUpForm = () => {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [showConfirmedPassword, setShowConfirmedPassword] =
        useState<boolean>(false);

    const [state, formAction, isPending] = useActionState<
        SignUpStateAttributes,
        FormData | typeof RESET
    >((prevState, payload: FormData | typeof RESET) => {
        if (payload === RESET) {
            return initialData;
        }

        return signUp(prevState, payload);
    }, initialData);
    const [errors, setErrors] = useState<SignUpErrorAttributes | null>(null);

    const resetForm = () => {
        startTransition(() => {
            formAction(RESET);
        });
    };

    useEffect(() => {
        if (state.api.success) {
            setAccessToken(state.api.data!.tokens.accessToken);
            router.replace(ROUTES.LANDING_PAGE);
        } else {
            setErrors(state.api.errors ?? null);
        }
    }, [router, state]);

    useLayoutEffect(() => {
        return () => {
            resetForm();
        };
    }, []);

    const handleRemoveErrors = (...ids: string[]) => {
        const newErrors = { ...errors };

        for (const id of ids) {
            newErrors[id as keyof typeof newErrors] = undefined;
        }

        setErrors(newErrors);
    };

    return (
        <div className="flex flex-col items-center gap-y-5">
            <Card className="w-full max-w-md mx-auto">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold tracking-tight">
                        Create an account
                    </CardTitle>
                    <CardDescription>
                        Enter your email and password below to create your
                        account.
                    </CardDescription>
                </CardHeader>

                <form action={formAction}>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <div className="relative">
                                <Input
                                    disabled={isPending || state.api.success}
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="name@example.com"
                                    aria-invalid={!!errors?.email}
                                    defaultValue={state.values.email ?? ''}
                                    onChange={() => handleRemoveErrors('email')}
                                />

                                {errors?.email && (
                                    <p className="text-destructive text-xs absolute top-9 left-0">
                                        {errors.email}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <div className="relative">
                                <Input
                                    disabled={isPending || state.api.success}
                                    id="username"
                                    name="username"
                                    type="text"
                                    placeholder="john_doe"
                                    aria-invalid={!!errors?.username}
                                    defaultValue={state.values.username ?? ''}
                                    onChange={() =>
                                        handleRemoveErrors('username')
                                    }
                                />

                                {errors?.username && (
                                    <p className="text-destructive text-xs absolute top-9 left-0">
                                        {errors.username}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="firstName">First Name</Label>
                            <div className="relative">
                                <Input
                                    disabled={isPending || state.api.success}
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    placeholder="John"
                                    aria-invalid={!!errors?.firstName}
                                    defaultValue={state.values.firstName ?? ''}
                                    onChange={() =>
                                        handleRemoveErrors('firstName')
                                    }
                                />

                                {errors?.username && (
                                    <p className="text-destructive text-xs absolute top-9 left-0">
                                        {errors.firstName}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="lastName">Last Name</Label>
                            <div className="relative">
                                <Input
                                    disabled={isPending || state.api.success}
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    placeholder="Doe"
                                    aria-invalid={!!errors?.lastName}
                                    defaultValue={state.values.lastName ?? ''}
                                    onChange={() =>
                                        handleRemoveErrors('lastName')
                                    }
                                />

                                {errors?.username && (
                                    <p className="text-destructive text-xs absolute top-9 left-0">
                                        {errors.lastName}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div>
                                <InputGroup>
                                    <InputGroupInput
                                        disabled={
                                            isPending || state.api.success
                                        }
                                        id="password"
                                        name="password"
                                        type={
                                            showPassword ? 'text' : 'password'
                                        }
                                        aria-invalid={!!errors?.password}
                                        defaultValue={
                                            state.values.password ?? ''
                                        }
                                        onChange={() =>
                                            handleRemoveErrors('password')
                                        }
                                    />
                                    <InputGroupAddon align="inline-end">
                                        <InputGroupButton
                                            disabled={
                                                isPending || state.api.success
                                            }
                                            size="icon-xs"
                                            onClick={() =>
                                                setShowPassword((prev) => !prev)
                                            }
                                        >
                                            {showPassword ? (
                                                <Eye />
                                            ) : (
                                                <EyeOff />
                                            )}
                                        </InputGroupButton>
                                    </InputGroupAddon>
                                </InputGroup>
                            </div>
                            <p
                                className={`text-xs ${errors?.password ? 'text-destructive' : 'text-muted-foreground'}`}
                            >
                                Password must be at least 8 characters long and
                                include at least one uppercase letter and one
                                number.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">
                                Confirm Password
                            </Label>
                            <div className="relative">
                                <InputGroup>
                                    <InputGroupInput
                                        disabled={
                                            isPending || state.api.success
                                        }
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        defaultValue={
                                            state.values.confirmPassword ?? ''
                                        }
                                        type={
                                            showConfirmedPassword
                                                ? 'text'
                                                : 'password'
                                        }
                                        aria-invalid={!!errors?.confirmPassword}
                                        onChange={() =>
                                            handleRemoveErrors(
                                                'confirmPassword'
                                            )
                                        }
                                    />
                                    <InputGroupAddon align="inline-end">
                                        <InputGroupButton
                                            disabled={
                                                isPending || state.api.success
                                            }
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

                        <div className="space-y-2 mb-2 text-center text-destructive flex items-center justify-center">
                            <p>{!state.api.success && state.api.message}</p>
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col gap-2">
                        <Button
                            disabled={isPending || state.api.success}
                            type="submit"
                            className="w-full"
                        >
                            Sign Up
                        </Button>

                        <p className="text-center text-sm text-muted-foreground">
                            Already have an account?
                            <Button
                                disabled={isPending || state.api.success}
                                variant="link"
                            >
                                <Link href={ROUTES.SIGN_IN}>
                                    Sign in
                                </Link>

                            </Button>
                        </p>
                    </CardFooter>
                </form>
            </Card>

            <div className="text-sm">
                <Button
                    disabled={isPending || state.api.success}
                    variant="link"
                >
                    <Link href={ROUTES.LANDING_PAGE}>
                        Continue as Guest
                    </Link>
                </Button>
            </div>
        </div>
    );
};

export default SignUpForm;
