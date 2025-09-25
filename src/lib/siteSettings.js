import { useEffect, useState } from 'react';
import defaultSite from '../config/site';
import axios from 'axios';
import getApiUrl from './api';

export function useSiteSettings() {
  const [settings, setSettings] = useState(defaultSite);
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const api_url = getApiUrl();
        const res = await axios.get(`${api_url}/api/settings`);
        const server = res.data || {};
        if (!mounted) return;
        // merge server settings over defaults
        setSettings({ ...defaultSite, ...server });
      } catch (err) {
        // use defaults
        if (mounted) setSettings(defaultSite);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);
  return settings;
}
