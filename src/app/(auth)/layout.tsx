import Wrapper from '@components/shared/Wrapper';

const AuthLayout = ({ children }: LayoutProps<'/'>) => {
    return (
        <Wrapper>
            <div className="flex flex-col items-center justify-center h-screen">
                <div className="flex flex-col items-center gap-y-5 md:grid md:grid-cols-2 md:gap-x-5">
                    <div className="md:h-full md:flex md:items-center md:justify-center">
                        <div className="flex flex-col items-center gap-y-1 md:gap-y-5">
                            <h1 className="text-3xl font-bold">Blog</h1>
                            <p className="text-muted-foreground text-center">
                                A developer blog featuring clear guides, system
                                architecture breakdowns, and real-world lessons
                                on building clean, scalable software.
                            </p>
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </Wrapper>
    );
};

export default AuthLayout;
