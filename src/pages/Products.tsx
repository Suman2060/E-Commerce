import { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
// Import the reusable component
import { ProductCard } from '../components/ProductCard';
import  ProductSkeleton  from '../components/ProductSkeleton';
import { Input } from '../components/ui/Input';
import  Button  from '../components/ui/Button';

const Products = () => {
  const { items, loading, error } = useSelector((state: RootState) => state.products);

  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Search Logic
  const filteredProducts = useMemo(() => {
    return items.filter((product) =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [items, searchQuery]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentItems = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (error) return <div className="text-center py-20 text-red-500">Error: {error}</div>;

  return (
    <div className="space-y-8">
      {/* Search Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-2xl font-black text-slate-900">All Products</h1>
        <div className="w-full md:w-80">
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* Grid using the REUSABLE ProductCard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          Array.from({ length: 9 }).map((_, i) => <ProductSkeleton key={i} />)
        ) : currentItems.map((product) => (
          // Reusing the component here
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 pb-10">
          {Array.from({ length: totalPages }, (_, i) => (
            <Button
              key={i}
              variant={currentPage === i + 1 ? 'primary' : 'outline'}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;