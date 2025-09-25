import React, { useEffect, useState } from "react";
import axios from "axios";
import Toast from "../../components/Toast";
import getApiUrl from '../../lib/api';

const SettingsAdmin = () => {
  const [siteTitle, setSiteTitle] = useState("");
  const [currency, setCurrency] = useState("ZAR");
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(200);
  const [contactEmail, setContactEmail] = useState("");
  const [heroText, setHeroText] = useState("");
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
        setSiteTitle(saved.siteTitle || "");
        setCurrency(saved.currency || "ZAR");
        setFreeShippingThreshold(saved.freeShippingThreshold ?? 200);
        setContactEmail(saved.contactEmail || "");
        setHeroText(saved.heroText || "");
      }
    } catch (err) {
      // ignore
    }
  }, []);

  const saveSettings = async () => {
    const payload = { siteTitle, currency, freeShippingThreshold, contactEmail, heroText };
    setSaving(true);
    try {
      localStorage.setItem("siteSettings", JSON.stringify(payload));
      // optionally push to API if available
      const api_url = getApiUrl();
      try {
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
          <label className="block text-sm font-medium">Site title</label>
          <input value={siteTitle} onChange={(e) => setSiteTitle(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Currency</label>
          <input value={currency} onChange={(e) => setCurrency(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Free shipping threshold</label>
          <input type="number" value={freeShippingThreshold} onChange={(e) => setFreeShippingThreshold(Number(e.target.value))} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium">Contact email</label>
          <input value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium">Hero headline (short)</label>
          <input value={heroText} onChange={(e) => setHeroText(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button onClick={saveSettings} disabled={saving} className="px-4 py-2 bg-neutral-900 text-white rounded">Save settings</button>
        <button onClick={() => {
          localStorage.removeItem("siteSettings");
          setSiteTitle(""); setCurrency("ZAR"); setFreeShippingThreshold(200); setContactEmail(""); setHeroText("");
        }} className="px-4 py-2 border rounded">Reset</button>
      </div>
    </div>
  );
};

export default SettingsAdmin;
