'use client';

import { useAuth } from '@/context/auth.context';

import GuestLanding from '@features/landing/pages/GuestLanding';
import AuthorizedLanding from '@features/landing/pages/AuthorizedLanding';

import { Spinner } from '@components/ui/spinner';

const LandingPage = () => {
    const { user, loading } = useAuth();

    if (loading) return <Spinner className="size-10" />;

    if (!user) {
        return <GuestLanding />;
    }

    return <AuthorizedLanding />;
};

export default LandingPage;
