import React, { useState } from 'react';

const menuPhotoModules = import.meta.glob('/src/assets/menu/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

function findCustomPhoto(itemId) {
  for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
    const key = `/src/assets/menu/${itemId}.${ext}`;
    if (menuPhotoModules[key]) return menuPhotoModules[key];
  }
  return null;
}

function getCategoryVisual(item) {
  const name = item.name.toLowerCase();
  if (name.includes('water')) {
    return { emoji: '💧', gradient: 'from-sky-100 to-cyan-50' };
  }
  if (name.includes('coffee')) {
    return { emoji: '☕', gradient: 'from-amber-100 to-orange-50' };
  }
  if (name.includes('butter milk') || name.includes('lassi') || name.includes('ambali') || name.includes('raagimalt') || name.includes('ashwagandha')) {
    return { emoji: '🥛', gradient: 'from-amber-50 to-yellow-100' };
  }
  if (item.category === 'MILLET DOSA') {
    return { emoji: '🫓', gradient: 'from-amber-100 via-yellow-50 to-orange-100' };
  }
  if (item.category === 'MILLET IDLY') {
    return { emoji: '⚪', gradient: 'from-emerald-50 via-stone-50 to-amber-50' };
  }
  if (item.category === 'VADA') {
    return { emoji: '🍩', gradient: 'from-orange-100 via-amber-50 to-yellow-100' };
  }
  return { emoji: '🌾', gradient: 'from-emerald-100 to-amber-50' };
}

export function VegBadge({ size = 'sm' }) {
  const box = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const dot = size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5';
  return (
    <span
      className={`inline-flex items-center justify-center ${box} border-2 border-[#16A34A] rounded-[4px] bg-white shrink-0`}
      title="100% Vegetarian"
      aria-label="Vegetarian"
    >
      <span className={`${dot} rounded-full bg-[#16A34A]`} />
    </span>
  );
}

export default function MenuItemThumb({ item, size = 'md' }) {
  const [imgError, setImgError] = useState(false);
  const photo = findCustomPhoto(item.id);
  const { emoji, gradient } = getCategoryVisual(item);
  const sizeClass = size === 'sm' ? 'w-12 h-12 text-xl rounded-xl' : 'w-16 h-16 text-2xl rounded-2xl';

  if (photo && !imgError) {
    return (
      <img
        src={photo}
        alt={item.name}
        onError={() => setImgError(true)}
        className={`${sizeClass} object-cover border border-[#E6DCC4] shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} bg-gradient-to-br ${gradient} border border-[#E6DCC4]/80 flex items-center justify-center shrink-0 select-none shadow-inner`}
      aria-hidden="true"
    >
      <span>{emoji}</span>
    </div>
  );
}
