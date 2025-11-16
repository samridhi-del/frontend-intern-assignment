import React, { useState } from 'react';

const CouponBanner = () => {
  const [copied, setCopied] = useState(false);
  const couponCode = 'DASHPRO25';

  const handleCopy = () => {
    navigator.clipboard.writeText(couponCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className="p-6 rounded-xl shadow-lg flex flex-col md:flex-row justify-between items-center text-white my-8 animate-fade-in"
      style={{ background: 'linear-gradient(to right, #e53170, #f25f4c)' }}
    >
      {/* Text */}
      <div className="text-center md:text-left">
        <h3 className="text-2xl font-bold" style={{ color: '#fffffe' }}>
          FLASH SALE!
        </h3>
        <p className="text-lg" style={{ color: '#fffffe' }}>
          Use the code below for 25% off your next purchase.
        </p>
      </div>

      {/* Coupon code and button */}
      <div
        className="mt-4 md:mt-0 flex items-center space-x-4 p-3 rounded-lg"
        style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}
      >
        <span className="font-mono text-xl tracking-widest" style={{ color: '#fffffe' }}>
          {couponCode}
        </span>
        <button
          onClick={handleCopy}
          className="font-bold py-2 px-4 rounded-md transition-all text-sm w-28"
          style={{
            backgroundColor: '#ff8906',
            color: '#fffffe',
          }}
        >
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>
    </div>
  );
};

export default CouponBanner;
