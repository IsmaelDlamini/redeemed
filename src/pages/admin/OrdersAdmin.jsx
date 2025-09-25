import React, { useEffect, useState } from "react";
import axios from "axios";
import getApiUrl from '../../lib/api';

const OrdersAdmin = () => {
  const api_url = getApiUrl();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${api_url}/api/orders`);
        setOrders(res.data || []);
      } catch (err) {
        // handle
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Orders</h2>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : orders.length === 0 ? (
        <div>No orders yet.</div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o._id || o.id} className="border rounded p-3 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Order #{o._id || o.id}</div>
                  <div className="text-sm text-gray-500">{o.contact?.email}</div>
                </div>
                <div className="text-sm">R {o.total}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersAdmin;
