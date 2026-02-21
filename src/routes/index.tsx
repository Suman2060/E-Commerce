import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';

const Home = lazy(() => import('../pages/Home'));
const Products = lazy(() => import('../pages/Products'));
const ProductDetail = lazy(() => import('../pages/ProductDetail'));
const Cart = lazy(() => import('../pages/Cart'));
const Login = lazy(() => import('../pages/Login'));

const Loader = () => <div className="p-10 text-center font-bold">Loading...</div>;

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Suspense fallback={<Loader />}><Home /></Suspense>,
  },
  {
    path: '/products',
    element: <Suspense fallback={<Loader />}><Products /></Suspense>,
  },
  {
    path: '/product/:id',
    element: <Suspense fallback={<Loader />}><ProductDetail /></Suspense>,
  },
  {
    path: '/cart',
    element: <Suspense fallback={<Loader />}><Cart /></Suspense>,
  },
  {
    path: '/login',
    element: <Suspense fallback={<Loader />}><Login /></Suspense>,
  },
]);