// 📄 src/components/ProductCard.tsx

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import type { RootState, AppDispatch } from '../store';
import type { Product } from '../type/product';
import Button from './ui/Button';
import { addToCart } from '../store/CartSlice';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  // Get authentication status from Redux store
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  // Local state just for the "Added!" button feedback
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    // If user is not logged in, redirect them to login page
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    dispatch(addToCart(product)); // ✅ sends product to Redux store
    setAdded(true);
    setTimeout(() => setAdded(false), 1500); // reset after 1.5s
  };

  return (
    <div className="group bg-white border border-slate-200 rounded-2xl p-4 flex flex-col hover:shadow-xl transition-all duration-300">

      {/* Product Image */}
      <div className="h-48 w-full overflow-hidden rounded-xl mb-4 bg-white flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-grow">
        <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">
          {product.category}
        </span>

        <h3 className="font-bold text-slate-800 line-clamp-2 h-10 mb-2 leading-tight">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          <div className="flex text-yellow-400 text-xs">
            {"★".repeat(Math.round(product.rating?.rate || 0))}
            {"☆".repeat(5 - Math.round(product.rating?.rate || 0))}
          </div>
          <span className="text-[11px] font-bold text-slate-500">
            {product.rating?.rate} ({product.rating?.count})
          </span>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between gap-2">
          <p className="text-xl font-black text-slate-900">
            ${product.price.toFixed(2)}
          </p>

          {/* ✅ Fixed: dispatch with product, show feedback */}
          <Button
            variant={added ? "secondary" : "outline"}
            className="text-xs px-3 py-2"
            onClick={handleAddToCart}
          >
            {added ? "Added ✓" : "Add to Cart"}
          </Button>

          <Link to={`/product/${product.id}`}>
            <Button variant="outline" className="text-xs px-3 py-2">
              Details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};