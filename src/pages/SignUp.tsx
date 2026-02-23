// 📄 src/pages/SignUp.tsx

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import type { AppDispatch, RootState } from "../store";
import { signupThunk, clearError } from "../store/AuthSlice";
import Button from "../components/ui/Button";

const SignUp = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const { loading, error, isAuthenticated } = useSelector(
        (state: RootState) => state.auth
    );

    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [formErrors, setFormErrors] = useState({
        email: "",
        username: "",
        password: "",
        confirmPassword: ""
    });

    // Already logged in → redirect to home
    useEffect(() => {
        if (isAuthenticated) navigate("/");
    }, [isAuthenticated, navigate]);

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        if (error) dispatch(clearError());
        if (formErrors.email) setFormErrors((p) => ({ ...p, email: "" }));
    };

    const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
        if (error) dispatch(clearError());
        if (formErrors.username) setFormErrors((p) => ({ ...p, username: "" }));
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
        if (error) dispatch(clearError());
        if (formErrors.password) setFormErrors((p) => ({ ...p, password: "" }));
    };

    const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setConfirmPassword(e.target.value);
        if (formErrors.confirmPassword) setFormErrors((p) => ({ ...p, confirmPassword: "" }));
    };

    // Validate before hitting the API
    const validate = (): boolean => {
        const errors = { email: "", username: "", password: "", confirmPassword: "" };
        let isValid = true;

        if (!email.trim()) {
            errors.email = "Email is required";
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            errors.email = "Email is invalid";
            isValid = false;
        }

        if (!username.trim()) {
            errors.username = "Username is required";
            isValid = false;
        }

        if (!password.trim()) {
            errors.password = "Password is required";
            isValid = false;
        } else if (password.length < 6) {
            errors.password = "Password must be at least 6 characters";
            isValid = false;
        }

        if (password !== confirmPassword) {
            errors.confirmPassword = "Passwords do not match";
            isValid = false;
        }

        setFormErrors(errors);
        return isValid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        const result = await dispatch(signupThunk({ email, username, password }));
        if (signupThunk.fulfilled.match(result)) {
            // After signup, redirect to login
            navigate("/login", { state: { message: "Account created successfully! Please sign in." } });
        }
    };

    return (
        <main className="min-h-[80vh] flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">

                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-black text-slate-800">Create Account</h1>
                        <p className="text-slate-500 mt-2 text-sm">
                            Join FakeStore today
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

                        {/* Email */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={handleEmailChange}
                                placeholder="Enter your email"
                                className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors
                  ${formErrors.email
                                        ? "border-red-400 focus:border-red-500"
                                        : "border-slate-200 focus:border-indigo-500"
                                    }`}
                            />
                            {formErrors.email && (
                                <p className="text-red-500 text-xs">{formErrors.email}</p>
                            )}
                        </div>

                        {/* Username */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="username" className="text-sm font-semibold text-slate-700">
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={handleUsernameChange}
                                placeholder="Choose a username"
                                className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors
                  ${formErrors.username
                                        ? "border-red-400 focus:border-red-500"
                                        : "border-slate-200 focus:border-indigo-500"
                                    }`}
                            />
                            {formErrors.username && (
                                <p className="text-red-500 text-xs">{formErrors.username}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="password" className="text-sm font-semibold text-slate-700">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={handlePasswordChange}
                                placeholder="Create a password"
                                className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors
                  ${formErrors.password
                                        ? "border-red-400 focus:border-red-500"
                                        : "border-slate-200 focus:border-indigo-500"
                                    }`}
                            />
                            {formErrors.password && (
                                <p className="text-red-500 text-xs">{formErrors.password}</p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="confirmPassword" className="text-sm font-semibold text-slate-700">
                                Confirm Password
                            </label>
                            <input
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={handleConfirmPasswordChange}
                                placeholder="Confirm your password"
                                className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors
                  ${formErrors.confirmPassword
                                        ? "border-red-400 focus:border-red-500"
                                        : "border-slate-200 focus:border-indigo-500"
                                    }`}
                            />
                            {formErrors.confirmPassword && (
                                <p className="text-red-500 text-xs">{formErrors.confirmPassword}</p>
                            )}
                        </div>

                        {/* API error */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm">
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <Button variant="primary" isLoading={loading} className="w-full py-2.5 mt-2">
                            {loading ? "Creating Account..." : "Sign Up"}
                        </Button>

                        {/* Login link */}
                        <p className="text-center text-sm text-slate-500 mt-2">
                            Already have an account?{" "}
                            <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
                                Sign In
                            </Link>
                        </p>

                    </form>
                </div>
            </div>
        </main>
    );
};

export default SignUp;
