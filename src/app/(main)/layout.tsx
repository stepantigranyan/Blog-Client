import { AuthProvider } from '@/context/auth.context';
import Header from '@components/shared/Header';
import Wrapper from '@components/shared/Wrapper';

const MainLayout = ({ children }: LayoutProps<'/'>) => {
    return (
        <>
            <AuthProvider>
                <div className="flex flex-col">
                    <Header />
                    <main className="flex-1 my-10 md:my-20">
                        <Wrapper>{children}</Wrapper>
                    </main>
                </div>
            </AuthProvider>
        </>
    );
};

export default MainLayout;
