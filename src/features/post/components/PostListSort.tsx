'use client'

import { useRouter, useSearchParams } from 'next/navigation';

import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@components/ui/select";

import {SORT_TYPES} from "@/lib/consts";
import {ROUTES} from "@config/routes";

type sortSelectAttributes = { label: string; value: SORT_TYPES };

const sortSelectValues: sortSelectAttributes[] = [
    { label: "Newest first", value: "DATE_DESC" },
    { label: "Oldest first", value: "DATE_ASC" },
    { label: "From A - Z", value: "ASC" },
    { label: "From Z - A", value: "DESC" },
];

const PostListSort = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleClick = (value: SORT_TYPES) => {
        const query = new URLSearchParams(searchParams);
        query.set('sort', value);
        router.push(`${ROUTES.LANDING_PAGE}?${query}`);
    }

    return (
        <div className="flex items-center gap-x-2">
            <Select
                defaultValue={searchParams.get("sort") ?? 'Newest first'}
                items={sortSelectValues}
                name="sort"
            >
                <SelectTrigger>
                    <SelectValue placeholder="Sort" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {sortSelectValues.map((item) => (
                            <SelectItem
                                key={item.value}
                                value={item.value}
                                onClick={() => handleClick(item.value)}
                            >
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