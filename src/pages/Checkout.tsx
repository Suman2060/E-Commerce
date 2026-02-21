import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../store";
import Button from "../components/ui/Button";

const Checkout = () => {
    const navigate = useNavigate();
    const items = useSelector((state: RootState) => state.cart.items);
    const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">
                    Your cart is empty
                </h2>
                <Button variant="primary" onClick={() => navigate("/products")}>
                    Browse Products
                </Button>
            </div>
        );
    }

    return (
        <main className="container mx-auto px-4 py-10 max-w-2xl">
            <h1 className="text-3xl font-bold text-slate-800 mb-8">Checkout</h1>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                <div className="space-y-4">
                    {items.map((item) => (
                        <div key={item.id} className="flex justify-between items-center">
                            <div>
                                <p className="font-semibold">{item.title}</p>
                                <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                            </div>
                            <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                    ))}
                    <hr />
                    <div className="flex justify-between items-center text-xl font-bold pt-4">
                        <span>Total</span>
                        <span className="text-indigo-600">${total.toFixed(2)}</span>
                    </div>
                </div>
                <Button
                    variant="primary"
                    className="w-full mt-8 py-3"
                    onClick={() => alert("Checkout processed successfully! (Demo)")}
                >
                    Place Order
                </Button>
            </div>
        </main>
    );
};

export default Checkout;
