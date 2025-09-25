import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Toast from '../../components/Toast';
import ConfirmModal from '../../components/ConfirmModal';
import getApiUrl from '../../lib/api';

const statusOptions = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];

const fmtCurrency = (n) => `R ${Number(n||0).toFixed(2)}`;
const fmtDate = (d) => {
  if (!d) return '';
  const dt = new Date(d);
  return dt.toLocaleString();
};

const OrdersAdmin = () => {
  const api_url = getApiUrl();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [viewOrder, setViewOrder] = useState(null);
  const [pendingCancel, setPendingCancel] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [query, setQuery] = useState('');

  const addToast = (message, type = 'success', duration = 3500) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type, duration }]);
  };
  const removeToast = (id) => setToasts((t) => t.filter(x => x.id !== id));

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${api_url}/api/orders`);
      setOrders(Array.isArray(res.data) ? res.data : (res.data.orders || []));
    } catch (err) {
      addToast('Failed to load orders', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const changeStatus = async (orderId, newStatus) => {
    setBusyId(orderId);
    try {
      await axios.put(`${api_url}/api/orders/${orderId}`, { status: newStatus });
      addToast('Status updated', 'success');
      fetchOrders();
      if (viewOrder && (viewOrder._id || viewOrder.id) === orderId) {
        setViewOrder((v) => ({ ...v, status: newStatus }));
      }
    } catch (err) {
      addToast('Failed to update status', 'error');
    } finally { setBusyId(null); }
  };

  const confirmCancel = (order) => {
    setPendingCancel(order);
  };

  const confirmDelete = (order) => {
    setPendingDelete(order);
  };

  const doDelete = async () => {
    if (!pendingDelete) return;
    const id = pendingDelete._id || pendingDelete.id;
    setBusyId(id);
    try {
      await axios.delete(`${api_url}/api/orders/${id}`);
      addToast('Order deleted', 'success');
      fetchOrders();
      setPendingDelete(null);
      if (viewOrder && (viewOrder._id || viewOrder.id) === id) setViewOrder(null);
    } catch (err) {
      addToast('Delete failed', 'error');
    } finally { setBusyId(null); }
  };

  const doCancel = async () => {
    if (!pendingCancel) return;
    const id = pendingCancel._id || pendingCancel.id;
    setBusyId(id);
    try {
      await axios.put(`${api_url}/api/orders/${id}`, { status: 'cancelled' });
      addToast('Order cancelled', 'success');
      fetchOrders();
      setPendingCancel(null);
      if (viewOrder && (viewOrder._id || viewOrder.id) === id) setViewOrder(null);
    } catch (err) {
      addToast('Cancel failed', 'error');
    } finally { setBusyId(null); }
  };

  const sendNotification = async (orderId, type) => {
    setBusyId(orderId);
    try {
      // server should implement a POST /api/orders/:id/email or /notify endpoint
      await axios.post(`${api_url}/api/orders/${orderId}/email`, { type });
      addToast(`Email (${type}) sent`, 'success');
    } catch (err) {
      addToast('Failed to send email', 'error');
    } finally { setBusyId(null); }
  };

  return (
    <div className="p-4">
      <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3 items-end">
        {toasts.map(t => (
          <Toast key={t.id} id={t.id} message={t.message} type={t.type} duration={t.duration} onClose={removeToast} />
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Orders</h2>
        <div className="text-sm text-gray-500">{loading ? 'Loading…' : `${orders.length} orders`}</div>
      </div>

      {/* Filters / search / sort */}
      <div className="mb-4 flex flex-col md:flex-row items-start md:items-center gap-3">
        <input placeholder="Search by email or order id" value={query} onChange={(e) => setQuery(e.target.value)} className="border rounded px-2 py-1 w-full md:w-1/3" />
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="border rounded px-2 py-1">
          <option value="all">All statuses</option>
          {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="border rounded px-2 py-1">
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="total_desc">Total: high → low</option>
          <option value="total_asc">Total: low → high</option>
        </select>
        <button onClick={() => { setFilterStatus('all'); setSortBy('newest'); setQuery(''); }} className="px-2 py-1 border rounded">Clear</button>
      </div>

      {loading ? (
        <div>Loading orders...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(() => {
            // client-side filter + sort
            let list = orders.slice();
            if (filterStatus !== 'all') list = list.filter(o => (o.status || '').toLowerCase() === filterStatus.toLowerCase());
            if (query && query.trim()) {
              const q = query.trim().toLowerCase();
              list = list.filter(o => {
                const id = (o._id || o.id || '').toString().toLowerCase();
                const email = (o.contact?.email || o.shipping?.email || '').toLowerCase();
                return id.includes(q) || email.includes(q);
              });
            }
            if (sortBy === 'newest') list.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
            if (sortBy === 'oldest') list.sort((a,b) => new Date(a.createdAt) - new Date(b.createdAt));
            if (sortBy === 'total_desc') list.sort((a,b) => (b.total||0) - (a.total||0));
            if (sortBy === 'total_asc') list.sort((a,b) => (a.total||0) - (b.total||0));
            return list.map((o) => {
            const id = o._id || o.id;
            return (
              <div key={id} className="border rounded p-3 bg-white flex flex-col justify-between">
                <div>
                  <div className="font-medium">Order #{o._id?.slice(-6) || id}</div>
                  <div className="text-sm text-gray-600">{o.contact?.email || o.shipping?.email || ''}</div>
                  <div className="text-sm text-gray-600">{fmtDate(o.createdAt || o.updatedAt)}</div>
                  <div className="mt-2 text-sm">{fmtCurrency(o.total)}</div>
                </div>

                <div className="mt-3 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <select className="border rounded px-2 py-1 text-sm" value={o.status} onChange={(e) => changeStatus(id, e.target.value)} disabled={busyId===id}>
                      {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <button onClick={() => setViewOrder(o)} className="px-2 py-1 border rounded text-sm">View</button>
                    <button onClick={() => confirmCancel(o)} className="px-2 py-1 border rounded text-sm text-red-600" disabled={o.status === 'cancelled'}>Cancel</button>
                    <button onClick={() => confirmDelete(o)} className="px-2 py-1 border rounded text-sm text-red-700">Delete</button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button onClick={() => sendNotification(id, 'reminder')} className="px-2 py-1 border rounded text-sm">Send reminder</button>
                    <button onClick={() => { changeStatus(id, 'shipped'); sendNotification(id, 'shipped'); }} className="px-2 py-1 border rounded text-sm">Mark shipped & notify</button>
                  </div>
                </div>
              </div>
            );
            });
          })()}
        </div>
      )}

      {/* Details drawer/modal */}
      {viewOrder && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-3xl rounded p-6 overflow-auto max-h-[90vh]">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold">Order details</h3>
              <div className="text-sm text-gray-500">{fmtDate(viewOrder.createdAt)}</div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium">Contact</h4>
                <div className="text-sm">{viewOrder.contact?.name}</div>
                <div className="text-sm">{viewOrder.contact?.email}</div>
                <div className="text-sm">{viewOrder.contact?.phone}</div>
              </div>

              <div>
                <h4 className="font-medium">Shipping</h4>
                <div className="text-sm">{viewOrder.shipping?.firstName} {viewOrder.shipping?.lastName}</div>
                <div className="text-sm">{viewOrder.shipping?.streetAddress}</div>
                <div className="text-sm">{viewOrder.shipping?.city}, {viewOrder.shipping?.province}</div>
                <div className="text-sm">{viewOrder.shipping?.country}</div>
                <div className="text-sm">{viewOrder.shipping?.phone}</div>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="font-medium">Items</h4>
              <div className="mt-2 space-y-2">
                {(viewOrder.cartItems || []).map((it, i) => (
                  <div key={i} className="flex items-center gap-3 border rounded p-2">
                    {it.image ? <img src={it.image} alt={it.name} className="w-16 h-16 object-cover"/> : <div className="w-16 h-16 bg-gray-100"/>}
                    <div className="flex-1">
                      <div className="font-medium">{it.name}</div>
                      <div className="text-sm text-gray-600">{it.size || ''} {it.color ? `· ${it.color}` : ''}</div>
                    </div>
                    <div className="text-sm">{it.quantity} × {fmtCurrency(it.unitPrice)}</div>
                    <div className="text-sm font-medium">{fmtCurrency(it.lineTotal)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div>Subtotal</div>
              <div className="text-right">{fmtCurrency(viewOrder.subtotal)}</div>
              <div>Shipping</div>
              <div className="text-right">{fmtCurrency(viewOrder.shippingFee)}</div>
              <div>Tax</div>
              <div className="text-right">{fmtCurrency(viewOrder.tax)}</div>
              <div className="font-semibold">Total</div>
              <div className="text-right font-semibold">{fmtCurrency(viewOrder.total)}</div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button onClick={() => { setViewOrder(null); }} className="px-3 py-1 border rounded">Close</button>
              <button onClick={() => { setViewOrder(null); confirmCancel(viewOrder); }} className="px-3 py-1 border rounded text-red-600">Cancel order</button>
              <button onClick={() => sendNotification(viewOrder._id || viewOrder.id, 'reminder')} className="px-3 py-1 border rounded">Send reminder</button>
              <button onClick={() => { changeStatus(viewOrder._id || viewOrder.id, 'shipped'); sendNotification(viewOrder._id || viewOrder.id, 'shipped'); }} className="px-3 py-1 border rounded">Mark shipped & notify</button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!pendingCancel}
        title="Cancel order"
        message={pendingCancel ? `Cancel order ${pendingCancel._id || pendingCancel.id}? This cannot be undone.` : 'Cancel order?'}
        onConfirm={doCancel}
        onCancel={() => setPendingCancel(null)}
      />
    </div>
  );
};

export default OrdersAdmin;
