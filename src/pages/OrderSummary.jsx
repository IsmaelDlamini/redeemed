import Header from "../components/Header";
import Footer from "../components/Footer";
import Toast from "../components/Toast";
import { useLocation } from "react-router-dom";
import React, { useEffect, useState } from "react";
import getApiUrl from "../lib/api";

const OrderSummary = () => {
  const api_url = getApiUrl();
  const location = useLocation();

  // toasts
  const [toasts, setToasts] = useState([]);
  const addToast = (message, type = "success", duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type, duration, position: "top" }]);
    return id;
  };
  const removeToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  // Parse order draft/canonical from localStorage if present
  const parseLocal = () => {
    try {
      return JSON.parse(localStorage.getItem("orderInfo") || "null");
    } catch (e) {
      return null;
    }
  };

  const [raw, setRaw] = useState(parseLocal);
  const [loadingOrder, setLoadingOrder] = useState(false);

  // If we don't have a server-canonical order in storage, try to fetch it from the server.
  useEffect(() => {
    const isServerOrder = raw && raw.cartItems && Array.isArray(raw.cartItems) && typeof raw.total === "number";
    if (isServerOrder) return;

    // Look for an order id in various places: local draft, URL query, navigation state
  const fromRawId = raw && (raw._id || raw.id || raw.orderId);
  const storedOrderId = (() => { try { return localStorage.getItem('orderId'); } catch(e){ return null; } })();
    const params = new URLSearchParams(location.search);
    const paramId = params.get("orderId");
    const fromState = (location && location.state && location.state.orderId) || null;
  const id = fromRawId || storedOrderId || paramId || fromState;
    if (!id) return;

    let cancelled = false;
    setLoadingOrder(true);
    fetch(`${api_url}/api/orders/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        const order = data?.order || (data && data._id ? data : null);
        if (order) {
          setRaw(order);
          try {
            localStorage.setItem("orderInfo", JSON.stringify(order));
          } catch (e) {
            // ignore storage errors
          }
        } else {
          addToast("Could not load order details from server.", "error", 4000);
        }
      })
      .catch((err) => {
        if (cancelled) return;
        addToast("Failed to fetch order details from server.", "error", 4000);
      })
      .finally(() => {
        if (!cancelled) setLoadingOrder(false);
      });

    return () => {
      cancelled = true;
    };
  }, [api_url, location.search, location.state]);

  // Derive display fields from `raw` (which may be server-canonical or a client draft)
  const isServerOrder = raw && raw.cartItems && Array.isArray(raw.cartItems) && typeof raw.total === 'number';
  const cartItems = isServerOrder ? raw.cartItems : (raw?.items || raw?.cartItems || []);
  const shipping = isServerOrder ? (raw.shipping || {}) : (raw?.shipping || {});
  const contact = isServerOrder ? (raw.contact || {}) : (raw?.contact || {});
  const payment = isServerOrder ? (raw.payment || {}) : (raw?.payment || {});

  const computedSubtotal = cartItems.reduce((s, it) => {
    const unitPrice = (it.unitPrice ?? it.price ?? 0);
    const qty = Number(it.quantity ?? 1) || 0;
    const line = (it.lineTotal ?? unitPrice * qty) || 0;
    return s + line;
  }, 0);

  const subtotal = isServerOrder ? (Number(raw.subtotal ?? computedSubtotal) || computedSubtotal) : computedSubtotal;
  const shippingFee = isServerOrder ? (Number(raw.shippingFee ?? (subtotal >= 500 ? 0 : 100)) || (subtotal >= 500 ? 0 : 100)) : (subtotal >= 500 ? 0 : 100);
  const total = isServerOrder ? (Number(raw.total ?? (subtotal + shippingFee)) || (subtotal + shippingFee)) : (subtotal + shippingFee);
  return (
    <>
      <Header />
      {/* Top toasts */}
      <div className="fixed right-4 top-20 z-50 flex flex-col gap-3 items-end">
        {toasts.map((t) => (
          <Toast key={t.id} id={t.id} message={t.message} type={t.type} duration={t.duration} onClose={removeToast} />
        ))}
      </div>
      <div className="flex flex-col items-center w-full min-h-screen pt-8 pb-20 bg-white font-outfit">
        <div className="w-full max-w-2xl bg-white border border-gray-100 rounded-lg p-6">
          <div className="flex flex-col items-center justify-center mb-6">
            <svg className="w-14 h-14 text-green-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="white" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 13l3 3 5-5" />
            </svg>
            <span className="text-green-600 text-xl font-semibold text-center">Order has been placed successfully!</span>
          </div>
          <h2 className="text-2xl font-semibold mb-6 text-neutral-900">Order Summary</h2>
          {/* Order reference: last 5 chars of id with leading # */}
          {raw && (raw._id || raw.id || raw.orderId) && (
            <div className="text-sm text-gray-600 mb-4">Reference: <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">#{String(raw._id || raw.id || raw.orderId).slice(-8)}</span></div>
          )}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-2">Contact Info</h3>
            <div className="text-sm text-gray-700">Email: {contact.email}</div>
            <div className="text-sm text-gray-700">Phone: {shipping.phone}</div>
          </div>
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-2">Shipping Address</h3>
            <div className="text-sm text-gray-700">{shipping.firstName} {shipping.lastName}</div>
            <div className="text-sm text-gray-700">{shipping.company && `${shipping.company}, `}{shipping.streetAddress}</div>
            <div className="text-sm text-gray-700">{shipping.apartment}</div>
            <div className="text-sm text-gray-700">{shipping.city}, {shipping.province}, {shipping.postalCode}</div>
            <div className="text-sm text-gray-700">{shipping.country}</div>
          </div>
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-2">Items</h3>
            <ul className="divide-y divide-gray-200">
              {cartItems.map((item, idx) => {
                const key = item.id || item._id || item.productId || idx;
                const img = item.image || (item.images && item.images[0]) || '';
                const name = item.name || 'Product';
                const qty = Number(item.quantity ?? 1) || 0;
                const unitPrice = Number(item.unitPrice ?? item.price ?? 0) || 0;
                const lineTotal = Number(item.lineTotal ?? (unitPrice * qty)) || (unitPrice * qty);

                return (
                  <li key={key} className="flex items-center gap-4 py-3">
                    {img ? (
                      <img src={img} alt={name} className="object-cover border border-gray-300 rounded w-12 h-12" />
                    ) : (
                      <div className="w-12 h-12 bg-neutral-100 rounded flex items-center justify-center text-xs text-neutral-400">No image</div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="text-base font-medium text-black truncate font-Raleway">{name}</div>
                      <div className="text-xs text-gray-600 mt-1 flex flex-wrap gap-2">
                        <span className="inline-block bg-gray-100 rounded px-2 py-0.5">Size: {item.size || '-'}</span>
                        <span className="inline-block bg-gray-100 rounded px-2 py-0.5">Color: {item.color || '-'}</span>
                      </div>
                    </div>
                    <div className="text-base font-normal text-black text-right min-w-[60px]">R{lineTotal.toFixed(2)}</div>
                  </li>
                );
              })}
            </ul>
            <div className="flex justify-between items-center mt-4">
              <span className="text-black">Subtotal</span>
              <span className="text-black">R{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center mt-1">
              <span className="text-black">Shipping</span>
              <span className="text-black">{shippingFee === 0 ? "Free" : `R${shippingFee.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between items-center pt-3 mt-3 border-t border-gray-200">
              <span className="text-base font-semibold text-black font-Outfit">Total</span>
              <span className="text-base font-semibold text-black font-Outfit">R{total.toFixed(2)}</span>
            </div>
          </div>
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-2">Payment Instructions</h3>

            <div className="p-4 bg-white border border-gray-100 rounded-lg shadow-sm text-sm text-neutral-700">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-7 h-7 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v2m0 12v2M4 12H2m20 0h-2M5.6 5.6L4.2 4.2M19.8 19.8l-1.4-1.4M19.8 4.2l-1.4 1.4M5.6 18.4l-1.4 1.4" />
                  </svg>
                </div>

                <div className="flex-1">
                  <div className="font-medium text-neutral-900">Bank transfer (non-Capitec users)</div>
                  <div className="mt-2 text-sm text-neutral-700">Please make payment to the following Capitec account:</div>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="font-semibold">Account:</div>
                    <div className="font-mono bg-gray-50 px-2 py-1 rounded">1303036442</div>
                  </div>

                  <div className="mt-3 text-sm text-neutral-700">Use your order reference when making the payment. Reference (short):
                    <span className="font-mono bg-gray-100 px-2 py-0.5 rounded ml-2">#{String(raw?._id || raw?.id || raw?.orderId).slice(-8)}</span>
                  </div>

                  <div className="mt-2 text-xs bg-gray-50 border border-gray-100 p-2 rounded break-words">
                    Full order id: <span className="font-mono">{String(raw?._id || raw?.id || raw?.orderId)}</span>
                  </div>

                  <div className="mt-3 text-sm text-neutral-700">After completing the payment, please send proof of payment to <a href="mailto:andilenhleko644@gmail.com" className="text-blue-600 underline">andilenhleko644@gmail.com</a>. Your order will be processed once payment is confirmed.</div>
                </div>
              </div>

              {payment?.method === 'capitec' && (
                <div className="mt-4 border-t border-gray-100 pt-4">
                  <div className="font-medium text-neutral-900">Capitec Direct Payment</div>
                  <div className="mt-2 text-sm text-neutral-700">If you have the Capitec app, use the button below to open the payment link and follow the prompts.</div>
                  <div className="mt-4">
                    <a
                      href="https://pay.capitecbank.co.za/payme/D1FJIW"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 text-sm font-medium text-white bg-[#6A1B9A] rounded hover:bg-[#4A148C] transition"
                    >
                      Open Capitec App to Pay
                    </a>
                    <div className="mt-2 text-xs text-gray-500">If the app does not open, please ensure you have the Capitec app installed or use the bank transfer details above.</div>
                  </div>
                </div>
              )}

              <div className="mt-4 text-xs text-gray-500">If you need help, contact support for step-by-step assistance.</div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default OrderSummary;
