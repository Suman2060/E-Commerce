// 📄 src/pages/Cart.tsx

import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { removeFromCart, changeQuantity, clearCart } from "../store/CartSlice";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";

const Cart = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  // ✅ Read cart items from Redux store
  const items = useSelector((state: RootState) => state.cart.items);

  // ✅ Calculate total price
  // reduce() loops through all items, accumulating price × quantity
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ✅ Total number of items (sum of all quantities)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  // ─── Empty Cart State ───
  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-6xl mb-4">🛒</p>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Your cart is empty
        </h2>
        <p className="text-slate-500 mb-6">
          Looks like you haven't added anything yet.
        </p>
        <Button variant="primary" onClick={() => navigate("/products")}>
          Browse Products
        </Button>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-800 mb-8">
        Your Cart{" "}
        <span className="text-lg font-normal text-slate-500">
          ({totalItems} {totalItems === 1 ? "item" : "items"})
        </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ── LEFT: Cart Items ── */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex items-center gap-4"
            >
              {/* Product Image — clicking it goes to product detail */}
              <img
                src={item.image}
                alt={item.title}
                onClick={() => navigate(`/product/${item.id}`)}
                className="w-20 h-20 object-contain bg-slate-50 rounded-xl p-2 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
              />

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <p
                  onClick={() => navigate(`/product/${item.id}`)}
                  className="text-sm font-semibold text-slate-800 truncate cursor-pointer hover:text-indigo-600 transition-colors"
                >
                  {item.title}
                </p>
                <p className="text-xs text-slate-400 capitalize mt-0.5">
                  {item.category}
                </p>
                <p className="text-indigo-600 font-bold mt-1">
                  ${item.price.toFixed(2)}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() =>
                    dispatch(
                      changeQuantity({ id: item.id, quantity: item.quantity - 1 })
                    )
                  }
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 transition-colors flex items-center justify-center"
                  // If quantity is 1 and user clicks −, CartSlice removes the item
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span className="w-6 text-center font-semibold text-slate-800">
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    dispatch(
                      changeQuantity({ id: item.id, quantity: item.quantity + 1 })
                    )
                  }
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 transition-colors flex items-center justify-center"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Item Subtotal */}
              <p className="text-slate-700 font-semibold w-20 text-right flex-shrink-0">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

              {/* Remove Button */}
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-slate-300 hover:text-red-500 transition-colors ml-2 flex-shrink-0"
                aria-label="Remove item"
              >
                ✕
              </button>
            </div>
          ))}

          {/* Clear entire cart */}
          <button
            onClick={() => dispatch(clearCart())}
            className="self-start text-sm text-red-400 hover:text-red-600 transition-colors mt-2 underline"
          >
            Remove all items
          </button>
        </div>

        {/* ── RIGHT: Order Summary ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 h-fit sticky top-24">
          {/* sticky top-24 keeps summary visible while scrolling the list */}

          <h2 className="text-xl font-bold text-slate-800 mb-6">
            Order Summary
          </h2>

          <div className="flex flex-col gap-3 text-slate-600 text-sm">

            {/* Each item subtotal */}
            {items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span className="truncate mr-4 max-w-[160px]">
                  {item.title} × {item.quantity}
                </span>
                <span className="font-medium flex-shrink-0">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}

            <hr className="border-slate-200 my-2" />

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>

            <hr className="border-slate-200 my-2" />

            <div className="flex justify-between text-lg font-bold text-slate-800">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <Button
            variant="primary"
            onClick={() => navigate("/checkout")}
            className="w-full mt-6"
          >
            Proceed to Checkout →
          </Button>

          <button
            onClick={() => navigate("/products")}
            className="w-full mt-3 text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            ← Continue Shopping
          </button>
        </div>

      </div>
    </main>
  );
};

export default Cart;