import BackButton from '@features/user/public/components/BackButton';

const PublicProfileLayout = ({ children }: LayoutProps<'/'>) => {
    return (
        <div className="grid grid-rows-[auto_1fr] gap-2">
            <div>
                <BackButton />
            </div>
            {children}
        </div>
    );
};

export default PublicProfileLayout;
