'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth.context';

import { Button } from '@components/ui/button';

import { Newspaper } from 'lucide-react';
import { navItems } from '@config/navigation';
import {ROUTES} from "@config/routes";

const Header = () => {
    const { visibility, loading } = useAuth();
    const router = useRouter();

    return (
        <div className="w-full flex items-center justify-between">
            <div
                className="inline-flex shrink-0 items-center gap-3 cursor-pointer"
                onClick={() => router.push(ROUTES.LANDING_PAGE)}
            >
                <Newspaper className='size-8'/>
                <h1 className="font-bold text-3xl">Blog</h1>
            </div>

            {
                !loading && (
                    <ul className="flex items-center gap-4">
                        {navItems.map((item, index) => (
                            <li key={index}>
                                {visibility.includes(item.visibility) && (
                                    <Button
                                        onClick={() => router.push(item.path)}
                                        variant={item.variant}
                                    >
                                        <span className={`text-sm`}>{item.label}</span>
                                    </Button>
                                )}
                            </li>
                        ))}
                    </ul>
                )
            }
        </div>
    );
};

export default Header;
