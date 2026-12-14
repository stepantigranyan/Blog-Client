'use client';

import {
    ChangeEvent,
    SubmitEvent,
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, X } from 'lucide-react';

import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from '@/components/ui/input-group';
import { Button } from '@components/ui/button';

const PostListSearch = () => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    const [search, setSearch] = useState<string>(
        () => searchParams.get('content') ?? ''
    );
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    useEffect(() => {
        setSearch(searchParams.get('content') ?? '');
    }, [searchParams]);

    const updateUrl = useCallback(
        (value: string) => {
            const query = new URLSearchParams(searchParams.toString());
            const trimmed = value.trim();

            if (trimmed) {
                query.set('content', trimmed);
            } else {
                query.delete('content');
            }

            query.delete('page');
            const queryString = query.toString();
            router.replace(
                queryString ? `${pathname}?${queryString}` : pathname
            );
        },
        [pathname, router, searchParams]
    );

    const handleSearch = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }
        updateUrl(search);
    };

    const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
        const { value } = event.currentTarget;
        setSearch(value);

        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        timerRef.current = setTimeout(() => {
            updateUrl(value);
        }, 1000);
    };

    const handleReset = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }
        setSearch('');
        updateUrl('');
    };

    return (
        <div className="w-full md:w-1/3">
            <form onSubmit={handleSearch}>
                <InputGroup>
                    <InputGroupInput
                        value={search}
                        onChange={handleInput}
                        placeholder="Search"
                        id="search-input"
                        name="search-input"
                    />

                    {search && (
                        <InputGroupAddon align="inline-end">
                            <Button
                                type="button"
                                size="icon-xs"
                                variant="ghost"
                                onClick={handleReset}
                            >
                                <X />
                            </Button>
                        </InputGroupAddon>
                    )}

                    <InputGroupAddon align="inline-end">
                        <InputGroupButton
                            className="cursor-pointer"
                            size="icon-xs"
                            variant="secondary"
                            type="submit"
                        >
                            <Search />
                        </InputGroupButton>
                    </InputGroupAddon>
                </InputGroup>
            </form>
        </div>
    );
};

export default PostListSearch;
