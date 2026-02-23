

import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { addToCart } from "../store/CartSlice";
import { useProduct } from "../hooks/useProduct";
import Button from "../components/ui/Button";
import ProductSkeleton from "../components/ProductSkeleton";
import RatingBreakdown from "../components/RatingBreakdown";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // Check if user is authenticated
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  // Use Custom Hook for product data
  const { product, loading, error } = useProduct(id);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product) return;

    // Check if user is logged in
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-slate-500 text-lg">Loading...</p>
        <ProductSkeleton />

      </div>
    );
  }


  if (error) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-red-500 text-lg mb-4">{error}</p>
        <Button variant="outline" onClick={() => navigate(-1)}>Go Back</Button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-slate-500 text-lg mb-4">Product not found.</p>
        <Button variant="outline" onClick={() => navigate(-1)}>Go Back</Button>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-10">

      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors mb-8"
      >
        ← Back
      </button>

      <div className="bg-white rounded-2xl shadow-lg p-8 grid grid-cols-1 md:grid-cols-2 gap-10">

        <div className="flex items-center justify-center bg-slate-50 rounded-2xl p-8">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-80 object-contain"
          />
        </div>

        <div className="flex flex-col gap-4">

          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
            {product.category}
          </span>

          <h1 className="text-2xl font-bold text-slate-800">
            {product.title}
          </h1>

          <p className="text-3xl font-extrabold text-indigo-600">
            ${product.price.toFixed(2)}
          </p>

          <hr className="border-slate-200" />

          <p className="text-slate-600 leading-relaxed">
            {product.description}
          </p>

          <Button
            variant={added ? "secondary" : "primary"}
            onClick={handleAddToCart}
          >
            {added ? "Added to Cart ✓" : "Add to Cart"}
          </Button>

        </div>
      </div>

      {/* Rating Breakdown Section */}
      <section className="mt-16 max-w-2xl">
        <h2 className="text-2xl font-black text-slate-800 mb-8">Customer Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <RatingBreakdown rate={product.rating.rate} count={product.rating.count} />

          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-slate-800">Review this product</h3>
            <p className="text-slate-500 text-sm">
              Share your thoughts with other customers. We would love to hear your feedback on this {product.category} item.
            </p>
            <Button variant="outline" className="w-fit">Submit Feedback</Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductDetail;