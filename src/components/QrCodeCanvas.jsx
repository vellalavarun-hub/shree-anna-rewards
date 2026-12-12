import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';

export default function QrCodeCanvas({ value, size = 200, className = '' }) {
  const [dataUrl, setDataUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    if (!value) return;
    QRCode.toDataURL(String(value), {
      width: size * 2,
      margin: 2,
      color: {
        dark: '#0F4A33',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) {
          setDataUrl(url);
          setError('');
        }
      })
      .catch(() => {
        if (active) setError('Could not generate QR code');
      });
    return () => {
      active = false;
    };
  }, [value, size]);

  if (error) {
    return (
      <div className="p-4 rounded-xl bg-red-50 text-red-700 text-xs text-center">
        {error}
      </div>
    );
  }

  if (!dataUrl) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-2xl bg-stone-100 animate-pulse ${className}`}
      />
    );
  }

  return (
    <img
      src={dataUrl}
      alt={`QR code for ${value}`}
      width={size}
      height={size}
      className={`rounded-2xl bg-white p-2 border-2 border-[#0F4A33]/15 shadow-sm ${className}`}
    />
  );
}
