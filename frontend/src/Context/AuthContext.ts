import { createContext } from 'react';


export interface AuthContextType {
    isAuthenticated: boolean;
    userRole: string;
    userId: string;
    userFirstName: string;
    userLastName: string;
    userEmail: string;
    login: (accessToken: string, refreshToken: string) => void;
    logout: () => void;
    showLoginModal: () => void;
    closeModal: () => void;    
    attemptTokenRefresh: () => void;
    //loginWithGoogle: (accessToken: string, refreshToken: string, user:any) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);