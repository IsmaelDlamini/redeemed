import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const OrderSummary = () => {
  // Retrieve order info from localStorage
  const order = JSON.parse(localStorage.getItem("orderInfo") || "null");
  const cartItems = order?.cartItems || [];
  const shipping = order?.shipping || {};
  const contact = order?.contact || {};
  const payment = order?.payment || {};
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal > 200 ? 0 : 50;
  const total = subtotal + shippingFee;

       const api_url =
    import.meta.env.VITE_ENVIRONMENT != "PRODUCTION"
      ? import.meta.env.VITE_API_URL_LOCAL
      : import.meta.env.VITE_API_URL;

  return (
    <>
      <Header />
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
              {cartItems.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-3">
                  <img src={item.images[0]} alt={item.name} className="object-cover border border-gray-300 rounded w-12 h-12" />
                  <div className="flex-1 min-w-0">
                    <div className="text-base font-medium text-black truncate font-Raleway">{item.name}</div>
                    <div className="text-xs text-gray-600 mt-1 flex flex-wrap gap-2">
                      <span className="inline-block bg-gray-100 rounded px-2 py-0.5">Size: {item.size}</span>
                      <span className="inline-block bg-gray-100 rounded px-2 py-0.5">Color: {item.color}</span>
                    </div>
                  </div>
                  <div className="text-base font-normal text-black text-right min-w-[60px]">R{(item.price * item.quantity).toFixed(2)}</div>
                </li>
              ))}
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
            {payment.method === "capitec" && (
              <div className="p-3 bg-gray-50 border border-gray-200 rounded text-sm text-neutral-700">
                <strong>Capitec Direct Payment Instructions:</strong>
                <ol className="list-decimal ml-5 mt-2 space-y-1">
                  <li>Press the button below to open the Capitec app and make your payment.</li>
                  <li>Confirm the payment amount and recipient.</li>
                  <li>After completing the payment, send the proof of payment to andilenhleko@gmail.com</li>
                  <li>Use the reference number provided in your order confirmation.</li>
                  <li>Once payment is received, your order will be processed.</li>
                </ol>
                <div className="flex flex-col items-start gap-2 mt-4">
                  <a
                    href="https://pay.capitecbank.co.za/payme/A8QV4C"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-4 py-2 text-xs font-medium text-white bg-[#6A1B9A] rounded hover:bg-[#4A148C] transition mx-auto"
                  >
                    Open Capitec App to Pay
                  </a>
                  <span className="block mt-1 text-xs text-gray-500">If the app does not open, please ensure you have the Capitec app installed.</span>
                </div>
                <span className="block mt-2 text-xs text-gray-500">If you need help, contact support for step-by-step assistance.</span>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default OrderSummary;
