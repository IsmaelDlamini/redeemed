import React, { useEffect, useState } from "react";
import axios from "axios";
import Toast from "../../components/Toast";
import getApiUrl from '../../lib/api';
import defaultSite from '../../config/site';

const SettingsAdmin = () => {
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(200);
  const [contactEmail, setContactEmail] = useState("");
  const [email, setEmail] = useState(defaultSite.email || "");
  const [phone, setPhone] = useState(defaultSite.phone || "");
  const [whatsappInternational, setWhatsappInternational] = useState(defaultSite.whatsappInternational || "");
  const [whatsappUrl, setWhatsappUrl] = useState(defaultSite.whatsappUrl || "");
  const [instagramUrl, setInstagramUrl] = useState(defaultSite.instagramUrl || "");
  const [facebookUrl, setFacebookUrl] = useState(defaultSite.facebookUrl || "");
  const [deliveryMessage, setDeliveryMessage] = useState(defaultSite.deliveryMessage || "");
  const [deliveryThreshold, setDeliveryThreshold] = useState(defaultSite.deliveryThreshold || 0);
  const [deliveryFee, setDeliveryFee] = useState(defaultSite.deliveryFee || 0);
  // heroText removed — hero headline managed via defaults or other content workflows
  const [heroImages, setHeroImages] = useState([]);
  const [saving, setSaving] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = "success", duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type, duration }]);
  };

  const removeToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  useEffect(() => {
    // load settings from server only
    (async () => {
      try {
        const api_url = getApiUrl();
        const res = await axios.get(`${api_url}/api/settings`);
        const server = res.data || {};
        if (server) {
          setFreeShippingThreshold(server.freeShippingThreshold ?? 200);
          setContactEmail(server.contactEmail || "");
          setHeroImages(server.heroImages || []);
          setEmail(server.email || defaultSite.email || "");
          setPhone(server.phone || defaultSite.phone || "");
          setWhatsappInternational(server.whatsappInternational || defaultSite.whatsappInternational || "");
          setWhatsappUrl(server.whatsappUrl || defaultSite.whatsappUrl || "");
          setInstagramUrl(server.instagramUrl || defaultSite.instagramUrl || "");
          setFacebookUrl(server.facebookUrl || defaultSite.facebookUrl || "");
          setDeliveryMessage(server.deliveryMessage || defaultSite.deliveryMessage || "");
          setDeliveryThreshold(server.deliveryThreshold ?? defaultSite.deliveryThreshold ?? 0);
          setDeliveryFee(server.deliveryFee ?? defaultSite.deliveryFee ?? 0);
        }
      } catch (err) {
        // ignore - server optional
      }
    })();
  }, []);

  // no localStorage persistence — rely on server only

  const saveSettings = async () => {
    const payload = {
      freeShippingThreshold,
      contactEmail,
      // keep heroImages as either strings (images) or objects { type: 'video', src }
      heroImages: (heroImages || []).map((u) => {
        if (!u) return null;
        if (typeof u === 'string') return u;
        // if it's already an object with type/src, keep it
        if (u.type && u.src) return { type: u.type, src: u.src };
        // otherwise try to extract a url
        const src = u.secure_url || u.secureUrl || u.url || u.src || null;
        return src ? src : null;
      }).filter(Boolean),
      // site.js fields
      email,
      phone,
      whatsappInternational,
      whatsappUrl,
      instagramUrl,
      facebookUrl,
      deliveryMessage,
      deliveryThreshold,
      deliveryFee,
    };
    setSaving(true);
    try {
      const api_url = getApiUrl();
      await axios.post(`${api_url}/api/settings`, payload);
      addToast("Settings saved", "success");
    } catch (err) {
      addToast("Could not save settings", "error");
    } finally {
      setSaving(false);
    }
  };

  // Cloudinary config: prefer env, fallback to embedded values
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dkflbrtxw';
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'my_unsigned';

  const uploadToCloudinary = async (file) => {
    if (!cloudName || !uploadPreset) throw new Error('Cloudinary not configured');
    const url = `https://api.cloudinary.com/v1_1/${cloudName}/upload`;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('upload_preset', uploadPreset);
    const res = await fetch(url, { method: 'POST', body: fd });
    if (!res.ok) throw new Error('Upload failed');
    const data = await res.json();
    return data; // caller will pick secure_url or other fields and determine type
  };

  const handleHeroFiles = async (files) => {
    const arr = Array.from(files || []);
    if (arr.length === 0) return;
    for (const f of arr) {
      // add a null placeholder so UI can show a loading block for this slot
      setHeroImages((cur) => [...cur, null]);
      try {
        const data = await uploadToCloudinary(f);
        const secure = data && (data.secure_url || data.secureUrl || data.url || data.src || null);
        const isVideo = f.type && f.type.startsWith('video');
        const payload = secure || null; // store URL string for both images and videos

        // replace the first null placeholder with the uploaded url/object
        setHeroImages((cur) => {
          const idx = cur.indexOf(null);
          if (idx === -1) return [...cur, payload];
          const copy = [...cur];
          copy[idx] = payload;
          return copy;
        });
        addToast(isVideo ? 'Video uploaded' : 'Image uploaded', 'success', 2000);
      } catch (err) {
        // remove the placeholder we added
        setHeroImages((cur) => cur.filter((x) => x !== null));
        addToast('Upload failed: ' + err.message, 'error');
      }
    }
  };

  const removeHeroImage = (idx) => setHeroImages((cur) => cur.filter((_, i) => i !== idx));

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Toasts container */}
      <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3 items-end">
        {toasts.map((t) => (
          <Toast key={t.id} id={t.id} message={t.message} type={t.type} duration={t.duration} onClose={removeToast} />
        ))}
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="px-6 py-5 border-b">
          <h2 className="text-2xl font-semibold">Site settings</h2>
          <p className="text-sm text-gray-500 mt-1">Manage global information and the hero carousel content.</p>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Free shipping threshold</label>
              <input type="number" value={freeShippingThreshold} onChange={(e) => setFreeShippingThreshold(Number(e.target.value))} className="mt-1 w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Contact email</label>
              <input value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="mt-1 w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Public email (site.email)</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">WhatsApp (international)</label>
              <input value={whatsappInternational} onChange={(e) => setWhatsappInternational(e.target.value)} className="mt-1 w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">WhatsApp URL</label>
              <input value={whatsappUrl} onChange={(e) => setWhatsappUrl(e.target.value)} className="mt-1 w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Instagram URL</label>
              <input value={instagramUrl} onChange={(e) => setInstagramUrl(e.target.value)} className="mt-1 w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Facebook URL</label>
              <input value={facebookUrl} onChange={(e) => setFacebookUrl(e.target.value)} className="mt-1 w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Hero content</label>
            <div className="mt-3">
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="text-sm text-gray-600">Upload images or short videos for the homepage hero</div>
                </div>
                <div>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input type="file" multiple accept="image/*,video/*" onChange={(e) => handleHeroFiles(e.target.files)} className="hidden" />
                    <span className="px-3 py-2 bg-indigo-600 text-white rounded shadow-sm text-sm">Choose files</span>
                  </label>
                </div>
              </div>

              {(!cloudName || !uploadPreset) ? (
                <div className="text-xs text-yellow-600 mt-2">Cloudinary not configured — using embedded fallback.</div>
              ) : (
                <div className="text-xs text-gray-500 mt-2">Files uploaded will be sent to Cloudinary and used in the home hero carousel.</div>
              )}

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {heroImages.map((img, idx) => (
                  <div key={idx} className="relative rounded-lg overflow-hidden bg-gray-50 border">
                    {img ? (
                      typeof img === 'string' ? (
                        (/(\.mp4|\.webm|\.ogg|\.mov|\.m4v)(\?|$)/i).test(img) ? (
                          <>
                            <video src={img} className="w-full h-28 object-cover" muted loop playsInline />
                            <span className="absolute left-2 top-2 bg-black bg-opacity-60 text-xs text-white px-2 py-0.5 rounded">VIDEO</span>
                            <button onClick={() => removeHeroImage(idx)} className="absolute top-2 right-2 bg-white bg-opacity-90 rounded px-1 text-sm">×</button>
                          </>
                        ) : (
                          <>
                            <img src={img} alt={`hero-${idx}`} className="w-full h-28 object-cover" />
                            <button onClick={() => removeHeroImage(idx)} className="absolute top-2 right-2 bg-white bg-opacity-90 rounded px-1 text-sm">×</button>
                          </>
                        )
                      ) : (
                        <div className="w-full h-28 bg-gray-100 animate-pulse" />
                      )
                    ) : (
                      <div className="w-full h-28 bg-gray-100 animate-pulse" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Delivery message</label>
              <input value={deliveryMessage} onChange={(e) => setDeliveryMessage(e.target.value)} className="mt-1 w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Delivery threshold</label>
              <input type="number" value={deliveryThreshold} onChange={(e) => setDeliveryThreshold(Number(e.target.value))} className="mt-1 w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Delivery fee</label>
              <input type="number" value={deliveryFee} onChange={(e) => setDeliveryFee(Number(e.target.value))} className="mt-1 w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button onClick={() => {
              setFreeShippingThreshold(200);
              setContactEmail("");
              setEmail(defaultSite.email || "");
              setPhone(defaultSite.phone || "");
              setWhatsappInternational(defaultSite.whatsappInternational || "");
              setWhatsappUrl(defaultSite.whatsappUrl || "");
              setInstagramUrl(defaultSite.instagramUrl || "");
              setFacebookUrl(defaultSite.facebookUrl || "");
              setDeliveryMessage(defaultSite.deliveryMessage || "");
              setDeliveryThreshold(defaultSite.deliveryThreshold || 0);
              setDeliveryFee(defaultSite.deliveryFee || 0);
              setHeroImages([]);
            }} className="px-4 py-2 border rounded">Reset</button>

            <button onClick={saveSettings} disabled={saving} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded shadow">
              {saving ? (
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
              ) : null}
              <span>{saving ? 'Saving...' : 'Save settings'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsAdmin;
