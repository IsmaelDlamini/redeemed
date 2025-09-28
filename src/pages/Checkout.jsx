import React, { useState } from "react";
import ReactGA from 'react-ga4';
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import products from "../data/products";
import product_bucket_hat from "../assets/product_bucket_hat.png";
import product_shirts from "../assets/product_shirts.png";
import getApiUrl from "../lib/api";
import Toast from "../components/Toast";

const Checkout = () => {
  const navigate = useNavigate();
  const [showInstructions, setShowInstructions] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("capitec");
  // Load cart from localStorage (same as Cart page)
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  });

  // Keep localStorage in sync when cartItems changes (optional, for future cart updates)
  React.useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const api_url = getApiUrl();

  // Free shipping for orders of R500 and above
  const shippingCost = subtotal >= 500 ? 0 : 100;
  const total = subtotal + shippingCost;

  const [toasts, setToasts] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const addToast = (message, type = "success", duration = 3000, position = "bottom") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type, duration, position }]);
    return id;
  };
  const removeToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  return (
    <>
      <Header />
      <div className="flex flex-col items-center w-full min-h-screen pt-8 pb-20 bg-white font-outfit">
        {/* Top toasts (under header) */}
        <div className="fixed right-4 top-20 z-50 flex flex-col gap-3 items-end">
          {toasts.filter((t) => t.position === "top").map((t) => (
            <Toast key={t.id} id={t.id} message={t.message} type={t.type} duration={t.duration} onClose={removeToast} />
          ))}
        </div>
        {/* Bottom toasts container */}
        <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3 items-end">
          {toasts.filter((t) => t.position !== "top").map((t) => (
            <Toast key={t.id} id={t.id} message={t.message} type={t.type} duration={t.duration} onClose={removeToast} />
          ))}
        </div>
        {/* Responsive layout: Order Summary always first on mobile, side-by-side on desktop */}
        <div className="w-full max-w-4xl flex flex-col md:flex-row gap-8 md:gap-10 p-0 md:p-6 bg-white border border-gray-100 rounded-none">
          {/* Order Summary - always first in DOM for mobile, sticky on desktop */}
          <div className="w-full md:w-[370px] flex-shrink-0 mb-8 md:mb-0 ">
            <div className="rounded-lg bg-white border border-gray-200 md:sticky md:top-48">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-2 justify-between">
                <span className="text-lg font-semibold text-black">
                  Order Summary
                </span>{" "}
                <span className="text-sm text-neutral-700 cursor-pointer underline">
                  Back to shop
                </span>
              </div>
              <ul className="divide-y divide-gray-200 px-6 py-2">
                {cartItems.map((item) => (
                  <li key={item.id} className="flex items-center gap-4 py-3">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="object-cover border border-gray-300 rounded w-12 h-12"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-base font-medium text-black truncate font-Raleway">
                        {item.name}
                      </div>
                      <div className="text-xs text-gray-600 mt-1 flex flex-wrap gap-2">
                        <span className="inline-block bg-gray-100 rounded px-2 py-0.5">
                          Size: {item.size}
                        </span>
                        <span className="inline-block bg-gray-100 rounded px-2 py-0.5">
                          Color: {item.color}
                        </span>
                      </div>
                    </div>
                    <div className="text-base font-normal text-black text-right min-w-[60px]">
                      R{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="px-6 py-4 border-t border-gray-200">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-black">Subtotal</span>
                  <span className="text-black">R{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-black">Shipping</span>
                  <span className="text-black">
                    {shippingCost === 0 ? "Free" : `R${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-3 mt-3 border-t border-gray-200">
                  <span className="text-base font-semibold text-black font-Outfit">
                    Total
                  </span>
                  <span className="text-base font-semibold text-black font-Outfit">
                    R{total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* Checkout Form */}
          <div className="flex-1">
            <form className="p-2 space-y-10 md:p-0">
              {/* Contact Section */}
              <section>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-semibold text-neutral-900">
                    Contact
                  </h2>
                </div>
                <div className="mb-2">
                  <label className="block mb-1 text-sm font-normal text-gray-700">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none"
                    required
                    autoComplete="shipping email"
                  />
                </div>
                <div className="flex items-center gap-4 mb-2">
                  <input
                    type="checkbox"
                    id="marketing_opt_in"
                    className="accent-neutral-700"
                  />
                  <label
                    htmlFor="marketing_opt_in"
                    className="text-sm font-normal text-gray-700"
                  >
                    Email me with news and offers
                  </label>
                </div>
              </section>

              {/* Delivery Method Section */}
              {/* <section>
              <h2 className='mb-2 text-xl font-semibold text-neutral-900'>Delivery</h2>
              <fieldset className='space-y-2'>
                <legend className='sr-only'>Choose a delivery method</legend>
                <div className='flex items-center gap-3'>
                  <input type='radio' id='delivery_shipping' name='delivery_method' className='accent-neutral-700' defaultChecked />
                  <label htmlFor='delivery_shipping' className='text-sm font-normal text-gray-700'>Ship (Free for orders over R1000, nationwide)</label>
                </div>
                <div className='flex items-center gap-3'>
                  <input type='radio' id='delivery_pickup' name='delivery_method' className='accent-neutral-700' />
                  <label htmlFor='delivery_pickup' className='text-sm font-normal text-gray-700'>Pickup in store - ONLY @ Co.Space, Pretoria East</label>
                </div>
              </fieldset>
            </section> */}

              {/* Shipping Address Section */}
              <section>
                <h2 className="mb-2 text-xl font-semibold text-neutral-900">
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="block mb-1 text-sm font-normal text-gray-700">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="shipping_given_name"
                      className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none"
                      required
                      autoComplete="shipping given-name"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-sm font-normal text-gray-700">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="shipping_family_name"
                      className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none"
                      required
                      autoComplete="shipping family-name"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block mb-1 text-sm font-normal text-gray-700">
                    Company (optional)
                  </label>
                  <input
                    type="text"
                    name="shipping_organization"
                    className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none"
                    autoComplete="shipping organization"
                  />
                </div>
                <div className="mt-4">
                  <label className="block mb-1 text-sm font-normal text-gray-700">
                    Street Address
                  </label>
                  <input
                    type="text"
                    name="shipping_address_line1"
                    className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none"
                    required
                    autoComplete="shipping address-line1"
                  />
                  <span className="text-xs font-normal text-gray-400">
                    Add a house number if you have one
                  </span>
                </div>
                <div className="mt-4">
                  <label className="block mb-1 text-sm font-normal text-gray-700">
                    Apartment, suite, etc. (optional)
                  </label>
                  <input
                    type="text"
                    name="shipping_address_line2"
                    className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none"
                    autoComplete="shipping address-line2"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 mt-4 md:grid-cols-3">
                  <div>
                    <label className="block mb-1 text-sm font-normal text-gray-700">
                      City
                    </label>
                    <input
                      type="text"
                      name="shipping_city"
                      className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none"
                      required
                      autoComplete="shipping address-level2"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-sm font-normal text-gray-700">
                      Province
                    </label>
                    <select
                      name="shipping_province"
                      className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md"
                      required
                      autoComplete="shipping address-level1"
                    >
                      <option value="">Select</option>
                      <option value="EC">Eastern Cape</option>
                      <option value="FS">Free State</option>
                      <option value="GP">Gauteng</option>
                      <option value="NL">KwaZulu-Natal</option>
                      <option value="LP">Limpopo</option>
                      <option value="MP">Mpumalanga</option>
                      <option value="NW">North West</option>
                      <option value="NC">Northern Cape</option>
                      <option value="WC">Western Cape</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-1 text-sm font-normal text-gray-700">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      name="shipping_postal_code"
                      className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none"
                      required
                      autoComplete="shipping postal-code"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block mb-1 text-sm font-normal text-gray-700">
                    Country/Region
                  </label>
                  <select
                    name="shipping_country"
                    className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md"
                    required
                    autoComplete="shipping country"
                  >
                    <option value="ZA">South Africa</option>
                    {/* Add more countries as needed */}
                  </select>
                </div>
                <div className="mt-4">
                  <label className="block mb-1 text-sm font-normal text-gray-700">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="shipping_phone"
                    className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none"
                    required
                    autoComplete="shipping tel"
                  />
                </div>
                <div className="flex items-center gap-4 mt-4">
                  <input
                    type="checkbox"
                    id="save_shipping_information"
                    className="accent-neutral-700"
                  />
                  <label
                    htmlFor="save_shipping_information"
                    className="text-sm font-normal text-gray-700"
                  >
                    Save this information for next time
                  </label>
                </div>
              </section>

              {/* Shipping Method Section */}
              <section>
                <h3 className="mb-2 text-lg font-medium text-neutral-900">
                  Shipping method
                </h3>
                <fieldset className="space-y-2">
                  <legend className="sr-only">Choose a shipping method</legend>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      id="shipping_free"
                      name="shipping_method"
                      className="accent-neutral-700"
                      defaultChecked
                    />
                    <label
                      htmlFor="shipping_free"
                      className="text-sm font-normal text-gray-700"
                    >
                      Free Shipping - Courier Door to Door 5-10 business days
                    </label>
                    <span className="ml-auto text-sm font-medium text-neutral-700">
                      Free
                    </span>
                  </div>
                </fieldset>
              </section>

              {/* Billing Address Section */}
              <section>
                <h3 className="mb-2 text-lg font-medium text-neutral-900">
                  Billing address
                </h3>
                <fieldset className="space-y-2">
                  <legend className="sr-only">
                    Choose a billing address option
                  </legend>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      id="billing_same"
                      name="billing_address"
                      className="accent-neutral-700"
                      defaultChecked
                    />
                    <label
                      htmlFor="billing_same"
                      className="text-sm font-normal text-gray-700"
                    >
                      Same as shipping address
                    </label>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      id="billing_different"
                      name="billing_address"
                      className="accent-neutral-700"
                    />
                    <label
                      htmlFor="billing_different"
                      className="text-sm font-normal text-gray-700"
                    >
                      Use a different billing address
                    </label>
                  </div>
                </fieldset>
              </section>

              {/* Payment Section */}
              <section>
                <h2 className="mb-2 text-xl font-semibold text-neutral-900">
                  Payment
                </h2>

                <fieldset className="space-y-2">
                  <legend className="sr-only">Choose a payment method</legend>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      id="capitec"
                      name="payment_method"
                      className="accent-neutral-700"
                      checked={selectedPayment === "capitec"}
                      onChange={() => {
                        setSelectedPayment("capitec");
                        setShowInstructions(false);
                      }}
                    />
                    <label
                      htmlFor="capitec"
                      className="flex items-center gap-2 text-sm font-normal text-gray-700 cursor-pointer"
                    >
                      Direct Capitec Payment
                      <img
                        src="https://images.seeklogo.com/logo-png/33/1/capitecbank-logo-png_seeklogo-335186.png"
                        alt="capitec"
                        width="52"
                        height="20"
                        style={{ background: "white", borderRadius: "4px" }}
                      />
                    </label>
                    {selectedPayment === "capitec" && (
                      <button
                        type="button"
                        className="ml-2 text-xs text-neutral-700 underline cursor-pointer"
                        onClick={() => setShowInstructions((v) => !v)}
                      >
                        {showInstructions
                          ? "Hide Payment Instructions"
                          : "View Payment Instructions"}
                      </button>
                    )}
                  </div>
                  {selectedPayment === "capitec" && showInstructions && (
                    <div className="mt-3 p-3 bg-gray-50 border border-gray-200 rounded text-sm text-neutral-700">
                      <strong>Capitec Payment Instructions:</strong>
                      <ol className="list-decimal ml-5 mt-2 space-y-1">
                        <li>After placing your order, Capitec payment instructions will be provided on the order summary page.</li>
                        <li>These instructions will also be sent to your email address.</li>
                        <li>Please follow the instructions to complete your payment.</li>
                      </ol>
                      <span className="block mt-2 text-xs text-gray-500">If you need help, contact support for step-by-step assistance.</span>
                    </div>
                  )}
                </fieldset>
                {/* Special Notes Section (moved below payment) */}
                <section className="mt-6">
                  <label
                    className="block mb-1 text-sm font-normal text-gray-700"
                    htmlFor="special_notes"
                  >
                    Special Notes or Requests (optional)
                  </label>
                  <textarea
                    id="special_notes"
                    name="special_notes"
                    className="w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none min-h-[100px]"
                    placeholder="Add any special instructions for your order."
                  />
                </section>
                  <div className="mt-4">
                  <button
                    type="button"
                    className={`w-full py-3 font-normal text-white transition rounded-md ${submitting ? 'bg-neutral-400 cursor-not-allowed' : 'bg-neutral-700 hover:bg-neutral-800'}`}
                    onClick={async (e) => {
                      e.preventDefault();
                      if (submitting) return;
                      setSubmitting(true);
                      // show loading toast on top
                      const loadingId = addToast("Placing order...", "info", 0, "top");
                      // Gather all form data using correct name attributes
                      const form = e.target.form;
                      const contact = {
                        email: form["email"].value,
                      };
                      const shipping = {
                        firstName: form["shipping_given_name"].value,
                        lastName: form["shipping_family_name"].value,
                        company: form["shipping_organization"].value,
                        streetAddress: form["shipping_address_line1"].value,
                        apartment: form["shipping_address_line2"].value,
                        city: form["shipping_city"].value,
                        province: form["shipping_province"].value,
                        postalCode: form["shipping_postal_code"].value,
                        country: form["shipping_country"].value,
                        phone: form["shipping_phone"].value,
                      };
                      const payment = {
                        method: selectedPayment,
                      };
                      // Include selected options (size, color) and a small snapshot (name, image)
                      const items = cartItems.map(i => ({
                        productId: i.id || i._id || i.productId,
                        quantity: i.quantity,
                        size: i.size || null,
                        color: i.color || null,
                        name: i.name || null,
                        image: (i.images && i.images[0]) || i.image || null,
                      }));
                      const orderDraft = { items, contact, shipping, payment };

                      const specialInstructions = form["special_notes"].value;
                      // create or reuse an idempotency key for this checkout attempt
                      const idKeyStorage = localStorage.getItem('checkoutId');
                      const idempotencyKey = idKeyStorage || `${Date.now()}-${Math.random().toString(36).slice(2,9)}`;
                      try { localStorage.setItem('checkoutId', idempotencyKey); } catch(e) {}

                      // store a temporary client-side draft (server will return canonical order on success)
                      try { localStorage.setItem("orderInfo", JSON.stringify(orderDraft)); } catch(e) {}

                      // DEBUG: log the payload so you can verify in browser console before the network request
                      try {
                        // eslint-disable-next-line no-console
                        console.log("Placing order payload:", {
                          items,
                          contact,
                          shipping,
                          payment,
                          specialInstructions,
                          idempotencyKey,
                        });
                      } catch (e) {}

                      // 1. Send order data to database
                      try {
                        const dbResponse = await fetch(`${api_url}/api/orders`, {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                            "Idempotency-Key": idempotencyKey
                          },
                          body: JSON.stringify({
                            items,
                            contact,
                            shipping,
                            payment,
                            specialInstructions,
                            idempotencyKey
                          }),
                        });
                        const dbResult = await dbResponse.json();

                        if (!dbResult.success) {
                          // remove loading toast
                          removeToast(loadingId);
                          addToast(dbResult.message || "Order could not be saved. Please try again.", "error", 3000, "top");
                          setSubmitting(false);
                          return;
                        }

                        // Ensure server returned canonical order before proceeding
                        if (!dbResult.order) {
                          removeToast(loadingId);
                          addToast("Order saved but server did not return canonical order. Please contact support.", "error", 5000, "top");
                          setSubmitting(false);
                          return;
                        }

                        // Clear cart after successful order save so UI and storage stay in sync
                        try { localStorage.removeItem("cart"); } catch (e) {}
                        setCartItems([]);
                        // notify other parts of the app (Header listens for this)
                        window.dispatchEvent(new Event("cartUpdated"));

                        // Save server canonical order response (replace local draft) and persist orderId
                        try {
                          if (dbResult.order) {
                            localStorage.setItem('orderInfo', JSON.stringify(dbResult.order));
                            const oid = dbResult.order._id || dbResult.order.id || dbResult.order.orderId;
                            if (oid) {
                              try { localStorage.setItem('orderId', oid); } catch(e) {}
                            }
                            // Clear the checkout id so subsequent checkouts generate a fresh id
                            try { localStorage.removeItem('checkoutId'); } catch(e) {}
                          }
                        } catch(e) {
                          // ignore storage errors
                        }

                        // GA: purchase
                        try {
                          const purchasedOrder = dbResult.order;
                          if (purchasedOrder) {
                            ReactGA.send({
                              hitType: 'event',
                              event: 'purchase',
                              transaction_id: purchasedOrder._id || purchasedOrder.id,
                              value: purchasedOrder.total || total,
                              items: (purchasedOrder.cartItems || []).map(it => ({ id: it.productId || it._id || it.id, name: it.name, price: it.unitPrice || it.price, quantity: it.quantity }))
                            });
                          }
                        } catch(e) {}

                        // remove loading and navigate to summary passing toast + orderId via state
                        removeToast(loadingId);
                        window.scrollTo(0, 0);
                        setSubmitting(false);
                        const navState = { toast: { message: "Order placed successfully", type: "success", duration: 4000, position: "top" } };
                        if (dbResult.order) {
                          navState.orderId = dbResult.order._id || dbResult.order.id || dbResult.order.orderId;
                        }
                        navigate("/order-summary", { state: navState });
                      } catch (err) {
                        // database/save error
                        removeToast(loadingId);
                        addToast("Something went wrong when saving your order. Please try again.", "error", 4000, "top");
                        setSubmitting(false);
                      }
                    }}
                  >
                    {submitting ? 'Placing order...' : 'Place order'}
                  </button>
                </div>
              </section>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Checkout;
