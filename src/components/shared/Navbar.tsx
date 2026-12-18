'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { ROUTES } from '@config/routes';
import { AlignRight, PlusCircle, UserCircle, LogIn, Home } from 'lucide-react';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@components/ui/dropdown-menu';
import { Button } from '@components/ui/button';

import { setAccessToken } from '@/http';
import { logout } from '@features/auth/services';
import {useAuth} from "@/context/auth.context";


const Navbar = () => {
    const { user, visibility, loading } = useAuth();

    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        setAccessToken(null);
        router.push(ROUTES.SIGN_IN);
    };

    if (loading) {
        return (<>
            <div />
            <div />
            <div />
        </>)
    }

    if (visibility.includes('user')) {
        return (
            <>
                <span className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                    <Link
                        href={ROUTES.LANDING_PAGE}
                        className="h-full inline-flex gap-x-2 items-center justify-center px-3"
                    >
                        <span className="hidden lg:block">Home</span>
                        <Home size={20} />
                    </Link>
                </span>

                <span className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                    <Link
                        href={ROUTES.ALL_POSTS_PAGE}
                        className="h-full inline-flex gap-x-2 items-center justify-center px-3"
                    >
                        <span className="hidden lg:block">All Posts</span>
                        <AlignRight size={20} />
                    </Link>
                </span>

                <span className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                    <Link
                        href={ROUTES.NEW_POST_PAGE}
                        className="h-full inline-flex gap-x-2 items-center justify-center px-3"
                    >
                        <span className="hidden lg:block">New Posts</span>
                        <PlusCircle size={20} />
                    </Link>
                </span>

                <DropdownMenu>
                    <DropdownMenuTrigger
                        className="h-full inline-flex gap-x-2 items-center justify-center px-3 cursor-pointer"
                        render={
                            <button className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                                <span className="hidden lg:block">Account</span>
                                <UserCircle size={20} />
                            </button>
                        }
                    />
                    <DropdownMenuContent className="w-40" align="start">
                        <DropdownMenuGroup>
                            <DropdownMenuItem>
                                <Link className='w-full' href={ROUTES.PUBLIC_ACCOUNT(user!.username)}>Profile</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Link className='w-full' href={ROUTES.ACCOUNT_SETTINGS}>Settings</Link>
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                            <DropdownMenuItem
                                onClick={handleLogout}
                                variant="destructive"
                            >
                                Log out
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
                    href={ROUTES.LANDING_PAGE}
                    className="h-full inline-flex gap-x-2 items-center justify-center px-3"
                >
                    <span className="hidden lg:block">Home</span>
                    <Home size={20} />
                </Link>
            </span>

            <span className="h-full inline-flex items-center justify-center transition-all duration-200 hover:bg-muted">
                <Link
                    href={ROUTES.ALL_POSTS_PAGE}
                    className="h-full inline-flex gap-x-2 items-center justify-center px-3"
                >
                    <span className="hidden lg:block">All Posts</span>
                    <AlignRight size={20} />
                </Link>
            </span>
            <span className="h-full inline-flex items-center justify-center ml-3">
                <Button className="cursor-pointer" variant="default">
                    <Link
                        href={ROUTES.SIGN_IN}
                        className="flex items-center gap-x-1"
                    >
                        <span className="hidden lg:block">Sign In</span>
                        <LogIn size={20} />
                    </Link>
                </Button>
            </span>
        </>
    );
};

export default Navbar;
