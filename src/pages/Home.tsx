// 📄 src/pages/Home.tsx

import { useEffect } from 'react';  // 👈 useEffect was missing
import { useDispatch, useSelector } from 'react-redux'; // 👈 useSelector was missing
import { Link } from 'react-router-dom';
import type { AppDispatch, RootState } from '../store'; // 👈 RootState was missing
import { fetchProduct } from '../store/ProductSlice';   // 👈 fetchProduct was missing
import { ProductCard } from '../components/ProductCard'; // 👈 wrong path + missing
import ProductSkeleton from '../components/ProductSkeleton'; // 👈 was missing

const Home = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { items, loading, error } = useSelector((state: RootState) => state.products);

    useEffect(() => {
        dispatch(fetchProduct());
    }, [dispatch]);

    if (error) return (
        <div className='text-center text-red-500 underline text-2xl p-10'>
            {error}
        </div>
    );

    return (
        <div className='space-y-8'>
            {/* Hero Section */}
            <section className='bg-indigo-600 rounded-2xl p-12 text-white text-center'>
                <h1 className='text-4xl font-extrabold mb-2'>New Season Arrival</h1>
                <p className='opacity-90 mb-6'>Check out all new products from FakeStore</p>
                <Link
                    to="/products"
                    className='bg-white text-indigo-600 font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 transition'
                >
                    Shop Now
                </Link>
            </section>

            {/* Product Grid */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {loading
                    ? Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)
                    : items.slice(0, 8).map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                }
            </div>
        </div>
    );
};

export default Home;