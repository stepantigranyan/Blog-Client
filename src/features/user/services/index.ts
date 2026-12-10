'use server';

import {api} from "@/http";

export const editUsername = async (prevState, formData: FormData) => {
    const username = formData.get('username') as string;

    try {
        const response = await api.put(`/users/username`, {
            username: username,
        });
    } catch (error) {

    }
}