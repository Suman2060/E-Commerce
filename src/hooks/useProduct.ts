// 📄 src/hooks/useProduct.ts

import { useState, useEffect } from "react";
import api from "../services/api";
import type { Product } from "../type/product";

/**
 * Custom hook to fetch a single product's details.
 * It manages loading, error, and the product data state,
 * keeping the component logic clean.
 */
export const useProduct = (id: string | undefined) => {
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;

        const fetchProduct = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await api.get<Product>(`/products/${id}`);
                setProduct(response.data);
            } catch (err) {
                setError("Failed to load product details. Please try again later.");
                console.error("useProduct Error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    return { product, loading, error };
};
