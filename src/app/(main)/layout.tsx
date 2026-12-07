import { AuthProvider } from '@/context/auth.context';
import Header from '@components/shared/Header';
import Wrapper from '@components/shared/Wrapper';

const MainLayout = ({ children }: LayoutProps<'/'>) => {
    return (
        <>
            <AuthProvider>
                <Header />
                <main className="my-20">
                    <Wrapper>{children}</Wrapper>
                </main>
            </AuthProvider>
        </>
    );
};

export default MainLayout;
