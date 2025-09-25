import React, { useEffect, useState } from "react";
import axios from "axios";
import Toast from "../../components/Toast";
import ConfirmModal from "../../components/ConfirmModal";
import site from "../../config/site";
import getApiUrl from '../../lib/api';

const emptyForm = {
  name: "",
  price: 0,
  short_description: "",
  images: [],
  category: "",
  sizes: [],
  colors: [],
};

const ProductsAdmin = () => {
  const api_url = getApiUrl();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [pendingDelete, setPendingDelete] = useState(null);

  const addToast = (message, type = "success", duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type, duration }]);
  };

  const removeToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${api_url}/api/products`);
      setProducts(res.data || []);
    } catch (err) {
      // handle
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    // Open modal confirmation instead of native confirm
  }, []);

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (p) => {
    setEditingId(p._id || p.id);
    setForm({
      name: p.name || "",
      price: p.price || 0,
      short_description: p.short_description || "",
      images: p.images || [],
      category: p.category || "",
      sizes: p.sizes || [],
      colors: p.colors || [],
    });
    setShowForm(true);
  };

  const remove = (p) => {
    // open confirm modal instead of native confirm()
    setPendingDelete(p);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const id = pendingDelete._id || pendingDelete.id;
    try {
      await axios.delete(`${api_url}/api/products/${id}`);
      setProducts((cur) => cur.filter((x) => (x._id || x.id) !== id));
      addToast("Deleted", "success");
    } catch (err) {
      addToast("Delete failed", "error");
    } finally {
      setPendingDelete(null);
    }
  };

  const cancelDelete = () => setPendingDelete(null);
 

  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  const uploadToCloudinary = async (file, onProgress) => {
    if (!cloudName || !uploadPreset) throw new Error("Cloudinary not configured");
    const url = `https://api.cloudinary.com/v1_1/${cloudName}/upload`;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", uploadPreset);

    const res = await fetch(url, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) throw new Error("Upload failed");
    const data = await res.json();
    return data.secure_url;
  };

  const handleFiles = async (files) => {
    const arr = Array.from(files || []);
    if (arr.length === 0) return;

    for (const f of arr) {
      try {
        // optimistic placeholder
        setForm((cur) => ({ ...cur, images: [...cur.images, ""] }));
        const url = await uploadToCloudinary(f);
        setForm((cur) => ({ ...cur, images: [...cur.images.filter(Boolean), url] }));
      } catch (err) {
        // remove last placeholder
        setForm((cur) => ({ ...cur, images: cur.images.filter(Boolean) }));
        addToast("Image upload failed: " + err.message, "error");
      }
    }
  };

  const save = async () => {
    try {
      if (editingId) {
        // update
        await axios.put(`${api_url}/api/products/${editingId}`, form);
      } else {
        // create
        await axios.post(`${api_url}/api/products`, form);
      }
      setShowForm(false);
      fetchProducts();
      addToast("Saved", "success");
    } catch (err) {
      addToast("Save failed", "error");
    }
  };


  return (
    <div className="p-4">
      {/* Toasts container */}
      <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3 items-end">
        {toasts.map((t) => (
          <Toast key={t.id} id={t.id} message={t.message} type={t.type} duration={t.duration} onClose={removeToast} />
        ))}
      </div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Products</h2>
        <button onClick={openNew} className="px-3 py-1 bg-neutral-900 text-white rounded">+ Add product</button>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p) => (
            <div key={p._id || p.id} className="border rounded p-3 bg-white flex flex-col justify-between">
              <div className="flex items-center gap-3">
                <img src={p.images?.[0]} alt={p.name} className="w-16 h-16 object-contain" />
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-sm text-gray-500">R {p.price}</div>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <button onClick={() => openEdit(p)} className="px-2 py-1 border rounded text-sm">Edit</button>
                <button onClick={() => remove(p)} className="px-2 py-1 border rounded text-sm text-red-600">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white w-full max-w-2xl rounded p-6">
            <h3 className="text-lg font-semibold mb-2">{editingId ? "Edit product" : "Add product"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm">Name</label>
                <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="mt-1 w-full border rounded px-2 py-1" />
              </div>
              <div>
                <label className="block text-sm">Price</label>
                <input type="number" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))} className="mt-1 w-full border rounded px-2 py-1" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm">Short description</label>
                <input value={form.short_description} onChange={(e) => setForm((f) => ({ ...f, short_description: e.target.value }))} className="mt-1 w-full border rounded px-2 py-1" />
              </div>
              <div>
                <label className="block text-sm">Images (comma separated URLs)</label>
                <input value={form.images.join(",")} onChange={(e) => setForm((f) => ({ ...f, images: e.target.value.split(",").map(s => s.trim()).filter(Boolean) }))} className="mt-1 w-full border rounded px-2 py-1" />
                <div className="mt-2">
                  <label className="block text-sm">Upload images</label>
                  <input type="file" multiple accept="image/*" onChange={(e) => handleFiles(e.target.files)} className="mt-1" />
                  {!cloudName || !uploadPreset ? (
                    <div className="text-xs text-yellow-600 mt-1">Cloudinary not configured. Please set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in your env.</div>
                  ) : (
                    <div className="text-xs text-gray-500 mt-1">Files uploaded will be sent to Cloudinary and added to the images list.</div>
                  )}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {form.images.map((img, idx) => (
                      <div key={idx} className="w-20 h-20 border rounded overflow-hidden relative">
                        {img ? (
                          <>
                            <img src={img} alt={`img-${idx}`} className="w-full h-full object-cover" />
                            <button onClick={() => setForm((f) => ({ ...f, images: f.images.filter((_, i) => i !== idx) }))} className="absolute top-1 right-1 bg-white bg-opacity-70 rounded px-1 text-sm">×</button>
                          </>
                        ) : (
                          <div className="w-full h-full bg-gray-100 animate-pulse" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm">Category</label>
                <input value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="mt-1 w-full border rounded px-2 py-1" />
              </div>
              <div>
                <label className="block text-sm">Sizes (comma separated)</label>
                <input value={form.sizes.join(",")} onChange={(e) => setForm((f) => ({ ...f, sizes: e.target.value.split(",").map(s => s.trim()).filter(Boolean) }))} className="mt-1 w-full border rounded px-2 py-1" />
              </div>
              <div>
                <label className="block text-sm">Colors (comma separated names)</label>
                <input value={form.colors.join(",")} onChange={(e) => setForm((f) => ({ ...f, colors: e.target.value.split(",").map(s => s.trim()).filter(Boolean) }))} className="mt-1 w-full border rounded px-2 py-1" />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button onClick={save} className="px-3 py-1 bg-neutral-900 text-white rounded">Save</button>
              <button onClick={() => setShowForm(false)} className="px-3 py-1 border rounded">Cancel</button>
            </div>
          </div>
        </div>
      )}
      {/* Confirm delete modal */}
      <ConfirmModal
        open={!!pendingDelete}
        title="Delete product"
        message={pendingDelete ? `Delete "${pendingDelete.name}"? This cannot be undone.` : "Delete this product?"}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
};

export default ProductsAdmin;
