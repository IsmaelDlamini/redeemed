import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-xl mx-auto p-8 text-center">
        <div className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-red-50 mb-6">
          <svg className="w-12 h-12 text-red-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94A2 2 0 0 0 22.18 18L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <path d="M12 9v4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12" cy="17" r="1" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-neutral-900 mb-2">404 — Page not found</h1>
        <p className="text-neutral-700 mb-6">Sorry, we couldn't find the page you're looking for. It might have been removed, had its name changed, or is temporarily unavailable.</p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/" className="px-5 py-2 bg-neutral-900 text-white rounded-md hover:bg-neutral-800 transition">Go home</Link>
          <Link to="/contact" className="px-5 py-2 border rounded-md text-neutral-900 hover:bg-neutral-100 transition">Contact support</Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
