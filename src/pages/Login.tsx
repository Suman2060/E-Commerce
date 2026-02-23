// 📄 src/pages/Login.tsx

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation, Link } from "react-router-dom";
import type { AppDispatch, RootState } from "../store";
import { loginThunk, clearError } from "../store/AuthSlice";
import Button from "../components/ui/Button";

const Login = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message;

  const { loading, error, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [formErrors, setFormErrors] = useState({ username: "", password: "" });

  // Already logged in → redirect to home
  useEffect(() => {
    if (isAuthenticated) navigate("/");
  }, [isAuthenticated, navigate]);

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

  // Validate before hitting the API
  const validate = (): boolean => {
    const errors = { username: "", password: "" };
    let isValid = true;

    if (!username.trim()) {
      errors.username = "Username is required";
      isValid = false;
    }
    if (!password.trim()) {
      errors.password = "Password is required";
      isValid = false;
    } else if (password.length < 4) {
      errors.password = "Password must be at least 4 characters";
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const result = await dispatch(loginThunk({ username, password }));
    if (loginThunk.fulfilled.match(result)) {
      navigate("/");
    }
  };

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-slate-800">Welcome back</h1>
            <p className="text-slate-500 mt-2 text-sm">
              Sign in to your FakeStore account
            </p>
          </div>

          {/* Success message from signup */}
          {successMessage && (
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 mb-6 text-xs text-emerald-700">
              <p className="font-semibold">{successMessage}</p>
            </div>
          )}

          {/* Test credentials hint */}
          {!successMessage && (
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 mb-6 text-xs text-indigo-700">
              <p className="font-bold mb-1">Test credentials:</p>
              <p>Username: <span className="font-mono">mor_2314</span></p>
              <p>Password: <span className="font-mono">83r5^_</span></p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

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
                placeholder="Enter your username"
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
                placeholder="Enter your password"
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

            {/* API error */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Submit */}
            <Button variant="primary" isLoading={loading} className="w-full py-2.5 mt-2">
              {loading ? "Signing in..." : "Sign In"}
            </Button>

            {/* Signup link */}
            <p className="text-center text-sm text-slate-500 mt-2">
              Don't have an account?{" "}
              <Link to="/signup" className="text-indigo-600 font-semibold hover:underline">
                Sign Up
              </Link>
            </p>

          </form>
        </div>
      </div>
    </main>
  );
};

export default Login;