import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';

const Home = lazy(() => import('../pages/Home'));
const Products = lazy(() => import('../pages/Products'));
const ProductDetail = lazy(() => import('../pages/ProductDetail'));
const Cart = lazy(() => import('../pages/Cart'));
const Login = lazy(() => import('../pages/Login'));
const SignUp = lazy(() => import('../pages/SignUp'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Suspense fallback={<div className="p-10 text-center font-bold">Loading...</div>}><Home /></Suspense>,
  },
  {
    path: '/products',
    element: <Suspense fallback={<div className="p-10 text-center font-bold">Loading...</div>}><Products /></Suspense>,
  },
  {
    path: '/product/:id',
    element: <Suspense fallback={<div className="p-10 text-center font-bold">Loading...</div>}><ProductDetail /></Suspense>,
  },
  {
    path: '/cart',
    element: <Suspense fallback={<div className="p-10 text-center font-bold">Loading...</div>}><Cart /></Suspense>,
  },
  {
    path: '/login',
    element: <Suspense fallback={<div className="p-10 text-center font-bold">Loading...</div>}><Login /></Suspense>,
  },
  {
    path: '/signup',
    element: <Suspense fallback={<div className="p-10 text-center font-bold">Loading...</div>}><SignUp /></Suspense>,
  },
]);