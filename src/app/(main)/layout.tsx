import { AuthProvider } from '@/context/auth.context';
import Header from '@components/shared/Header';
import Wrapper from '@components/shared/Wrapper';

const MainLayout = ({ children }: LayoutProps<'/'>) => {
    return (
        <>
            <AuthProvider>
                <header className="absolute top-0 left-0 w-full shadow-sm">
                    <Wrapper>
                        <Header />
                    </Wrapper>
                </header>
                <main className="mt-20">
                    <Wrapper>{children}</Wrapper>
                </main>
            </AuthProvider>
        </>
    );
};

export default MainLayout;
