import React from 'react';

const Privacy = () => {
  return (
    <div className="max-w-[900px] mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Privacy Policy</h1>
      <p className="text-sm text-neutral-700">This is the privacy policy for Redeemed. We collect and process personal data only as necessary to provide our services. We do not sell personal data. For detailed information about data collection, usage, and your rights, contact us at andilenhleko644@gmail.com.</p>
      <p className="mt-4 text-sm text-neutral-700">Last updated: {new Date().toLocaleDateString()}</p>
    </div>
  );
};

export default Privacy;
