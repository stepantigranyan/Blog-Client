import Wrapper from '@/components/shared/Wrapper';
import Header from '@/components/shared/Header';

const AuthLayout = ({ children }: LayoutProps<'/'>) => {
    return (
        <>
            <header className="absolute top-0 left-0 w-full z-10 shadow-xs">
                <Wrapper>
                    <Header />
                </Wrapper>
            </header>
            <div className="h-screen w-full flex items-center justify-center">
                {children}
            </div>
        </>
    );
};

export default AuthLayout;
