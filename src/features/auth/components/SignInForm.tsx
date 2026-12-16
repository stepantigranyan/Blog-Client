'use client';

import { useRouter } from 'next/navigation';
import {
    startTransition,
    useActionState,
    useEffect,
    useLayoutEffect,
    useState,
} from 'react';

import { signIn, SignInStateAttributes } from '@features/auth/services';

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@components/ui/card';
import { Label } from '@components/ui/label';
import { Input } from '@components/ui/input';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from '@components/ui/input-group';
import { Button } from '@components/ui/button';

import { Eye, EyeOff } from 'lucide-react';

import { ROUTES } from '@config/routes';
import { setAccessToken } from '@/http';
import Link from "next/link";

const RESET = 'RESET';

const initialData = {
    values: {},
    api: {},
} as SignInStateAttributes;

const SignInForm = () => {
    const router = useRouter();

    const [state, formAction, isPending] = useActionState<
        SignInStateAttributes,
        FormData | typeof RESET
    >((prevState, payload: FormData | typeof RESET) => {
        if (payload === RESET) {
            return initialData;
        }

        return signIn(prevState, payload);
    }, initialData);

    const [showPassword, setShowPassword] = useState<boolean>(false);

    const resetForm = () => {
        startTransition(() => {
            formAction(RESET);
        });
    };

    useEffect(() => {
        if (state.api.success) {
            setAccessToken(state.api.data!.tokens.accessToken);
            router.replace(ROUTES.LANDING_PAGE);
        }
    }, [router, state]);

    useLayoutEffect(() => {
        return () => {
            resetForm();
        };
    }, []);

    return (
        <div className="flex flex-col items-center gap-y-5">
            <Card className="w-full max-w-md mx-auto">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold tracking-tight">
                        Sign in to your account
                    </CardTitle>
                    <CardDescription>
                        Use your credentials below to continue.
                    </CardDescription>
                </CardHeader>

                <form action={formAction}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="emailOrUsername">
                                Email or Username
                            </Label>
                            <div>
                                <Input
                                    disabled={isPending || state.api.success}
                                    id="emailOrUsername"
                                    name="emailOrUsername"
                                    type="text"
                                    defaultValue={
                                        state.values.emailOrUsername ?? ''
                                    }
                                />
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
                                        defaultValue={
                                            state.values.password ?? ''
                                        }
                                    />
                                    <InputGroupAddon align="inline-end">
                                        <InputGroupButton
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
                            Sign In
                        </Button>

                        <p className="text-center text-sm text-muted-foreground">
                            Don&#39;t have an account?
                            <Button
                                disabled={isPending || state.api.success}
                                variant="link"
                            >
                                <Link href={ROUTES.SIGN_UP}>
                                    Sign up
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

export default SignInForm;
