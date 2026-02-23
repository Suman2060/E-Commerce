// 📄 src/components/Navbar.tsx

import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { useAuth } from '../hooks/useAuth';
import Button from './ui/Button';

export const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();

  const cartCount = useSelector((state: RootState) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">

        {/* ── Logo ── */}
        <Link
          to="/"
          className="text-2xl font-black text-indigo-600 tracking-tighter hover:opacity-80 transition-opacity"
        >
          FAKE<span className="text-slate-900">STORE</span>
        </Link>

        {/* ── Right Side ── */}
        <div className="flex items-center gap-6">

          {/* Shop Link */}
          <Link
            to="/products"
            className="font-medium text-slate-600 hover:text-indigo-600 transition-colors text-sm"
          >
            Shop
          </Link>

          {/* Cart Icon with live count badge */}
          <Link to="/cart" className="relative group" aria-label="Cart">

            {/* Cart SVG icon */}
            <svg
              className="w-6 h-6 text-slate-700 group-hover:text-indigo-600 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>

            {/* Badge */}
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Auth Button */}
          {isAuthenticated ? (
            <Button
              variant="secondary"
              className="text-sm px-4 py-1.5"
              onClick={logout}
            >
              Logout
            </Button>
          ) : (
            <Link to="/login">
              <Button variant="secondary" className="text-sm px-4 py-1.5">
                Login
              </Button>
            </Link>
          )}

        </div>
      </div>
    </nav>
  );
};