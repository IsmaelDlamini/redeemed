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
    try {
      const saved = JSON.parse(localStorage.getItem("siteSettings") || "null");

      if (saved) {
        setFreeShippingThreshold(saved.freeShippingThreshold ?? 200);
        setContactEmail(saved.contactEmail || "");
        setHeroImages(saved.heroImages || []);
      }

      // attempt to load from server
      (async () => {
        try {
          const api_url = getApiUrl();
          const res = await axios.get(`${api_url}/api/settings`);
          const server = res.data || {};
          if (server) {
            // prefer server values, but fall back to saved then defaults
            setFreeShippingThreshold(server.freeShippingThreshold ?? (saved && saved.freeShippingThreshold) ?? 200);
            setContactEmail(server.contactEmail || (saved && saved.contactEmail) || defaultSite.email || "");
            setHeroImages(server.heroImages || (saved && saved.heroImages) || []);
            setEmail(server.email || (saved && saved.email) || defaultSite.email || "");
            setPhone(server.phone || (saved && saved.phone) || defaultSite.phone || "");
            setWhatsappInternational(server.whatsappInternational || (saved && saved.whatsappInternational) || defaultSite.whatsappInternational || "");
            setWhatsappUrl(server.whatsappUrl || (saved && saved.whatsappUrl) || defaultSite.whatsappUrl || "");
            setInstagramUrl(server.instagramUrl || (saved && saved.instagramUrl) || defaultSite.instagramUrl || "");
            setFacebookUrl(server.facebookUrl || (saved && saved.facebookUrl) || defaultSite.facebookUrl || "");
            setDeliveryMessage(server.deliveryMessage || (saved && saved.deliveryMessage) || defaultSite.deliveryMessage || "");
            setDeliveryThreshold(server.deliveryThreshold ?? (saved && saved.deliveryThreshold) ?? defaultSite.deliveryThreshold ?? 0);
            setDeliveryFee(server.deliveryFee ?? (saved && saved.deliveryFee) ?? defaultSite.deliveryFee ?? 0);
          }
        } catch (err) {
          // ignore - server optional
        }
      })();
    } catch (err) {
      // ignore
    }
  }, []);

  // persist heroImages (and minimal siteSettings) to localStorage as they change
  useEffect(() => {
    try {
      const cur = JSON.parse(localStorage.getItem('siteSettings') || 'null') || {};
      const next = {
        ...cur,
        heroImages,
        freeShippingThreshold,
        contactEmail,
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
      localStorage.setItem('siteSettings', JSON.stringify(next));
    } catch (e) {
      // ignore
    }
  }, [heroImages, freeShippingThreshold, contactEmail, email, phone, whatsappInternational, whatsappUrl, instagramUrl, facebookUrl, deliveryMessage, deliveryThreshold, deliveryFee]);

  const saveSettings = async () => {
    const payload = {
      freeShippingThreshold,
      contactEmail,
      heroImages,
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
      localStorage.setItem("siteSettings", JSON.stringify(payload));
      // optionally push to API if available
      const api_url = getApiUrl();
      try {
        // upsert via POST/PUT to /api/settings
        await axios.post(`${api_url}/api/settings`, payload);
      } catch (err) {
        // API may not exist; ignore for now
      }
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
    return data.secure_url;
  };

  const handleHeroFiles = async (files) => {
    const arr = Array.from(files || []);
    if (arr.length === 0) return;
    for (const f of arr) {
      // add a null placeholder so UI can show a loading block for this slot
      setHeroImages((cur) => [...cur, null]);
      try {
        const url = await uploadToCloudinary(f);
        // replace the first null placeholder with the uploaded url
        setHeroImages((cur) => {
          const idx = cur.indexOf(null);
          if (idx === -1) return [...cur, url];
          const copy = [...cur];
          copy[idx] = url;
          return copy;
        });
        addToast('Image uploaded', 'success', 2000);
        // small debug log
        // console.log('Uploaded to Cloudinary:', url);
      } catch (err) {
        // remove the placeholder we added
        setHeroImages((cur) => cur.filter((x) => x !== null));
        addToast('Image upload failed: ' + err.message, 'error');
      }
    }
  };

  const removeHeroImage = (idx) => setHeroImages((cur) => cur.filter((_, i) => i !== idx));

  return (
    <div className="p-4">
      {/* Toasts container */}
      <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3 items-end">
        {toasts.map((t) => (
          <Toast key={t.id} id={t.id} message={t.message} type={t.type} duration={t.duration} onClose={removeToast} />
        ))}
      </div>
      <h2 className="text-xl font-semibold mb-4">Site Settings</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div>
          <label className="block text-sm font-medium">Free shipping threshold</label>
          <input type="number" value={freeShippingThreshold} onChange={(e) => setFreeShippingThreshold(Number(e.target.value))} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Contact email</label>
          <input value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Public email (site.email)</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Phone</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">WhatsApp (international)</label>
          <input value={whatsappInternational} onChange={(e) => setWhatsappInternational(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">WhatsApp URL</label>
          <input value={whatsappUrl} onChange={(e) => setWhatsappUrl(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Instagram URL</label>
          <input value={instagramUrl} onChange={(e) => setInstagramUrl(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Facebook URL</label>
          <input value={facebookUrl} onChange={(e) => setFacebookUrl(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        {/* siteTitle, currency and hero headline removed - managed in server defaults */}

        <div className="md:col-span-2">
          <label className="block text-sm font-medium">Hero images</label>
          <div className="mt-2">
            <input type="file" multiple accept="image/*" onChange={(e) => handleHeroFiles(e.target.files)} />
            {!cloudName || !uploadPreset ? (
              <div className="text-xs text-yellow-600 mt-1">Cloudinary not configured — using embedded fallback.</div>
            ) : (
              <div className="text-xs text-gray-500 mt-1">Files uploaded will be sent to Cloudinary and used in the home hero carousel.</div>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              {heroImages.map((img, idx) => (
                <div key={idx} className="w-40 h-24 border rounded overflow-hidden relative">
                  {img ? (
                    <>
                      <img src={img} alt={`hero-${idx}`} className="w-full h-full object-cover" />
                      <button onClick={() => removeHeroImage(idx)} className="absolute top-1 right-1 bg-white bg-opacity-70 rounded px-1 text-sm">×</button>
                    </>
                  ) : (
                    <div className="w-full h-full bg-gray-100 animate-pulse" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Delivery message</label>
          <input value={deliveryMessage} onChange={(e) => setDeliveryMessage(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Delivery threshold</label>
          <input type="number" value={deliveryThreshold} onChange={(e) => setDeliveryThreshold(Number(e.target.value))} className="mt-1 w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Delivery fee</label>
          <input type="number" value={deliveryFee} onChange={(e) => setDeliveryFee(Number(e.target.value))} className="mt-1 w-full border rounded px-3 py-2" />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button onClick={saveSettings} disabled={saving} className="px-4 py-2 bg-neutral-900 text-white rounded">Save settings</button>
        <button onClick={() => {
          localStorage.removeItem("siteSettings");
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
      </div>
    </div>
  );
};

export default SettingsAdmin;
