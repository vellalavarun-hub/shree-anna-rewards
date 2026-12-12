import React from 'react';

export default function LoadingSkeleton() {
  return (
    <div className="max-w-md mx-auto p-4 space-y-4 animate-pulse">
      <div className="h-24 rounded-3xl bg-[#0F4A33]/15" />
      <div className="h-36 rounded-2xl bg-white border border-[#E6DCC4]" />
      <div className="h-28 rounded-2xl bg-white border border-[#E6DCC4]" />
      <div className="h-28 rounded-2xl bg-white border border-[#E6DCC4]" />
    </div>
  );
}
