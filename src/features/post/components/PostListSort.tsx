'use client';

import { useRouter, useSearchParams } from 'next/navigation';

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@components/ui/select';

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

    const handleSubmit = (sortType: SORT_TYPES) => {
        const query = new URLSearchParams(searchParams.toString());
        query.set('sort', sortType);
        router.push(`${ROUTES.ALL_POSTS_PAGE}?${query.toString()}`);
    };

    return (
        <div className="flex items-center gap-x-2">
            <Select
                value={currentSort}
                onValueChange={(val) => handleSubmit(val!)}
                name="sort"
            >
                <SelectTrigger>
                    <SelectValue>
                        {
                            sortSelectValues.find(
                                (item) => item.value === currentSort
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
        </div>
    );
};

export default PostListSort;
