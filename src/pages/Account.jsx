import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Toast from "../components/Toast";

const mockUser = {
  name: "John Doe",
  email: "andilenhleko644@gmail.com",
  address: "123 Main St, Cape Town, South Africa",
};

const mockOrders = [
  {
    id: "ORD12345",
    date: "2025-06-15",
    total: "R299.99",
    status: "Delivered",
    items: [
      { name: "Redeemed Cap", qty: 1 },
      { name: "Redeemed Bucket Hat", qty: 2 },
    ],
  },
  {
    id: "ORD12344",
    date: "2025-05-30",
    total: "R149.99",
    status: "Shipped",
    items: [
      { name: "Redeemed Hoodie", qty: 1 },
    ],
  },
];

const statusColors = {
  Delivered: "bg-green-100 text-green-700",
  Shipped: "bg-blue-100 text-blue-700",
  Processing: "bg-yellow-100 text-yellow-700",
  Cancelled: "bg-red-100 text-red-700",
};

const tabs = [
  { key: "profile", label: "Profile" },
  { key: "orders", label: "Orders" },
  { key: "manage", label: "Manage Orders" },
  { key: "security", label: "Security" },
];

const Account = () => {
  const [user, setUser] = useState(mockUser);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(user);
  const [activeTab, setActiveTab] = useState("profile");
  const [trackingOrderId, setTrackingOrderId] = useState(null);
  const [toasts, setToasts] = useState([]);
  const addToast = (message, type = "success", duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type, duration }]);
  };
  const removeToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  const handleEdit = () => {
    setEditing(true);
    setForm(user);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setUser(form);
    setEditing(false);
  };

  const mockTracking = {
    ORD12345: [
      { date: "2025-06-13", status: "Order Placed" },
      { date: "2025-06-14", status: "Shipped" },
      { date: "2025-06-15", status: "Delivered" },
    ],
    ORD12344: [
      { date: "2025-05-28", status: "Order Placed" },
      { date: "2025-05-29", status: "Shipped" },
      { date: "2025-05-30", status: "In Transit" },
    ],
  };

  return (
    <>
      <Header />
      <div className="max-w-2xl mx-auto p-4 pt-24 min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100">
        {/* Toasts container */}
        <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3 items-end">
          {toasts.map((t) => (
            <Toast key={t.id} id={t.id} message={t.message} type={t.type} duration={t.duration} onClose={removeToast} />
          ))}
        </div>
        <h1 className="text-3xl font-extrabold mb-8 flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-neutral-900 text-white mr-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 15c2.5 0 4.847.655 6.879 1.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </span>
          My Account
        </h1>
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-gray-200">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 font-semibold transition rounded-t-lg focus:outline-none ${activeTab === tab.key ? 'bg-white border-x border-t border-gray-200 -mb-px text-neutral-900' : 'text-gray-500 hover:text-neutral-900'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {/* Tab Content */}
        {activeTab === "profile" && (
          <div className="bg-white rounded-2xl p-8 mb-10 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-neutral-900" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 15c2.5 0 4.847.655 6.879 1.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              Profile Information
            </h2>
            {editing ? (
              <form onSubmit={handleSave} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-orange-400 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-orange-400 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Address</label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={e => setForm({ ...form, address: e.target.value })}
                    className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-orange-400 outline-none"
                    required
                  />
                </div>
                <div className="flex gap-2 mt-4">
                  <button type="submit" className="px-5 py-2 bg-neutral-900 text-white rounded-lg font-semibold hover:bg-orange-600 transition">Save</button>
                  <button type="button" onClick={() => setEditing(false)} className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition">Cancel</button>
                </div>
              </form>
            ) : (
              <div className="space-y-2">
                <p><span className="font-medium text-gray-700">Name:</span> {user.name}</p>
                <p><span className="font-medium text-gray-700">Email:</span> {user.email}</p>
                <p><span className="font-medium text-gray-700">Address:</span> {user.address}</p>
                <button onClick={handleEdit} className="mt-5 px-5 py-2 bg-neutral-900 text-white rounded-lg font-semibold hover:bg-orange-600 transition">Edit Info</button>
              </div>
            )}
          </div>
        )}
        {activeTab === "orders" && (
          <div className="bg-white rounded-2xl p-8 mb-10 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-neutral-900" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18" /></svg>
              Order History
            </h2>
            {mockOrders.length === 0 ? (
              <p className="text-gray-600">No orders yet.</p>
            ) : (
              <ul className="space-y-6">
                {mockOrders.map(order => (
                  <li key={order.id} className="border-b pb-6 last:border-b-0">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                      <span className="font-medium text-neutral-900">Order #{order.id}</span>
                      <span className="text-xs text-gray-500">{order.date}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 items-center mt-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || 'bg-gray-100 text-gray-700'}`}>{order.status}</span>
                      <span className="text-sm text-gray-700">Total: <span className="font-semibold">{order.total}</span></span>
                    </div>
                    <div className="text-sm mt-2 text-gray-700">Items: {order.items.map(i => `${i.qty} x ${i.name}`).join(", ")}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {activeTab === "manage" && (
          <div className="bg-white rounded-2xl p-8 mb-10 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-neutral-900" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18" /></svg>
              Manage Orders
            </h2>
            {mockOrders.length === 0 ? (
              <p className="text-gray-600">No orders to manage.</p>
            ) : (
              <ul className="space-y-6">
                {mockOrders.map(order => (
                  <li key={order.id} className="border-b pb-6 last:border-b-0">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                      <span className="font-medium text-neutral-900">Order #{order.id}</span>
                      <span className="text-xs text-gray-500">{order.date}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 items-center mt-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || 'bg-gray-100 text-gray-700'}`}>{order.status}</span>
                      <span className="text-sm text-gray-700">Total: <span className="font-semibold">{order.total}</span></span>
                    </div>
                    <div className="text-sm mt-2 text-gray-700">Items: {order.items.map(i => `${i.qty} x ${i.name}`).join(", ")}</div>
                    <div className="flex gap-2 mt-4 flex-wrap">
                      <button className="px-4 py-2 bg-neutral-900 text-white rounded-lg font-semibold hover:bg-orange-600 transition" onClick={() => addToast('Order details coming soon!', 'info')}>View Details</button>
                      {(order.status === 'Shipped' || order.status === 'Processing') && (
                        <button className="px-4 py-2 bg-red-100 text-red-700 rounded-lg font-semibold hover:bg-red-200 transition">Cancel Order</button>
                      )}
                      <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-semibold hover:bg-blue-200 transition" onClick={() => setTrackingOrderId(trackingOrderId === order.id ? null : order.id)}>
                        {trackingOrderId === order.id ? 'Hide Tracking' : 'Track Order'}
                      </button>
                    </div>
                    {trackingOrderId === order.id && (
                      <div className="mt-4 bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <h3 className="font-semibold mb-2 text-sm text-neutral-900">Tracking Status</h3>
                        <ol className="relative border-l border-gray-300 ml-2">
                          {(mockTracking[order.id] || []).map((step, idx) => (
                            <li key={idx} className="mb-4 ml-4">
                              <div className="absolute w-3 h-3 bg-orange-400 rounded-full -left-1.5 border border-white"></div>
                              <p className="text-xs text-gray-700">{step.status}</p>
                              <span className="text-xs text-gray-400">{step.date}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {activeTab === "security" && (
          <div className="bg-white rounded-2xl p-8 mb-10 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-neutral-900" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0-1.657 1.343-3 3-3s3 1.343 3 3v2a3 3 0 01-6 0v-2z" /><path strokeLinecap="round" strokeLinejoin="round" d="M5 13v-2a7 7 0 0114 0v2a7 7 0 01-14 0z" /></svg>
              Security & Settings
            </h2>
            <div className="space-y-6">
              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="accent-orange-500 w-5 h-5" disabled checked />
                  <span className="text-gray-700">Two-Factor Authentication <span className="ml-2 text-xs text-green-600">(Coming soon)</span></span>
                </label>
              </div>
              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="accent-orange-500 w-5 h-5" defaultChecked />
                  <span className="text-gray-700">Email Notifications</span>
                </label>
              </div>
              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="accent-orange-500 w-5 h-5" />
                  <span className="text-gray-700">SMS Notifications</span>
                </label>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <button className="px-5 py-2 bg-neutral-900 text-white rounded-lg font-semibold hover:bg-orange-600 transition mb-3">Change Password</button>
                <br />
                <button className="px-5 py-2 bg-red-100 text-red-700 rounded-lg font-semibold hover:bg-red-200 transition">Delete Account</button>
              </div>
            </div>
          </div>
        )}
        <div className="flex justify-end">
          <button className="flex items-center gap-2 px-5 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition shadow">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7" /></svg>
            Log Out
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Account;
