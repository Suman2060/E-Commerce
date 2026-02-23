import api from "./api";
import type { LoginCredentials, AuthResponse, SignUpCredentials } from "../type/product";


const Token_Key = "auth_token";
const LOCAL_USERS_KEY = "local_users";

export const loginUser = async (credential: LoginCredentials): Promise<string> => {
    // Check local users first (for those who signed up during this session)
    const localUsers = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || '[]');
    const localMatch = localUsers.find((u: SignUpCredentials) =>
        u.username === credential.username && u.password === credential.password
    );

    if (localMatch) {
        const token = "local_token_" + btoa(credential.username);
        localStorage.setItem(Token_Key, token);
        return token;
    }

    // Fallback to real API
    const response = await api.post<AuthResponse>("/auth/login", credential)
    const token = response.data.token
    localStorage.setItem(Token_Key, token)
    return token
};

export const signupUser = async (credentials: SignUpCredentials): Promise<void> => {
    // Hit the real API (demo only, doesn't persist)
    await api.post("/users", credentials);

    // Persist locally so login works for this user
    const localUsers = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || '[]');
    localUsers.push(credentials);
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(localUsers));
};

export const logoutUser = (): void => {
    localStorage.removeItem(Token_Key)
}

export const getStoredToken = (): string | null => {
    return localStorage.getItem(Token_Key)
}