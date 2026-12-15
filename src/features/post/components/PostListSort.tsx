'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@components/ui/select';
import { Button } from '@components/ui/button';

import { SORT_TYPES } from '@/lib/consts';
import { ROUTES } from '@config/routes';

type sortSelectAttributes = { label: string; value: SORT_TYPES };

const sortSelectValues: sortSelectAttributes[] = [
    { label: 'Newest first', value: 'DESC' },
    { label: 'Oldest first', value: 'ASC' },
];

const PostListSort = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const currentSort = (searchParams.get('sort') as SORT_TYPES) || 'DESC';
    const [sortType, setSortType] = useState<SORT_TYPES>(currentSort);

    useEffect(() => {
        const sortFromUrl = (searchParams.get('sort') as SORT_TYPES) || 'DESC';
        setSortType(sortFromUrl);
    }, [searchParams]);

    const handleSubmit = () => {
        const query = new URLSearchParams(searchParams.toString());
        query.set('sort', sortType);
        router.push(`${ROUTES.ALL_POSTS_PAGE}?${query.toString()}`);
    };

    return (
        <div className="flex items-center gap-x-2">
            <Select
                value={sortType}
                onValueChange={(val) => setSortType(val as SORT_TYPES)}
                name="sort"
            >
                <SelectTrigger>
                    <SelectValue>
                        {
                            sortSelectValues.find(
                                (item) => item.value === sortType
                            )!.label
                        }
                    </SelectValue>
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {sortSelectValues.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>

            <Button onClick={handleSubmit}>Filter</Button>
        </div>
    );
};

export default PostListSort;
