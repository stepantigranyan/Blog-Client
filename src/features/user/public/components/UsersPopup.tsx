import { FC, useEffect, useState } from 'react';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { UserAttributes } from '@features/auth/types';
import { ScrollArea } from '@components/ui/scroll-area';
import { Search, Users } from 'lucide-react';
import UserItem from '@features/user/my/components/UserItem';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from '@components/ui/input-group';

interface UserPopupProps {
    type: 'followers' | 'following';
    count: number;
}

const UsersPopup: FC<UserPopupProps> = ({ type, count }) => {
    // const [showedUsers, setShowedUsers] =
    //     useState<Omit<UserAttributes, 'password'>[]>(users);
    // const [search, setSearch] = useState<string>('');
    //
    // useEffect(() => {
    //     const delay = search ? 0 : 1000;
    //
    //     const timer = setTimeout(() => {
    //         setShowedUsers(
    //             users.filter((x) => x.username.includes(search.toLowerCase()))
    //         );
    //     }, delay);
    //
    //     return () => clearTimeout(timer);
    // }, [search]);
    //
    // const handleSearch = (event: { target: { value: string } }) => {
    //     const { value } = event.target;
    //     setSearch(value);
    // };

    return (
        <Dialog>
            <DialogTrigger
                render={
                    <button className="flex flex-col cursor-pointer">
                        <span className="font-bold hover:underline">
                            {type === 'followers' ? 'Followers' : 'Following'}
                        </span>
                        <span className="font-bold">{count}</span>
                    </button>
                }
            />

            <DialogContent showCloseButton={false} className="sm:max-w-md">
                <DialogHeader className="grid grid-cols-1 gap-2 items-center md:grid-cols-2">
                    <DialogTitle>
                        {type === 'followers' ? 'Followers' : 'Following'}
                    </DialogTitle>
                    <InputGroup>
                        <InputGroupAddon>
                            <Search />
                        </InputGroupAddon>
                        {/*<InputGroupInput*/}
                        {/*    onChange={handleSearch}*/}
                        {/*    value={search}*/}
                        {/*    placeholder="Search"*/}
                        {/*/>*/}
                    </InputGroup>
                </DialogHeader>

                <ScrollArea className="max-h-[320px] pr-3">
                    {/*{showedUsers.length === 0 ? (*/}
                    {/*    <div className="flex flex-col items-center justify-center  py-8 text-center">*/}
                    {/*        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">*/}
                    {/*            <Users className="h-5 w-5" />*/}
                    {/*        </div>*/}
                    {/*        <p className="text-sm font-medium">*/}
                    {/*            No users found*/}
                    {/*        </p>*/}
                    {/*        <p className="text-xs text-muted-foreground">*/}
                    {/*            There is nobody in this list yet.*/}
                    {/*        </p>*/}
                    {/*    </div>*/}
                    {/*) : (*/}
                    {/*    <div className="flex flex-col gap-y-2">*/}
                    {/*        {showedUsers.map((user) => (*/}
                    {/*            <UserItem person={user} key={user.id} />*/}
                    {/*        ))}*/}
                    {/*    </div>*/}
                    {/*)}*/}
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
};

export default UsersPopup;
