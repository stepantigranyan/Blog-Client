'use client';

import { useRouter } from 'next/navigation';

import {
    FC,
    startTransition,
    useActionState,
    useEffect,
    useLayoutEffect,
    useState,
} from 'react';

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

import {
    createPost,
    editPost,
    CreatePostAttributes,
} from '@features/post/services';

import {
    PostCreationAttributes,
    PostCreationAttributesErrors,
} from '@features/post/types';
import { ROUTES } from '@config/routes';

const RESET = 'RESET';

interface PostFormProps {
    initialData?: PostCreationAttributes;
    slug?: string;
}

const PostForm: FC<PostFormProps> = ({ initialData, slug }) => {
    const initialState = {
        values: initialData ? initialData : {},
        api: {},
    } as CreatePostAttributes;

    const isCreating = !initialData;

    const router = useRouter();
    const [state, formAction, isPending] = useActionState<
        CreatePostAttributes,
        FormData | typeof RESET
    >((prevState, payload: FormData | typeof RESET) => {
        if (payload === RESET) {
            return initialState;
        }

        if (slug) {
            return editPost(prevState, payload, slug);
        }

        return createPost(prevState, payload);
    }, initialState);

    const [errors, setErrors] = useState<PostCreationAttributesErrors | null>(
        null
    );

    const resetForm = () => {
        startTransition(() => {
            formAction(RESET);
        });
    };

    useEffect(() => {
        if (state.api.success) {
            router.replace(ROUTES.ALL_POSTS_PAGE);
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
        <div className="w-full">
            <Card className="flex flex-col gap-y-5 min-h-100">
                <CardHeader>
                    <CardTitle>
                        <h2 className="text-lg font-bold">
                            {isCreating ? 'Create New Post' : 'Edit Post'}
                        </h2>
                    </CardTitle>
                    <CardDescription>
                        {isCreating
                            ? 'Fill out the fields below to publish a new post.'
                            : ''}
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
                                disabled={isPending || state.api.success}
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
                                onChange={() =>
                                    handleRemoveErrors('description')
                                }
                                id="description"
                                name="description"
                                placeholder="Brief summary"
                                defaultValue={state?.values?.description ?? ''}
                                disabled={isPending || state.api.success}
                                aria-invalid={!!errors?.description}
                                className="field-sizing-x-fixed min-h-22 resize-none break-all"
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
                                disabled={isPending || state.api.success}
                                className="field-sizing-x-fixed min-h-42 resize-none break-all"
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
                            onClick={() => router.back()}
                            variant="secondary"
                            disabled={isPending || state.api.success}
                            type="reset"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="default"
                            disabled={isPending || state.api.success}
                        >
                            {isPending
                                ? 'Saving...'
                                : isCreating
                                  ? 'Publish Post'
                                  : 'Save Changes'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
};

export default PostForm;
