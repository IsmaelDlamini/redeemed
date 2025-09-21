import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Toast from '../components/Toast';
import getApiUrl from '../lib/api';
import { RiMapPin2Line, RiMailLine, RiPhoneLine } from 'react-icons/ri';

const Contact = () => {
  const api_url = getApiUrl();
  const [toasts, setToasts] = useState([]);
  const [loading, setLoading] = useState(false);

  const addToast = (message, type = 'success', duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type, duration }]);
    return id;
  };
  const removeToast = (id) => setToasts((t) => t.filter(x => x.id !== id));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form['name'].value.trim();
    const email = form['email'].value.trim();
    const message = form['message'].value.trim();
    if (!name || !email || !message) {
      addToast('Please fill out all fields', 'error');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${api_url}/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, message }) });
      const json = await res.json();
      if (json && json.success) {
        addToast('Message sent — we will get back to you soon', 'success');
        form.reset();
      } else {
        addToast('Could not send message, please email us at andilenhleko644@gmail.com', 'error');
      }
    } catch (err) {
      addToast('Something went wrong — please email us at andilenhleko644@gmail.com', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-neutral-50 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Left - contact details */}
            <div className="p-8 bg-gradient-to-b from-white to-neutral-50">
              <h2 className="text-2xl font-semibold mb-4">Get in touch</h2>
              <p className="text-neutral-700 mb-6">Have questions about products, orders or wholesale? We’re here to help. Reach out and we’ll respond as soon as possible.</p>

              <div className="space-y-4 text-sm text-neutral-700">
                <div className="flex items-start gap-3">
                  <div className="text-neutral-900 mt-1"><RiMapPin2Line /></div>
                  <div>
                    <div className="font-medium">Visit us</div>
                    <div className="text-neutral-600">Online store only — contact to arrange pickup</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-neutral-900 mt-1"><RiPhoneLine /></div>
                  <div>
                    <div className="font-medium">Phone</div>
                    <a href={`tel:0636384979`} className="text-neutral-600 hover:underline">063 638 4979</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-neutral-900 mt-1"><RiMailLine /></div>
                  <div>
                    <div className="font-medium">Email</div>
                    <a href={`mailto:andilenhleko644@gmail.com`} className="text-neutral-600 hover:underline">andilenhleko644@gmail.com</a>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-sm font-semibold mb-2">Opening hours</h4>
                <ul className="text-sm text-neutral-600">
                  <li>Mon–Fri: 9:00 — 17:00</li>
                  <li>Sat: 9:00 — 13:00</li>
                  <li>Sun: Closed</li>
                </ul>
              </div>
            </div>

            {/* Right - form */}
            <div className="p-8">
              <h3 className="text-lg font-semibold mb-4">Send us a message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm mb-1">Name</label>
                  <input name="name" className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-neutral-200" />
                </div>
                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <input name="email" type="email" className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-neutral-200" />
                </div>
                <div>
                  <label className="block text-sm mb-1">Message</label>
                  <textarea name="message" rows="6" className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-neutral-200" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-neutral-500">We aim to reply within 1 business day.</div>
                  <button type="submit" className="px-5 py-2 bg-neutral-900 text-white rounded-md" disabled={loading}>{loading ? 'Sending...' : 'Send Message'}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />

      <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3 items-end">
        {toasts.map(t => (
          <Toast key={t.id} id={t.id} message={t.message} type={t.type} duration={t.duration} onClose={removeToast} />
        ))}
      </div>
    </>
  );
};

export default Contact;
