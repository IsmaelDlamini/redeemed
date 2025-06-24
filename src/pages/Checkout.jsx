import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import products from '../data/products'
import product_bucket_hat from "../assets/product_bucket_hat.png";
import product_shirts from "../assets/product_shirts.png";


const Checkout = () => {
  // Example cart items (replace with real cart state in production)
       const [cartItems, setCartItems] = useState([
         {
           id: 1,
           name: "Redeemed Bucket Hat",
           price: 49.99,
           quantity: 1,
           size: "M",
           color: "Black",
           image: product_bucket_hat,
         },
         {
           id: 2,
           name: "Redeemed Striped Shirt",
           price: 49.99,
           quantity: 2,
           size: "L",
           color: "White",
           image: product_shirts,
         },
       ]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 200 ? 0 : 50
  const total = subtotal + shipping

  return (
    <>
      <Header />
      <div className='flex flex-col items-center w-full min-h-screen pt-8 pb-20 bg-white font-outfit'>
        <div className='grid w-full max-w-4xl grid-cols-1 gap-10 p-6 bg-white border border-gray-100 rounded-none md:grid-cols-2'>
          {/* Checkout Form */}
          <form className='p-2 space-y-10 md:p-4'>
            {/* Contact Section */}
            <section>
              <div className='flex items-center justify-between mb-2'>
                <h2 className='text-xl font-semibold text-neutral-900'>Contact</h2>
                <a href='#' className='text-sm font-normal text-neutral-500 hover:underline'>Log in</a>
              </div>
              <div className='mb-2'>
                <label className='block mb-1 text-sm font-normal text-gray-700'>Email</label>
                <input type='email' className='w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none' required autoComplete='shipping email' />
              </div>
              <div className='flex items-center gap-4 mb-2'>
                <input type='checkbox' id='marketing_opt_in' className='accent-neutral-700' />
                <label htmlFor='marketing_opt_in' className='text-sm font-normal text-gray-700'>Email me with news and offers</label>
              </div>
            </section>

            {/* Delivery Method Section */}
            <section>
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
            </section>

            {/* Shipping Address Section */}
            <section>
              <h2 className='mb-2 text-xl font-semibold text-neutral-900'>Shipping Address</h2>
              <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                <div>
                  <label className='block mb-1 text-sm font-normal text-gray-700'>First Name</label>
                  <input type='text' className='w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none' required autoComplete='shipping given-name' />
                </div>
                <div>
                  <label className='block mb-1 text-sm font-normal text-gray-700'>Last Name</label>
                  <input type='text' className='w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none' required autoComplete='shipping family-name' />
                </div>
              </div>
              <div className='mt-4'>
                <label className='block mb-1 text-sm font-normal text-gray-700'>Company (optional)</label>
                <input type='text' className='w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none' autoComplete='shipping organization' />
              </div>
              <div className='mt-4'>
                <label className='block mb-1 text-sm font-normal text-gray-700'>Address</label>
                <input type='text' className='w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none' required autoComplete='shipping address-line1' />
                <span className='text-xs font-normal text-gray-400'>Add a house number if you have one</span>
              </div>
              <div className='mt-4'>
                <label className='block mb-1 text-sm font-normal text-gray-700'>Apartment, suite, etc. (optional)</label>
                <input type='text' className='w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none' autoComplete='shipping address-line2' />
              </div>
              <div className='grid grid-cols-1 gap-4 mt-4 md:grid-cols-3'>
                <div>
                  <label className='block mb-1 text-sm font-normal text-gray-700'>City</label>
                  <input type='text' className='w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none' required autoComplete='shipping address-level2' />
                </div>
                <div>
                  <label className='block mb-1 text-sm font-normal text-gray-700'>Province</label>
                  <select className='w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md' required autoComplete='shipping address-level1'>
                    <option value=''>Select</option>
                    <option value='EC'>Eastern Cape</option>
                    <option value='FS'>Free State</option>
                    <option value='GP'>Gauteng</option>
                    <option value='NL'>KwaZulu-Natal</option>
                    <option value='LP'>Limpopo</option>
                    <option value='MP'>Mpumalanga</option>
                    <option value='NW'>North West</option>
                    <option value='NC'>Northern Cape</option>
                    <option value='WC'>Western Cape</option>
                  </select>
                </div>
                <div>
                  <label className='block mb-1 text-sm font-normal text-gray-700'>Postal Code</label>
                  <input type='text' className='w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none' required autoComplete='shipping postal-code' />
                </div>
              </div>
              <div className='mt-4'>
                <label className='block mb-1 text-sm font-normal text-gray-700'>Country/Region</label>
                <select className='w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md' required autoComplete='shipping country'>
                  <option value='ZA'>South Africa</option>
                  {/* Add more countries as needed */}
                </select>
              </div>
              <div className='mt-4'>
                <label className='block mb-1 text-sm font-normal text-gray-700'>Phone</label>
                <input type='tel' className='w-full px-4 py-2 font-normal bg-white border border-gray-200 rounded-md focus:ring-2 focus:ring-neutral-200 focus:outline-none' required autoComplete='shipping tel' />
              </div>
              <div className='flex items-center gap-4 mt-4'>
                <input type='checkbox' id='save_shipping_information' className='accent-neutral-700' />
                <label htmlFor='save_shipping_information' className='text-sm font-normal text-gray-700'>Save this information for next time</label>
              </div>
            </section>

            {/* Shipping Method Section */}
            <section>
              <h3 className='mb-2 text-lg font-medium text-neutral-900'>Shipping method</h3>
              <fieldset className='space-y-2'>
                <legend className='sr-only'>Choose a shipping method</legend>
                <div className='flex items-center gap-3'>
                  <input type='radio' id='shipping_free' name='shipping_method' className='accent-neutral-700' defaultChecked />
                  <label htmlFor='shipping_free' className='text-sm font-normal text-gray-700'>Free Shipping - Courier Door to Door 5-10 business days</label>
                  <span className='ml-auto text-sm font-medium text-neutral-700'>Free</span>
                </div>
              </fieldset>
            </section>

            {/* Billing Address Section */}
            <section>
              <h3 className='mb-2 text-lg font-medium text-neutral-900'>Billing address</h3>
              <fieldset className='space-y-2'>
                <legend className='sr-only'>Choose a billing address option</legend>
                <div className='flex items-center gap-3'>
                  <input type='radio' id='billing_same' name='billing_address' className='accent-neutral-700' defaultChecked />
                  <label htmlFor='billing_same' className='text-sm font-normal text-gray-700'>Same as shipping address</label>
                </div>
                <div className='flex items-center gap-3'>
                  <input type='radio' id='billing_different' name='billing_address' className='accent-neutral-700' />
                  <label htmlFor='billing_different' className='text-sm font-normal text-gray-700'>Use a different billing address</label>
                </div>
              </fieldset>
            </section>

            {/* Payment Section */}
            <section>
              <h2 className='mb-2 text-xl font-semibold text-neutral-900'>Payment</h2>
              <p className='mb-2 text-xs font-normal text-gray-500'>All transactions are secure and encrypted.</p>
              <fieldset className='space-y-2'>
                <legend className='sr-only'>Choose a payment method</legend>
                <div className='flex items-center gap-3'>
                  <input type='radio' id='paystack' name='payment_method' className='accent-neutral-700' defaultChecked />
                  <label htmlFor='paystack' className='flex items-center gap-2 text-sm font-normal text-gray-700'>
                    Paystack - Credit/Cheque Card
                    <img src='https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1.en/assets/master.CzeoQWmc.svg' alt='master' width='32' height='20' />
                    <img src='https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1.en/assets/visa.sxIq5Dot.svg' alt='visa' width='32' height='20' />
                    <img src='https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1.en/assets/american_express.C3z4WB9r.svg' alt='amex' width='32' height='20' />
                  </label>
                </div>
                <div className='flex items-center gap-3'>
                  <input type='radio' id='payjustnow' name='payment_method' className='accent-neutral-700' />
                  <label htmlFor='payjustnow' className='flex items-center gap-2 text-sm font-normal text-gray-700'>
                    PayJustNow - Buy Now Pay Later
                    <img src='https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1.en/assets/payjustnow.BH1auyVO.svg' alt='payjustnow' width='32' height='20' />
                  </label>
                </div>
                <div className='flex items-center gap-3'>
                  <input type='radio' id='payflex' name='payment_method' className='accent-neutral-700' />
                  <label htmlFor='payflex' className='flex items-center gap-2 text-sm font-normal text-gray-700'>
                    Payflex - Buy Now Pay Later
                    <img src='https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1.en/assets/visa.sxIq5Dot.svg' alt='visa' width='32' height='20' />
                    <img src='https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1.en/assets/american_express.C3z4WB9r.svg' alt='amex' width='32' height='20' />
                    <img src='https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1.en/assets/master.CzeoQWmc.svg' alt='master' width='32' height='20' />
                    <img src='https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1.en/assets/payflex.PEkApnD0.svg' alt='payflex' width='32' height='20' />
                  </label>
                </div>
                <div className='flex items-center gap-3'>
                  <input type='radio' id='ozow' name='payment_method' className='accent-neutral-700' />
                  <label htmlFor='ozow' className='flex items-center gap-2 text-sm font-normal text-gray-700'>
                    OZOW - Instant EFT
                    <img src='https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1.en/assets/ozow.BrS1cEol.svg' alt='ozow' width='32' height='20' />
                  </label>
                </div>
                <div className='flex items-center gap-3'>
                  <input type='radio' id='happypay' name='payment_method' className='accent-neutral-700' />
                  <label htmlFor='happypay' className='flex items-center gap-2 text-sm font-normal text-gray-700'>
                    Happy Pay - Buy Now Pay Later
                    <img src='https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1.en/assets/happypay.BtdlnlH3.svg' alt='happypay' width='32' height='20' />
                  </label>
                </div>
              </fieldset>
              <div className='mt-4'>
                <button
                  type='submit'
                  className='w-full py-3 font-medium text-white transition rounded-md bg-neutral-700 hover:bg-neutral-800'
                >
                  Pay now
                </button>
              </div>
              <p className='mt-2 text-xs font-normal text-gray-400'>All transactions are secure and encrypted. By continuing, you agree to our <a href='#' className='underline'>Refund policy</a>, <a href='#' className='underline'>Privacy policy</a>, and <a href='#' className='underline'>Terms of service</a>.</p>
              <p className='mt-2 text-xs font-normal text-gray-400'>By signing up via text, you agree to receive recurring automated marketing messages, including cart reminders, at the phone number provided. Consent is not a condition of purchase. Message frequency varies. Msg & data rates may apply.</p>
            </section>
          </form>

          {/* Order Summary */}
          <div className='p-6 border border-gray-100 rounded-md bg-gray-50 h-fit md:sticky md:top-40'>
            <h2 className='mb-4 text-xl font-bold text-neutral-900'>Order Summary</h2>
            <div className='mb-4 divide-y divide-gray-100'>
              {cartItems.map((item) => (
                <div key={item.id} className='flex items-center gap-4 py-3'>
                  <img
                    src={item.image}
                    alt={item.name}
                    className='object-cover bg-white border border-gray-100 rounded w-14 h-14'
                  />
                  <div className='flex-1 min-w-0'>
                    <div className='text-base font-medium truncate text-neutral-900'>{item.name}</div>
                    <div className='text-xs text-gray-500'>Qty: {item.quantity}</div>
                  </div>
                  <div className='text-base font-semibold text-neutral-800'>
                    R{(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            <div className='space-y-2 text-gray-700'>
              <div className='flex justify-between'>
                <span>Subtotal</span>
                <span>R{subtotal.toFixed(2)}</span>
              </div>
              <div className='flex justify-between'>
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `R${shipping.toFixed(2)}`}</span>
              </div>
              <div className='flex justify-between pt-3 mt-3 text-lg font-bold border-t'>
                <span>Total</span>
                <span>R{total.toFixed(2)}</span>
              </div>
            </div>
            <button
              className='w-full py-3 mt-8 font-semibold text-white transition rounded-md bg-neutral-700 hover:bg-neutral-800'
              disabled
            >
              Pay Now (Demo)
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Checkout
