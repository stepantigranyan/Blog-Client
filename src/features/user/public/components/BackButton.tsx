'use client';

import { useRouter } from 'next/navigation';

import { Button } from '@components/ui/button';
import { ArrowLeft } from 'lucide-react';

const BackButton = () => {
    const router = useRouter();

    const handleBack = () => {
        router.back();
    };

    return (
        <Button
            onClick={handleBack}
            variant="secondary"
            className="cursor-pointer"
        >
            <ArrowLeft />
            Back
        </Button>
    );
};

export default BackButton;
