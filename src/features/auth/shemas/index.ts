import { z } from 'zod';

export const SignUpShema = z
    .object({
        username: z
            .string()
            .trim()
            .min(2, { message: 'Username must be at least 3 characters' })
            .max(50, { message: 'Username cannot exceed 100 characters' }),

        email: z.email({ message: 'Enter a valid email address' }),

        password: z
            .string()
            .trim()
            .min(8, { message: 'Password must be at least 8 characters' })
            .refine((val) => !/\s/.test(val), {
                message: 'Password cannot contain spaces',
            }),

        confirmPassword: z.string().trim(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    });

export type SignUpAttributes = z.infer<typeof SignUpShema>;
export type SignUpErrorTypes = Partial<
    Record<keyof SignUpAttributes | 'incorrect', string[] | undefined>
>;
