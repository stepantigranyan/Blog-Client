import AuthForm from '@/features/auth/components/form/AuthForm';

const SignInPage = () => {
    return (
        <div className="w-full px-5 md:w-xl md:px-0">
            <AuthForm type="signIn" />
        </div>
    );
};

export default SignInPage;
