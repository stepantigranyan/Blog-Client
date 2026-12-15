'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth.context';

import Wrapper from '@components/shared/Wrapper';

import { Newspaper } from 'lucide-react';

import { ROUTES } from '@config/routes';
import Navbar from '@components/shared/Navbar';

const Header = () => {
    const { visibility, logout } = useAuth();
    const router = useRouter();

    return (
        <header className="shadow-sm">
            <Wrapper>
                <div className="w-full h-15 flex items-center justify-between">
                    <div
                        className="inline-flex shrink-0 items-center gap-3 cursor-pointer"
                        onClick={() => router.push(ROUTES.LANDING_PAGE)}
                    >
                        <Newspaper className="size-5 md:size-8" />
                        <h1 className="font-bold text-xl md:text-3xl">Blog</h1>
                    </div>

                    <ul className="flex items-center h-full">
                        <Navbar visibility={visibility} logoutUser={logout} />
                    </ul>
                </div>
            </Wrapper>
        </header>
    );
};

export default Header;
