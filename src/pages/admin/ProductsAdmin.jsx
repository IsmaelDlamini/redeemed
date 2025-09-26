import React, { useEffect, useState } from "react";
import axios from "axios";
import Toast from "../../components/Toast";
import ConfirmModal from "../../components/ConfirmModal";
import { useSiteSettings } from '../../lib/siteSettings';
import getApiUrl from '../../lib/api';

const emptyForm = {
  name: "",
  slug: "",
  price: 0,
  discount: 0,
  short_description: "",
  long_description: "",
  category: "",
  gender: "unisex",
  stock: 0,
  isAvailable: true,
  sizes: [],
  colors: [],
  images: [],
  tags: [],
  rating: { average: 0, count: 0 },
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
    const onAdd = () => openNew();
    window.addEventListener('admin:add-product', onAdd);
    return () => window.removeEventListener('admin:add-product', onAdd);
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
      slug: p.slug || '',
      price: p.price || 0,
      discount: p.discount || 0,
      short_description: p.short_description || "",
      long_description: p.long_description || "",
      category: p.category || "",
      gender: p.gender || 'unisex',
      stock: p.stock || 0,
      isAvailable: typeof p.isAvailable === 'boolean' ? p.isAvailable : true,
      sizes: p.sizes || [],
      colors: p.colors || [],
      images: p.images || [],
      tags: p.tags || [],
      rating: p.rating || { average: 0, count: 0 },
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
 

  // Cloudinary config: prefer env, but fall back to embedded values if not found
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dkflbrtxw';
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'my_unsigned';

  // 15 common colors for non-technical users
  const COMMON_COLORS = [
    { name: 'Black', color: '#000000' },
    { name: 'White', color: '#FFFFFF' },
    { name: 'Red', color: '#FF0000' },
    { name: 'Blue', color: '#0000FF' },
    { name: 'Green', color: '#00A86B' },
    { name: 'Yellow', color: '#FFD700' },
    { name: 'Orange', color: '#FFA500' },
    { name: 'Pink', color: '#FFC0CB' },
    { name: 'Purple', color: '#800080' },
    { name: 'Brown', color: '#8B4513' },
    { name: 'Gray', color: '#808080' },
    { name: 'Navy', color: '#000080' },
    { name: 'Teal', color: '#008080' },
    { name: 'Olive', color: '#808000' },
    { name: 'Maroon', color: '#800000' },
  ];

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
      // Build payload to match server Product schema
      const payload = {
        name: form.name,
        short_description: form.short_description,
        long_description: form.long_description,
        category: form.category,
        price: Number(form.price) || 0,
        discount: Number(form.discount) || 0,
        stock: Number(form.stock) || 0,
        isAvailable: !!form.isAvailable,
        sizes: Array.isArray(form.sizes) ? form.sizes : (String(form.sizes || '').split(',').map(s => s.trim()).filter(Boolean)),
        colors: Array.isArray(form.colors) ? form.colors.map(c => ({ name: c.name, color: c.color, border: !!c.border })) : [],
        gender: form.gender || 'unisex',
        images: Array.isArray(form.images) ? form.images : (String(form.images || '').split(',').map(s => s.trim()).filter(Boolean)),
        tags: Array.isArray(form.tags) ? form.tags : (String(form.tags || '').split(',').map(s => s.trim()).filter(Boolean)),
        slug: form.slug,
        rating: form.rating && typeof form.rating === 'object' ? { average: Number(form.rating.average) || 0, count: Number(form.rating.count) || 0 } : undefined,
      };

      if (editingId) {
        await axios.put(`${api_url}/api/products/${editingId}`, payload);
      } else {
        await axios.post(`${api_url}/api/products`, payload);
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
            <div key={p._id || p.id} className="relative border rounded overflow-hidden bg-white shadow-sm group">
              <div className="h-44 bg-gray-50 flex items-center justify-center">
                {p.images?.[0] ? (
                  <img src={p.images[0]} alt={p.name} className="max-h-40 object-contain" />
                ) : (
                  <div className="text-sm text-gray-400">No image</div>
                )}
              </div>

              <div className="p-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 pr-4">
                    <div className="font-medium text-gray-900">{p.name}</div>
                    <div className="text-sm text-gray-500">{p.short_description || ''}</div>
                    <div className="mt-3 flex items-center gap-2 flex-wrap">
                      { (p.tags || []).slice(0,3).map((t, i) => (
                        <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">{t}</span>
                      )) }
                      { (!p.tags || p.tags.length === 0) && <span className="text-xs text-gray-400">No tags</span> }
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="text-sm text-gray-500">R {p.price}</div>
                    <div className="text-xs text-gray-400">{p.sizes?.length ? `${p.sizes.length} sizes` : ''}</div>
                    <div className="text-sm text-gray-500">Stock: {p.stock || 0}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={() => openEdit(p)} className="px-2 py-1 bg-white border rounded text-sm shadow">Edit</button>
                      <button onClick={() => remove(p)} className="px-2 py-1 bg-white border rounded text-sm text-red-600 shadow">Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal form */}
      {showForm && (
        <div className="fixed inset-0 z-50 overflow-auto bg-black bg-opacity-30">
          <div className="bg-white w-full max-w-3xl rounded p-6 mx-auto my-10 max-h-[90vh] overflow-auto">
            <h3 className="text-lg font-semibold mb-2">{editingId ? "Edit product" : "Add product"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm">Name</label>
                <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm">Slug (unique)</label>
                <input value={form.slug || ''} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm">Price</label>
                <input type="number" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))} className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm">Discount (%)</label>
                <input type="number" value={form.discount || 0} onChange={(e) => setForm((f) => ({ ...f, discount: Number(e.target.value) }))} className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm">Short description</label>
                <input value={form.short_description} onChange={(e) => setForm((f) => ({ ...f, short_description: e.target.value }))} className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm">Long description (Markdown allowed)</label>
                <textarea value={form.long_description} onChange={(e) => setForm((f) => ({ ...f, long_description: e.target.value }))} rows={6} className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm">Category</label>
                <input value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm">Gender</label>
                <select value={form.gender || 'unisex'} onChange={(e) => setForm((f) => ({ ...f, gender: e.target.value }))} className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent">
                  <option value="unisex">Unisex</option>
                  <option value="men">Men</option>
                  <option value="women">Women</option>
                  <option value="kids">Kids</option>
                </select>
              </div>
              <div>
                <label className="block text-sm">Stock</label>
                <input type="number" value={form.stock || 0} onChange={(e) => setForm((f) => ({ ...f, stock: Number(e.target.value) }))} className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent" />
              </div>
              <div className="flex items-center gap-3">
                <input id="isAvailable" type="checkbox" checked={!!form.isAvailable} onChange={(e) => setForm((f) => ({ ...f, isAvailable: e.target.checked }))} className="accent-neutral-900" />
                <label htmlFor="isAvailable" className="text-sm">Is Available</label>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm">Sizes (comma separated)</label>
                <input value={(form.sizes || []).join(',')} onChange={(e) => setForm((f) => ({ ...f, sizes: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))} className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm">Tags (comma separated)</label>
                <input value={(form.tags || []).join(',')} onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))} className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm">Colors (pick from common swatches)</label>
                <div className="mt-2">
                  <div className="grid grid-cols-5 gap-2">
                    {COMMON_COLORS.map((sw) => (
                      <button key={sw.color} type="button" onClick={() => {
                        // add color if not already present
                        setForm(f => {
                          const exists = (f.colors || []).some(c => c.color.toLowerCase() === sw.color.toLowerCase());
                          if (exists) return f;
                          return { ...f, colors: [...(f.colors||[]), { name: sw.name, color: sw.color, border: false }] };
                        });
                      }} className="w-10 h-10 rounded shadow-sm border flex items-center justify-center" title={sw.name} style={{ background: sw.color }} />
                    ))}
                  </div>

                  <div className="mt-3 space-y-2">
                    {(form.colors || []).map((c, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded" style={{ background: c.color, border: c.border ? '2px solid #000' : '1px solid #ddd' }} />
                        <div className="flex-1">
                          <div className="text-sm font-medium">{c.name || c.color}</div>
                          <div className="text-xs text-gray-500">{c.color}</div>
                        </div>
                        <label className="flex items-center gap-1 text-sm"><input type="checkbox" checked={!!c.border} onChange={(e) => setForm(f => ({ ...f, colors: f.colors.map((cc, i) => i===idx ? { ...cc, border: e.target.checked } : cc) }))} /> Border</label>
                        <button className="px-2 py-1 border rounded text-sm" onClick={() => setForm(f => ({ ...f, colors: f.colors.filter((_, i) => i !== idx) }))}>Remove</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm">Images (comma separated URLs)</label>
                <input value={(form.images || []).join(',')} onChange={(e) => setForm((f) => ({ ...f, images: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))} className="mt-1 w-full border rounded px-2 py-1" />
                <div className="mt-2">
                  <label className="block text-sm">Upload images</label>
                  <label className="mt-2 w-full block rounded border-dashed border-2 border-gray-200 p-4 text-center cursor-pointer hover:bg-gray-50">
                    <div className="text-sm text-gray-500">Click to select files or drop them here</div>
                    <input type="file" multiple accept="image/*" onChange={(e) => handleFiles(e.target.files)} className="hidden" />
                  </label>
                  {!cloudName || !uploadPreset ? (
                    <div className="text-xs text-yellow-600 mt-1">Cloudinary not configured. Using embedded fallback values.</div>
                  ) : (
                    <div className="text-xs text-gray-500 mt-1">Files uploaded will be sent to Cloudinary and added to the images list.</div>
                  )}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(form.images || []).map((img, idx) => (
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
              {/* single Category and Sizes inputs are above; duplicates removed */}
            </div>

                <div className="mt-4 flex items-center gap-2">
              <button onClick={save} className="px-3 py-1 bg-neutral-900 text-white rounded hover:bg-neutral-800">Save</button>
              <button onClick={() => setShowForm(false)} className="px-3 py-1 border rounded hover:bg-gray-50">Cancel</button>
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
