import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductsAdmin from "./admin/ProductsAdmin";
import OrdersAdmin from "./admin/OrdersAdmin";
import SettingsAdmin from "./admin/SettingsAdmin";

const Admin = () => {
  const [active, setActive] = useState("dashboard");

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
              <div className="bg-white border rounded p-6">
                <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded">Total sales<br/><span className="text-xl font-bold">R 0</span></div>
                  <div className="p-4 border rounded">Orders<br/><span className="text-xl font-bold">0</span></div>
                  <div className="p-4 border rounded">Products<br/><span className="text-xl font-bold">0</span></div>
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
