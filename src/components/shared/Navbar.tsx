'use client';

import { FC } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { ROUTES } from '@config/routes';
import {
    AlignRight,
    LogOut,
    PlusCircle,
    UserCircle,
    LogIn,
} from 'lucide-react';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from '@components/ui/dropdown-menu';
import { Button } from '@components/ui/button';

import { Visibility } from '@/types';

import { setAccessToken } from '@/http';
import { logout } from '@features/auth/services';

interface NavbarProps {
    visibility: Visibility[];
}

const Navbar: FC<NavbarProps> = ({ visibility }) => {
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        setAccessToken(null);
        router.push(ROUTES.SIGN_IN);
    };

    if (visibility.includes('user')) {
        return (
            <>
                <span className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                    <Link
                        href={ROUTES.ALL_POSTS_PAGE}
                        className="h-full inline-flex gap-x-2 items-center justify-center px-3"
                    >
                        <span className="hidden md:block">All Posts</span>
                        <AlignRight size={20} />
                    </Link>
                </span>
                <span className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                    <Link
                        href={ROUTES.NEW_POST_PAGE}
                        className="h-full inline-flex gap-x-2 items-center justify-center px-3"
                    >
                        <span className="hidden md:block">New Posts</span>
                        <PlusCircle size={20} />
                    </Link>
                </span>
                <DropdownMenu>
                    <DropdownMenuTrigger
                        className="h-full inline-flex gap-x-2 items-center justify-center px-3"
                        render={
                            <button className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                                <span className="hidden md:block">Account</span>
                                <UserCircle size={20} />
                            </button>
                        }
                    />
                    <DropdownMenuContent className="w-40" align="start">
                        <DropdownMenuGroup>
                            <DropdownMenuItem>
                                <Link href={ROUTES.MY_ACCOUNT}>Profile</Link>
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                            <DropdownMenuItem onClick={handleLogout}>
                                Log out
                                <DropdownMenuShortcut>
                                    <LogOut />
                                </DropdownMenuShortcut>
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            </>
        );
    }

    return (
        <>
            <span className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                <Link
                    href={ROUTES.ALL_POSTS_PAGE}
                    className="h-full inline-flex gap-x-2 items-center justify-center px-3"
                >
                    <span className="hidden md:block">All Posts</span>
                    <AlignRight size={20} />
                </Link>
            </span>
            <span className="h-full inline-flex items-center justify-center ml-3">
                <Button
                    className='cursor-pointer'
                    variant="default"
                >
                    <Link href={ROUTES.SIGN_IN}>
                                         <span className="hidden md:block">Sign In</span>
                    <LogIn size={20} />
                    </Link>
                </Button>
            </span>
        </>
    );
};

export default Navbar;
