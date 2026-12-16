'use client';

import {FC} from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

import { Avatar, AvatarFallback } from "@components/ui/avatar";
import {
    Item,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item";

import {ROUTES} from "@config/routes";
import {UserAttributes} from "@features/auth/types";

interface UserItemProps {
    user: Omit<UserAttributes, 'password'>;
}

function getInitials(user: Omit<UserAttributes, 'password'>): string {
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
}

const UserItem: FC<UserItemProps> = ({ user }: UserItemProps) => {
    return (
        <Item variant='outline' className="py-3">
            <ItemMedia>
                <Avatar className="size-10">
                    <AvatarFallback className="text-xs font-medium">
                        {getInitials(user)}
                    </AvatarFallback>
                </Avatar>
            </ItemMedia>

            <ItemContent className="min-w-0">
                <ItemTitle className="truncate">
                    <Link href={ROUTES.PUBLIC_ACCOUNT(user.username)} className="hover:underline">
                        @{user.username}
                    </Link>
                </ItemTitle>

                <ItemDescription className="flex items-center gap-1.5 truncate">
                    <Mail className="size-3.5 shrink-0" />
                    <span className="truncate">{user.email}</span>
                </ItemDescription>
            </ItemContent>
        </Item>
    );
};

export default UserItem;