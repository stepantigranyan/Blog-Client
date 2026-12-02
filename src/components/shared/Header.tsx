'use client';

import { useRouter } from 'next/navigation';
import {Button} from "@components/ui/button";

import { Newspaper } from 'lucide-react';
import { navItems } from "@config/navigation";


const Header = () => {
    const router = useRouter();

    return (
        <div className="w-full flex items-center justify-between">
            <div className="inline-flex shrink-0 items-center gap-3">
                <Newspaper />
                <h1 className="font-bold text-2xl">Blog</h1>
            </div>

            <ul className="flex items-center gap-4">
                {
                    navItems.map((item, index) =>
                        <li key={index}>
                            <Button onClick={() => router.push(item.path)} variant={item.variant}>
                                <span className={`text-sm`}>{item.label}</span>
                            </Button>
                        </li>
                    )
                }
            </ul>
        </div>
    );
};

export default Header;