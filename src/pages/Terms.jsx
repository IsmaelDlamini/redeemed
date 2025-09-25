import React from 'react';
import { useSiteSettings } from '../lib/siteSettings';

const Terms = () => {
  const site = useSiteSettings();
  return (
    <div className="max-w-[900px] mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Terms & Conditions</h1>
      <p className="text-sm text-neutral-700">These terms and conditions govern the use of the Redeemed website. By using the site you agree to these terms. Please read them carefully. For any questions, contact us at {site.email}.</p>
      <p className="mt-4 text-sm text-neutral-700">Last updated: {new Date().toLocaleDateString()}</p>
    </div>
  );
};

export default Terms;
