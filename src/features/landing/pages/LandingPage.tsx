'use client';

import { useAuth } from '@/context/auth.context';
import GuestLanding from '@features/landing/components/GuestLanding';
import AuthorizedLanding from '@features/landing/components/AuthorizedLanding';

const LandingPage = () => {
    const { user, loading } = useAuth();

    if (loading) return <h1>Loading...</h1>;

    if (!user) {
        return <GuestLanding />;
    }

    return <AuthorizedLanding />;
};

export default LandingPage;
