'use client';

import Wrapper from '@components/shared/Wrapper';

import { PenLine } from 'lucide-react';

import { ROUTES } from '@config/routes';
import Navbar from '@components/shared/Navbar';
import Link from 'next/link';

const Header = () => {
    return (
        <header className="shadow-sm sticky top-0 left-0 rigth-0 bg-white z-100">
            <Wrapper>
                <div className="w-full h-15 flex items-center justify-between">
                    <Link
                        className="inline-flex shrink-0 items-center gap-3 cursor-pointer"
                        href={ROUTES.LANDING_PAGE}
                    >
                        <PenLine className="size-5 md:size-8" />
                        <h1 className="font-bold text-xl md:text-3xl">
                            JustWrite
                        </h1>
                    </Link>

                    <ul className="flex items-center h-full">
                        <Navbar />
                    </ul>
                </div>
            </Wrapper>
        </header>
    );
};

export default Header;
