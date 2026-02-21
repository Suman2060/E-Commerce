// 📄 src/pages/ProductDetail.tsx

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { addToCart } from "../store/CartSlice";
import api from "../services/api";
import type { Product } from "../type/product";
import Button from "../components/ui/Button";
import ProductSkeleton from "../components/ProductSkeleton";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // Check if user is authenticated
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get<Product>(`/products/${id}`);
        setProduct(response.data);
      } catch (_err) {
        setError("Could not load product, please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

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
    </main>
  );
};

export default ProductDetail;