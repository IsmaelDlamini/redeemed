import React, { useState, useEffect } from "react";
import ReactGA from 'react-ga4';
import Header from "../components/Header";
import { MdClose } from "react-icons/md";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import products from "../data/products";
import product_bucket_hat from "../assets/product_bucket_hat.png";
import product_shirts from "../assets/product_shirts.png";

const Cart = () => {
  // Load cart from localStorage
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  });

  // Keep localStorage in sync when cartItems changes
  React.useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // GA: view_cart
  useEffect(() => {
    try {
      ReactGA.send({ hitType: 'event', event: 'view_cart', items: cartItems.map(ci => ({ id: ci.productId || ci.id, name: ci.name, price: ci.price, quantity: ci.quantity })) });
    } catch (e) {}
  }, []);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(
      cartItems.map((item) =>
        // support both cartItemId and legacy id keys
        (item.cartItemId === id || item.id === id || item.productId === id)
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Remove item by id, size, and color (so only the exact variant is removed)
  const removeItem = (id, size, color) => {
    // GA: remove_from_cart - attempt to capture removed item
    try {
      const removed = cartItems.find(item => (item.cartItemId === id || item.id === id || item.productId === id));
      if (removed) ReactGA.send({ hitType: 'event', event: 'remove_from_cart', items: [{ id: removed.productId || removed.id, name: removed.name, price: removed.price, quantity: removed.quantity }] });
    } catch (e) {}

    setCartItems(cartItems.filter((item) => {
      // if cartItemId passed through, compare that first
      if (item.cartItemId && item.cartItemId === id) return false;
      const itemPid = item.productId || item._id || item.id;
      return !(String(itemPid) === String(id) && String(item.size) === String(size) && String(item.color) === String(color));
    }));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal >= 500 ? 0 : 100;
  const total = subtotal + shipping;

  return (
    <>
      <div className="w-full min-h-screen bg-white">
        <Header />

        <div className="max-w-[1100px] mx-auto px-4 py-20">
          <h1 className="mx-auto mb-5 text-4xl font-extralight font-outfit text-neutral-800 w-fit">
            SHOPPING CART
          </h1>

          <p className="mx-auto mb-20 font-light text-neutral-500 w-fit font-Raleway">
            Delivery is R100. Orders over R500 qualify for free delivery.
          </p>

          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center py-12 text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
                alt="Empty Cart"
                className="w-32 h-32 mb-4 opacity-70"
              />
              <h2 className="mb-4 text-2xl font-medium text-gray-600">
                Your cart is empty
              </h2>
              <Link
                to="/products"
                className="inline-block px-6 py-3 text-white transition duration-300 bg-orange-500 rounded-md hover:bg-orange-600"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="divide-y divide-gray-100">
                  {cartItems.map((item, idx) => (
                    <div
                      key={item.cartItemId || item._id || item.id || idx}
                      className="flex flex-col items-center gap-4 py-3 sm:flex-row"
                    >
                      <Link to={`/product/${item.slug || item.id}`} state={{productId: item._id}} className="shrink-0">
                        <img
                          src={item.images && item.images[0] ? item.images[0] : item.image}
                          alt={item.name}
                          className="object-cover rounded h-28 w-28 bg-gray-50"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/product/${item.slug || item.id}`}
                          className="block text-xl font-normal truncate font-Raleway text-neutral-900 hover:text-neutral-500"
                        >
                          {item.name}
                        </Link>
                        <div className="text-sm text-gray-500 mt-0.5">
                          Size: {item.size} | Color: {item.color}
                        </div>
                      </div>
                      <div className="flex items-center gap-0 mt-2 sm:mt-0">
                        <button
                          onClick={() => {
                            setCartItems(prev => prev.map((ci, i) =>
                              i === idx ? { ...ci, quantity: Math.max(1, ci.quantity - 1) } : ci
                            ));
                          }}
                          className="w-8 h-8 text-base text-gray-600 border border-gray-200 rounded hover:bg-gray-100"
                        >
                          -
                        </button>
                        <span className="w-8 text-base text-center select-none">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => {
                            setCartItems(prev => prev.map((ci, i) =>
                              i === idx ? { ...ci, quantity: ci.quantity + 1 } : ci
                            ));
                          }}
                          className="w-8 h-8 text-base text-gray-600 border border-gray-200 rounded hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                      <div className="w-20 text-base font-light text-right font-Outfit text-neutral-800">
                        R{(item.price * item.quantity).toFixed(2)}
                      </div>
                      <button
                        onClick={() => removeItem(item.cartItemId || item.id || item.productId, item.size, item.color)}
                        className="ml-2 text-gray-400 hover:text-neutral-400"
                        title="Remove"
                      >
                        <MdClose size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cart Summary */}
              <div className="lg:col-span-1">
                <div className="sticky p-6 rounded-lg bg-gray-50 top-4">
                  <h2 className="mb-4 text-xl font-semibold">Order Summary</h2>
                  <div className="mb-4">
                    <label
                      htmlFor="promo"
                      className="block mb-1 text-sm font-medium text-gray-700"
                    >
                      Promo Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="promo"
                        type="text"
                        placeholder="Enter code"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md w-[80%] focus:outline-none focus:ring-2 focus:ring-orange-200"
                        disabled
                      />
                      <button
                        className="px-4 py-2 text-white transition rounded cursor-pointer bg-neutral-700 hover:bg-neutral-500"
                        disabled
                      >
                        Apply
                      </button>
                    </div>
                    <span className="text-xs text-gray-400">
                      (Promo code feature coming soon)
                    </span>
                  </div>
                  <div className="space-y-3 text-gray-600">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>R{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span>
                        {shipping === 0 ? "Free" : `R${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="pt-3 mt-3 border-t">
                      <div className="flex justify-between text-lg font-semibold">
                        <span>Total</span>
                        <span>R{total.toFixed(2)}</span>
                      </div>
                    </div>
                    {shipping > 0 && (
                      <p className="mt-2 text-sm text-nuetral-700">
                        Add R{(500 - subtotal).toFixed(2)} more to get free
                        shipping
                      </p>
                    )}
                  </div>
                 <Link to="/checkout">
                   <button onClick={() => {
                     try {
                       ReactGA.send({ hitType: 'event', event: 'begin_checkout', items: cartItems.map(ci => ({ id: ci.productId || ci.id, name: ci.name, price: ci.price, quantity: ci.quantity })) });
                     } catch(e) {}
                   }} className="w-full py-3 mt-6 text-white transition duration-300 rounded-md cursor-pointer bg-neutral-700 hover:bg-neutral-500">
                    Proceed to Checkout
                  </button>
                 </Link> 
                  <div className="flex items-center justify-center gap-2 mt-4 text-sm text-green-700">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Secure checkout — SSL encrypted
                  </div>
                  <div className="flex items-center gap-2 mx-auto mt-2 text-xs text-gray-500 w-fit">
                    <svg
                      className="w-4 h-4 text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    Estimated delivery: 2–5 business days
                  </div>

                  <Link
                    to="/products"
                    className="block mt-4 text-center text-neutral-600 hover:underline"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Cart;
