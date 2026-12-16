import UserItem from "@features/user/my/UserItem";
import {useAuth} from "@/context/auth.context";
import {useEffect, useState} from "react";
import {UserAttributes} from "@features/auth/types";
import {getUserFollowings} from "@features/user/services";


const UsersList= () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState<boolean>(false);
    const [users, setUsers] = useState<(Omit<UserAttributes, 'password'>)[] | null>(null);

    useEffect(() => {
        const getUsers = async () => {
            try {
                setLoading(true);
                const response = await getUserFollowings(user!.id);
            } catch (error) {

            } finally {
                setLoading(false);
            }
        }

        getUsers();
    })

    if (!users || loading) {
        return <>Loading</>
    }

    if (users.length === 0) {
        return <>No</>
    }

    return (
        <div className='flex flex-col gap-y-2'>
            {users.map((user) => <UserItem key={user.id} user={user} />)}
        </div>
    )
};

export default UsersList;