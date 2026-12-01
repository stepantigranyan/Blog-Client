export interface UserAttributes {
    id: string;
    username: string;
    email: string;
    password: string;

    createdAt: string;
    updatedAt: string;
}

export interface UserSignUpAttributes extends Omit<
    UserAttributes,
    'id' | 'createdAt' | 'updatedAt'
> {
    repeatedPassword: string;
}

export interface UserSignInAttributes extends Omit<
    UserAttributes,
    'id' | 'createdAt' | 'updatedAt' | 'email'
> {}
