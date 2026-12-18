'use client';

import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '@/context/auth.context';

import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/card';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from '@components/ui/input-group';
import { Separator } from '@components/ui/separator';

import UserItemSkeleton from '@features/user/my/loadings/UserItemLoading';
import UserItem from '@features/user/my/components/UserItem';

import { Search } from 'lucide-react';

import { UserAttributes } from '@features/auth/types';
import { getUserSubscribers } from '@features/user/services';
import UsersListEmpty from '../empty/UsersListEmpty';
import { Skeleton } from '@components/ui/skeleton';

interface UsersListProps {
    type: 'followers' | 'followings';
}

const UsersList: FC<UsersListProps> = ({ type }) => {
    const { user } = useAuth();
    const [loading, setLoading] = useState<boolean>(false);
    const [users, setUsers] = useState<
        Omit<UserAttributes, 'password'>[] | null
    >(null);

    const [search, setSearch] = useState<string>('');

    const handleSearch = (event: { target: { value: string } }) => {
        const { value } = event.target;
        setSearch(value);
    };

    useEffect(() => {
        if (!user?.id) return;

        const delay = search === '' ? 0 : 1000;

        const timer = setTimeout(async () => {
            try {
                setLoading(true);
                const response = await getUserSubscribers(
                    user.id,
                    type,
                    search
                );
                setUsers(response?.data ?? []);
            } catch (error) {
                setUsers(null);
            } finally {
                setLoading(false);
            }
        }, delay);

        return () => clearTimeout(timer);
    }, [search, type]);

    return (
        <Card>
            <CardHeader className="grid items-center grid-cols-1 gap-5 md:grid-cols-2">
                <CardTitle className="flex items-center gap-x-2">
                    <span className="text-lg">
                        {type === 'followings' ? 'Followers' : 'Followings'}
                    </span>
                    {!user || loading ? (
                        <Skeleton className="w-5 h-5" />
                    ) : (
                        <span className="text-muted-foreground">
                            {users?.length}
                        </span>
                    )}
                </CardTitle>
                <InputGroup>
                    <InputGroupInput
                        onChange={handleSearch}
                        value={search}
                        placeholder="Seach username"
                    />
                    <InputGroupAddon>
                        <Search />
                    </InputGroupAddon>
                </InputGroup>
            </CardHeader>
            <Separator />
            <CardContent>
                <div className="flex flex-col gap-y-2">
                    {!users || loading ? (
                        <>
                            <UserItemSkeleton />
                            <UserItemSkeleton />
                            <UserItemSkeleton />
                            <UserItemSkeleton />
                        </>
                    ) : users.length === 0 ? (
                        <UsersListEmpty username={search} type={type} />
                    ) : (
                        <>
                            {users!.map((user) => (
                                <UserItem key={user.id} person={user} />
                            ))}
                        </>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

export default UsersList;
