'use client';

import {
    ReactNode,
    useState,
    useEffect,
    useRef,
    createContext,
    useContext,
} from 'react';
import { AuthResponse, UserAttributes } from '@features/auth/types';
import { Visibility } from '@/types';
import { api, setAccessToken } from '@/http';

interface AuthContextAttributes {
    user: UserAttributes | null;
    logout: () => void;
    login: (user: UserAttributes, token?: string) => void;
    visibility: Visibility[];
    loading: boolean;
    editPublicInfo: (
        username: string,
        firstName: string,
        lastName: string
    ) => void;
}

const AuthContext = createContext<AuthContextAttributes | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<UserAttributes | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [visibility, setVisibility] = useState<Visibility[]>(['all']);

    const isFetched = useRef(false);

    useEffect(() => {
        isFetched.current = true;

        const getUser = async () => {
            try {
                const { data } = await api.post<{ data: AuthResponse }>(
                    '/auth/refresh',
                    {},
                    { withCredentials: true }
                );

                setAccessToken(data.data.tokens.accessToken);
                setUser(data.data.user);
                setVisibility(['user', 'all']);
            } catch {
                setAccessToken(null);
                setUser(null);
                setVisibility(['guest', 'all']);
            } finally {
                setLoading(false);
            }
        };

        getUser();
    }, []);

    const logout = () => {
        setAccessToken(null);
        setUser(null);
        setVisibility(['guest', 'all']);
    };

    const login = (userData: UserAttributes, token?: string) => {
        if (token) setAccessToken(token);
        setUser(userData);
        setVisibility(['user', 'all']);
    };

    const editPublicInfo = (
        username: string,
        firstName: string,
        lastName: string
    ) => {
        setUser((prev) => ({ ...prev!, username, firstName, lastName }));
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                logout,
                login,
                visibility,
                loading,
                editPublicInfo,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const data = useContext(AuthContext);

    if (!data) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return data;
};
