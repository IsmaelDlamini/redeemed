import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductsAdmin from "./admin/ProductsAdmin";
import OrdersAdmin from "./admin/OrdersAdmin";
import SettingsAdmin from "./admin/SettingsAdmin";
import axios from 'axios';
import getApiUrl from '../lib/api';

const Admin = () => {
  const [active, setActive] = useState("dashboard");
  const [counts, setCounts] = useState({ sales: 0, orders: 0, products: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const api_url = getApiUrl();

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        // fetch orders and products
        const [productsRes, ordersRes] = await Promise.all([
          axios.get(`${api_url}/api/products`),
          axios.get(`${api_url}/api/orders`),
        ]);

        const productsList = Array.isArray(productsRes.data) ? productsRes.data : (productsRes.data.items || []);
        const ordersList = Array.isArray(ordersRes.data) ? ordersRes.data : (ordersRes.data.items || ordersRes.data || []);

        // products count: total products
        const products = Array.isArray(productsList) ? productsList.length : 0;

        // sales: count of orders with status 'delivered'
        const sales = Array.isArray(ordersList) ? ordersList.filter(o => (o.status || '').toLowerCase() === 'delivered').length : 0;

        // orders: count of orders that do NOT have status 'cancelled'
        const orders = Array.isArray(ordersList) ? ordersList.filter(o => (o.status || '').toLowerCase() !== 'cancelled').length : 0;

        // recent orders: take the first 5 from the list (server returns sorted by createdAt desc)
        const recent = Array.isArray(ordersList) ? ordersList.slice(0,5) : [];

        setCounts({ sales, orders, products });
        setRecentOrders(recent);
      } catch (err) {
        // ignore errors silently for dashboard
      }
    };
    fetchCounts();
  }, [api_url]);

  return (
    <>
      <Header />
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <aside className="md:col-span-1 bg-white border rounded p-4">
            <h3 className="text-lg font-semibold mb-4">Admin Panel</h3>
            <nav className="flex flex-col gap-2">
              <button
                onClick={() => setActive("dashboard")}
                className={`text-left px-3 py-2 rounded ${active === "dashboard" ? "bg-neutral-900 text-white" : "hover:bg-neutral-100"}`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActive("products")}
                className={`text-left px-3 py-2 rounded ${active === "products" ? "bg-neutral-900 text-white" : "hover:bg-neutral-100"}`}
              >
                Products
              </button>
              <button
                onClick={() => setActive("orders")}
                className={`text-left px-3 py-2 rounded ${active === "orders" ? "bg-neutral-900 text-white" : "hover:bg-neutral-100"}`}
              >
                Orders
              </button>
              <button
                onClick={() => setActive("settings")}
                className={`text-left px-3 py-2 rounded ${active === "settings" ? "bg-neutral-900 text-white" : "hover:bg-neutral-100"}`}
              >
                Settings
              </button>
            </nav>
          </aside>

          <main className="md:col-span-3">
            {active === "dashboard" && (
              <div className="bg-white border rounded p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold">Dashboard</h2>
                  <div className="text-sm text-gray-500">Summary & quick actions</div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-neutral-50 border rounded shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded flex items-center justify-center text-neutral-900 font-bold">S</div>
                    <div>
                      <div className="text-sm text-gray-500">Total sales (delivered)</div>
                      <div className="text-xl font-bold">{counts.sales}</div>
                    </div>
                  </div>

                  <div className="p-4 bg-neutral-50 border rounded shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded flex items-center justify-center text-neutral-900 font-bold">O</div>
                    <div>
                      <div className="text-sm text-gray-500">Orders (non-cancelled)</div>
                      <div className="text-xl font-bold">{counts.orders}</div>
                    </div>
                  </div>

                  <div className="p-4 bg-neutral-50 border rounded shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded flex items-center justify-center text-neutral-900 font-bold">P</div>
                    <div>
                      <div className="text-sm text-gray-500">Products</div>
                      <div className="text-xl font-bold">{counts.products}</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 bg-white border rounded p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-medium">Quick actions</h3>
                      <div className="text-xs text-gray-500">One-click tasks</div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => setActive('orders')} className="px-3 py-2 border rounded hover:bg-gray-50">View orders</button>
                      <button onClick={() => setActive('settings')} className="px-3 py-2 border rounded hover:bg-gray-50">Open settings</button>
                     
                    </div>
                  </div>

                  <div className="w-full md:w-1/3 bg-white border rounded p-4 shadow-sm">
                    <h3 className="text-lg font-medium mb-2">Recent orders</h3>
                    {recentOrders.length === 0 ? (
                      <div className="text-sm text-gray-500">No recent orders</div>
                    ) : (
                      <ul className="space-y-2">
                        {recentOrders.map(o => (
                          <li key={o._id || o.id} className="text-sm">
                            <div className="flex items-center justify-between">
                              <div className="min-w-0">
                                <div className="font-medium truncate">#{String(o._id || o.id).slice(-8)}</div>
                                <div className="text-xs text-gray-500 truncate">{o.contact?.email || o.shipping?.email || ''}</div>
                              </div>
                              <div className="text-right text-xs text-gray-600">{o.status}</div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            )}

            {active === "products" && (
              <div className="bg-white border rounded">
                <ProductsAdmin />
              </div>
            )}

            {active === "orders" && (
              <div className="bg-white border rounded">
                <OrdersAdmin />
              </div>
            )}

            {active === "settings" && (
              <div className="bg-white border rounded p-4">
                <SettingsAdmin />
              </div>
            )}
          </main>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Admin;
