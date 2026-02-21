import api from "./api";
import type { LoginCredentials, AuthResponse } from "../type/product";


const Token_Key = "auth_token";

export const loginUser = async (credential: LoginCredentials): Promise<string> => {
    const response = await api.post<AuthResponse>("/auth/login", credential)
    const token = response.data.token
    localStorage.setItem(Token_Key, token)
    return token
};
export const logoutUser = (): void => {
    localStorage.removeItem(Token_Key)
}

export const getStoredToken = (): string | null => {
    return localStorage.getItem(Token_Key)
}