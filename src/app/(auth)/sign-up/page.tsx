import AuthForm from '@/features/auth/components/form/AuthForm';

const SignUpPage = () => {
    return (
        <div className="w-full px-5 md:w-xl md:px-0">
            <AuthForm type="signUp" />
        </div>
    );
};

export default SignUpPage;
