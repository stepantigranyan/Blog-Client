'use client';

import { useRouter } from 'next/navigation';

import {
    FC,
    startTransition,
    useActionState,
    useEffect, useLayoutEffect,
    useState,
} from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

import {createPost, CreatePostAttributes} from "@features/post/services";
import {ROUTES} from "@config/routes";
import {SignUpErrorAttributes} from "@features/auth/types";
import {PostCreationAttributesErrors} from "@features/post/types";

const initialState = {
    values: {},
    api: {}
} as CreatePostAttributes;

const RESET = 'RESET'

const PostForm = () => {
    const router = useRouter();
    const [state, formAction, isPending] = useActionState<CreatePostAttributes, FormData | typeof RESET>((prevState, payload: FormData | typeof RESET) => {
        if (payload === RESET) {
            return initialState;
        }

        return createPost(prevState, payload);
    }, initialState);

    const [errors, setErrors] = useState<PostCreationAttributesErrors | null>(null);


    const resetForm = () => {
        startTransition(() => {
            formAction(RESET);
        });
    };

    useEffect(() => {
        if (state.api.success) {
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
            newErrors[id] = undefined;
        }

        setErrors(newErrors);
    };

    return (
        <div className="mx-auto max-w-xl px-4">
            <Card className="flex flex-col gap-y-5 min-h-100">
                <CardHeader>
                    <CardTitle>
                        <h2 className="text-lg font-bold">
                            Create New Post
                        </h2>
                    </CardTitle>
                    <CardDescription>
                        Fill out the fields below to publish a new post.
                    </CardDescription>
                </CardHeader>

                <form action={formAction}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input
                                onChange={() => handleRemoveErrors('title')}
                                id="title"
                                name="title"
                                placeholder="Enter post title"
                                defaultValue={state?.values?.title ?? ''}
                                aria-invalid={!!errors?.title}
                            />
                            {errors?.title && (
                                <p className="text-sm font-medium text-destructive">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                onChange={() => handleRemoveErrors('description')}
                                id="description"
                                name="description"
                                placeholder="Brief summary"
                                defaultValue={state?.values?.description ?? ''}
                                aria-invalid={!!errors?.description}
                            />
                            {errors?.description && (
                                <p className="text-sm font-medium text-destructive">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="content">Content</Label>
                            <Textarea
                                onChange={() => handleRemoveErrors('content')}
                                id="content"
                                name="content"
                                placeholder="Write your post content here..."
                                defaultValue={state?.values?.content}
                                aria-invalid={!!errors?.content}
                                className="min-h-30"
                            />
                            {errors?.content && (
                                <p className="text-sm font-medium text-destructive">
                                    {errors.content}
                                </p>
                            )}
                        </div>
                    </CardContent>

                    <CardFooter className="flex justify-between md:justify-end md:gap-2 mt-4">
                        <Button
                            variant="ghost"
                            disabled={isPending}
                            type="reset"
                        >
                            {/*<Link*/}
                            {/*    href={*/}
                            {/*        postId ? ROUTES.GET_POST(slug) : ROUTES.MAIN*/}
                            {/*    }*/}
                            {/*>*/}
                            {/*    Cancel*/}
                            {/*</Link>*/}
                        </Button>
                        <Button
                            type="submit"
                            variant="default"
                            disabled={isPending}
                        >
                            {isPending
                                ? 'Saving...' : 'Publish Post'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
};

export default PostForm;
