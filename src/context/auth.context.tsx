'use client';

import {
    ReactNode,
    useState,
    useEffect,
    createContext,
    useContext,
} from 'react';
import { AuthResponse, UserAttributes } from '@features/auth/types';
import { Visibility } from '@/types';

import { setAccessToken } from '@/http';
import { api } from '@/http';

interface AuthContextAttributes {
    user: UserAttributes | null;
    logout: () => void;
    login: (user: UserAttributes) => void;
    visibility: Visibility[];
    loading: boolean;
    editUsername: (name: string) => void;
}

const AuthContext = createContext<AuthContextAttributes | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<UserAttributes | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [visibility, setVisibility] = useState<Visibility[]>([]);

    useEffect(() => {
        const getUser = async () => {
            try {
                setLoading(true);
                const { data } = await api.post<{ data: AuthResponse }>(
                    '/auth/refresh',
                    {},
                    { withCredentials: true }
                );

                setAccessToken(data.data.tokens.accessToken);
                setUser(data.data.user);
                setVisibility(['user', 'all']);
            } catch (error) {
                setUser(null);
                setVisibility(['guest', 'all']);
            } finally {
                setLoading(false);
            }
        };

        getUser();
    }, []);

    const logout = () => {
        setUser(null);
    };

    const login = (user: UserAttributes | null) => {
        setUser(user);
    };

    const editUsername = (changeUsername: string) => {
        setUser((prev) => ({ ...prev!, username: changeUsername }));
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                logout,
                login,
                visibility: visibility,
                loading,
                editUsername,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const data = useContext(AuthContext)!;

    if (!data) {
        throw new Error('useAuth must be used within a AuthProvider');
    }

    return data!;
};
