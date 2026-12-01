import Wrapper from '@/components/shared/Wrapper';
import Header from '@/components/shared/Header';

const MainLayout = ({ children }: LayoutProps<'/'>) => {
    return (
        <>
            <header className="absolute top-0 left-0 w-full z-10 shadow-xs">
                <Wrapper>
                    <Header />
                </Wrapper>
            </header>
            <div className='mt-30'>
                <Wrapper>
                    {children}
                </Wrapper>
            </div>
        </>
    )
};

export default MainLayout;