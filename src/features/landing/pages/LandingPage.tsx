'use client';

import { useAuth } from '@/context/auth.context';

import GuestLanding from '@features/landing/components/GuestLanding';
import AuthorizedLanding from '@features/landing/components/AuthorizedLanding';

import {Spinner} from "@components/ui/spinner";

const LandingPage = () => {
    const { user, loading } = useAuth();

    if (loading) return <Spinner className='size-10'/>;

    if (!user) {
        return <GuestLanding />;
    }

    return <AuthorizedLanding />;
};

export default LandingPage;
