// 📄 src/hooks/useAuth.ts

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState, AppDispatch } from "../store";
import { loginThunk, signupThunk, logout as logoutAction, clearError } from "../store/AuthSlice";
import type { LoginCredentials, SignUpCredentials } from "../type/product";

/**
 * Custom hook to manage authentication.
 * Centralizes login, signup, and logout logic.
 */
export const useAuth = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const { token, isAuthenticated, loading, error } = useSelector(
        (state: RootState) => state.auth
    );

    const login = async (credentials: LoginCredentials) => {
        const result = await dispatch(loginThunk(credentials));
        if (loginThunk.fulfilled.match(result)) {
            navigate("/");
            return { success: true };
        }
        return { success: false, error: result.payload as string };
    };

    const signup = async (credentials: SignUpCredentials) => {
        const result = await dispatch(signupThunk(credentials));
        if (signupThunk.fulfilled.match(result)) {
            navigate("/login", {
                state: { message: "Account created successfully! Please sign in." }
            });
            return { success: true };
        }
        return { success: false, error: result.payload as string };
    };

    const logout = () => {
        dispatch(logoutAction());
        navigate("/login");
    };

    const clearAuthError = () => {
        dispatch(clearError());
    };

    return {
        token,
        isAuthenticated,
        loading,
        error,
        login,
        signup,
        logout,
        clearAuthError
    };
};
